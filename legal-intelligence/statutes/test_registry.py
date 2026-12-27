"""Deterministic, offline regression tests; fixtures are not legal assertions."""
import copy
import json
import os
import unittest
from pathlib import Path
from validate_registry import load_registry, reject_duplicate_json_keys, validate_registry

ROOT = Path(__file__).resolve().parent
REGISTRY = Path(os.environ.get("STATUTE_REGISTRY_PATH", str(ROOT / "registry.v1.json")))


class RegisterTests(unittest.TestCase):
    def setUp(self):
        self.registry = load_registry(REGISTRY)

    def edition(self):
        return self.registry["statutes"][0]["editions"][0]

    def reject(self):
        with self.assertRaises(ValueError):
            validate_registry(self.registry)

    def test_seed_candidates_only(self):
        result = validate_registry(self.registry)
        self.assertEqual(result["statutes"], 7)
        self.assertEqual(result["editions"], 7)
        self.assertEqual(result["stages"]["candidate"], 7)
        self.assertEqual(result["stages"]["edition_verified"], 0)
        self.assertEqual(result["stages"]["legal_reviewed"], 0)
        self.assertFalse(result["publication_enabled"])

    def test_duplicate_act(self):
        self.registry["statutes"].append(copy.deepcopy(self.registry["statutes"][0]))
        self.reject()

    def test_missing_act(self):
        self.registry["statutes"].pop()
        self.reject()

    def test_candidate_unverified_date(self):
        self.edition()["temporal_events"][0]["effective_on"] = "2024-07-01"
        self.reject()

    def test_candidate_false_capture(self):
        self.edition()["sha256"] = "a" * 64
        self.reject()

    def test_url_host_spoof(self):
        self.edition()["source_url"] = "https://www.indiacode.nic.in.example.org/example"
        self.reject()

    def test_url_user_info_spoof(self):
        self.edition()["source_url"] = "https://www.indiacode.nic.in@evil.example/foo"
        self.reject()

    def test_blanket_current_law_rejected(self):
        self.edition()["current_law"] = True
        self.reject()

    def test_verification_without_capture_rejected(self):
        self.edition()["stage"] = "edition_verified"
        self.reject()

    def test_review_without_decision_rejected(self):
        self.edition().update(stage="legal_reviewed", edition_label="SYNTHETIC",
                              retrieved_on="2026-12-27", sha256="a" * 64)
        self.reject()

    def test_temporal_event_missing_pinpoint_rejected(self):
        self.edition().update(stage="edition_verified", edition_label="SYNTHETIC",
                              retrieved_on="2026-12-27", sha256="a" * 64)
        self.edition()["temporal_events"][0].update(
            status="verified", effective_on="2024-07-01", scope="SYNTHETIC section",
            evidence_url="https://egazette.gov.in/testing-fixture",
            evidence_sha256="b" * 64)
        self.reject()

    def test_invalid_calendar_date(self):
        self.edition().update(stage="edition_verified", edition_label="SYNTHETIC",
                              retrieved_on="2026-02-30", sha256="a" * 64)
        self.reject()

    def test_cross_statute_supersession_rejected(self):
        new = copy.deepcopy(self.edition())
        new["version_id"] = "synthetic-edition"
        new["supersedes_version_id"] = self.registry["statutes"][1]["editions"][0]["version_id"]
        self.registry["statutes"][0]["editions"].append(new)
        self.reject()

    def test_append_candidate_revision(self):
        new = copy.deepcopy(self.edition())
        new["version_id"] = "synthetic-candidate-v2"
        new["supersedes_version_id"] = self.edition()["version_id"]
        self.registry["statutes"][0]["editions"].append(new)
        result = validate_registry(self.registry)
        self.assertEqual(result["editions"], 8)
        self.assertFalse(result["publication_enabled"])

    def test_duplicates_in_json_rejected(self):
        with self.assertRaises(ValueError):
            json.loads('{"stage":"candidate","stage":"legal_reviewed"}',
                       object_pairs_hook=reject_duplicate_json_keys)


if __name__ == "__main__":
    unittest.main(verbosity=2)
