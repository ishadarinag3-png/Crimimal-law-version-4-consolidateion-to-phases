"""Offline, structural evidence gate for the Indian statute source register.

A valid registry is not an authentication of the law or a legal applicability opinion.
No network, database, application route, or model calls are made.
"""
import argparse
from datetime import date
import json
from pathlib import Path
import re
from urllib.parse import urlsplit


STATUTE_IDS = {"IPC", "BNS", "CrPC", "BNSS", "IEA", "BSA", "CPC"}
OFFICIAL_HOSTS = {"www.indiacode.nic.in", "indiacode.nic.in", "egazette.gov.in"}
EVENT_TYPES = {"commencement", "repeal", "savings"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def keys(value, expected, name):
    require(isinstance(value, dict) and set(value) == expected,
            f"{name}: missing or unexpected fields")


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def valid_date(value):
    if not isinstance(value, str) or re.fullmatch(r"\d{4}-\d{2}-\d{2}", value) is None:
        return False
    try:
        date.fromisoformat(value)
        return True
    except ValueError:
        return False


def valid_hash(value):
    return isinstance(value, str) and re.fullmatch(r"[a-f0-9]{64}", value) is not None


def official_url(value):
    if not nonempty(value) or re.search(r"\s", value):
        return False
    try:
        url = urlsplit(value)
        return (url.scheme == "https" and url.netloc in OFFICIAL_HOSTS
                and url.path.startswith("/") and not url.fragment)
    except ValueError:
        return False


def validate_event(event, label):
    keys(event, {"kind", "scope", "effective_on", "status", "evidence_url",
                 "evidence_sha256", "pinpoint"}, label)
    require(event["kind"] in EVENT_TYPES, f"{label}: unsupported event type")
    require(event["status"] in {"unverified", "verified"}, f"{label}: invalid status")
    fields = ("effective_on", "evidence_url", "evidence_sha256", "pinpoint")
    if event["status"] == "unverified":
        require(all(event[field] is None for field in fields),
                f"{label}: unverified event must not claim date or evidence")
        require(event["scope"] is None or nonempty(event["scope"]),
                f"{label}: malformed scope")
    else:
        require(nonempty(event["scope"]) and valid_date(event["effective_on"]),
                f"{label}: verified event requires explicit scope and valid effective date")
        require(official_url(event["evidence_url"]) and valid_hash(event["evidence_sha256"])
                and nonempty(event["pinpoint"]),
                f"{label}: verified event requires official evidence URL, SHA-256 and pinpoint")


def validate_registry(registry):
    keys(registry, {"schema_version", "register_kind", "prepared_on",
                    "gazette_discovery_url", "statutes"}, "registry")
    require(type(registry["schema_version"]) is int and registry["schema_version"] == 1,
            "registry: unsupported schema")
    require(registry["register_kind"] == "candidate-source-register",
            "registry: unexpected register kind")
    require(valid_date(registry["prepared_on"]) and official_url(registry["gazette_discovery_url"]),
            "registry: invalid discovery date/URL")
    require(isinstance(registry["statutes"], list), "registry: statutes must be an array")
    statute_ids = set()
    all_version_ids = set()
    stages = {"candidate": 0, "edition_verified": 0, "legal_reviewed": 0, "withdrawn": 0}
    for statute in registry["statutes"]:
        keys(statute, {"statute_id", "title", "jurisdiction", "editions"}, "statute")
        sid = statute["statute_id"]
        require(isinstance(sid, str) and sid not in statute_ids, "duplicate or malformed statute ID")
        statute_ids.add(sid)
        require(nonempty(statute["title"]) and statute["jurisdiction"] == "India",
                f"{sid}: invalid title/jurisdiction")
        require(isinstance(statute["editions"], list) and bool(statute["editions"]),
                f"{sid}: editions cannot be empty")
        prior_versions = set()
        for edition in statute["editions"]:
            keys(edition, {"version_id", "supersedes_version_id", "stage", "source_url",
                           "edition_label", "retrieved_on", "sha256", "review_ref",
                           "temporal_events"}, f"{sid} edition")
            vid = edition["version_id"]
            require(nonempty(vid) and vid not in all_version_ids, f"{sid}: duplicate/empty version")
            previous = edition["supersedes_version_id"]
            require((not prior_versions and previous is None)
                    or (bool(prior_versions) and previous in prior_versions),
                    f"{vid}: supersedes must reference an earlier edition of the same act")
            all_version_ids.add(vid)
            prior_versions.add(vid)
            require(official_url(edition["source_url"]), f"{vid}: unofficial or malformed source URL")
            stage = edition["stage"]
            require(stage in stages, f"{vid}: invalid stage")
            stages[stage] += 1
            captured = (edition["edition_label"], edition["retrieved_on"], edition["sha256"])
            if stage == "candidate":
                require(all(value is None for value in captured) and edition["review_ref"] is None,
                        f"{vid}: candidate cannot claim captured edition or review")
            else:
                require(nonempty(captured[0]) and valid_date(captured[1]) and valid_hash(captured[2]),
                        f"{vid}: captured edition requires label, retrieval date and SHA-256")
                if stage in {"legal_reviewed", "withdrawn"}:
                    require(nonempty(edition["review_ref"]), f"{vid}: decision reference required")
                else:
                    require(edition["review_ref"] is None, f"{vid}: edition verification is not legal review")
            events = edition["temporal_events"]
            require(isinstance(events, list), f"{vid}: temporal events must be an array")
            for index, event in enumerate(events):
                validate_event(event, f"{vid} event {index + 1}")
            require(EVENT_TYPES <= {event["kind"] for event in events},
                    f"{vid}: each temporal category must be represented")
            if stage == "candidate":
                require(all(event["status"] == "unverified" for event in events),
                        f"{vid}: candidate cannot assert verified temporal facts")
    require(statute_ids == STATUTE_IDS, "registry: missing or unexpected statutory identity")
    return {"statutes": len(statute_ids), "editions": len(all_version_ids), "stages": stages,
            "publication_enabled": False}


def reject_duplicate_json_keys(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f"duplicate JSON key: {key}")
        result[key] = value
    return result


def load_registry(path):
    return json.loads(Path(path).read_text(encoding="utf-8"), object_pairs_hook=reject_duplicate_json_keys)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("registry", type=Path)
    args = parser.parse_args()
    try:
        result = validate_registry(load_registry(args.registry))
    except (ValueError, OSError, TypeError) as exc:
        parser.exit(1, f"Invalid statute register: {exc}\n")
    print(json.dumps(result, sort_keys=True))


if __name__ == "__main__":
    main()
