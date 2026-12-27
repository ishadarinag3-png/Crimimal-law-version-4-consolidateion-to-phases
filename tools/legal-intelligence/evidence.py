#!/usr/bin/env python3
"""Offline candidate evidence ledger; no live requests, publishing, or legal inference."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sqlite3
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit

MAX_PDF_BYTES = 32 * 1024 * 1024
MAX_TEXT_BYTES = 20 * 1024 * 1024
MAX_PAGES = 2000
REGISTRY = {
    "sci-daily-judgments": ("SCI", ("sci.gov.in",), ()),
    "phhc-orders-judgments": ("PHHC", ("highcourtchd.gov.in",), ()),
    "dattam-sci": ("SCI", (), ("indian-supreme-court-judgments",)),
    "dattam-phhc": ("PHHC", (), ("indian-high-court-judgments",)),
}

SCHEMA = """
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS documents (
  sha256 TEXT PRIMARY KEY CHECK(length(sha256)=64),
  court TEXT NOT NULL CHECK(court IN ('SCI','PHHC')),
  byte_count INTEGER NOT NULL CHECK(byte_count > 0),
  extraction_status TEXT NOT NULL CHECK(extraction_status IN ('text_extracted','needs_ocr')),
  page_count INTEGER NOT NULL CHECK(page_count > 0),
  extractor_version TEXT NOT NULL,
  dataset_type TEXT NOT NULL CHECK(dataset_type='candidate'),
  verification_status TEXT NOT NULL CHECK(verification_status='candidate')
);
CREATE TABLE IF NOT EXISTS source_observations (
  source_id TEXT NOT NULL,
  source_url TEXT NOT NULL,
  sha256 TEXT NOT NULL REFERENCES documents(sha256),
  staged_at_utc TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  PRIMARY KEY(source_id, source_url, sha256)
);
CREATE TABLE IF NOT EXISTS pages (
  sha256 TEXT NOT NULL REFERENCES documents(sha256),
  page INTEGER NOT NULL CHECK(page>0),
  text_sha256 TEXT NOT NULL CHECK(length(text_sha256)=64),
  page_text TEXT NOT NULL,
  PRIMARY KEY(sha256,page)
);
CREATE TABLE IF NOT EXISTS paragraphs (
  paragraph_id TEXT PRIMARY KEY,
  sha256 TEXT NOT NULL REFERENCES documents(sha256),
  page INTEGER NOT NULL CHECK(page>0),
  start_char INTEGER NOT NULL CHECK(start_char>=0),
  end_char INTEGER NOT NULL CHECK(end_char>start_char),
  text_sha256 TEXT NOT NULL CHECK(length(text_sha256)=64),
  text TEXT NOT NULL,
  UNIQUE(sha256,page,start_char,end_char),
  FOREIGN KEY(sha256,page) REFERENCES pages(sha256,page)
);
"""

def hash_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def validate_source(court: str, source_id: str, source_url: str) -> None:
    if source_id not in REGISTRY or REGISTRY[source_id][0] != court:
        raise ValueError("unknown source registry/court pairing")
    if not isinstance(source_url, str) or not 1 <= len(source_url) <= 2048:
        raise ValueError("invalid source URL length")
    if any(ord(ch) < 33 or ord(ch) == 127 or ch == "\\" for ch in source_url):
        raise ValueError("invalid source URL character")
    parsed = urlsplit(source_url)
    host = parsed.hostname or ""
    if (parsed.scheme != "https" or parsed.port not in (None, 443)
            or parsed.username is not None or parsed.password is not None
            or parsed.fragment or not parsed.path or parsed.path == "/"):
        raise ValueError("source requires a document-specific HTTPS URL")
    _, domains, buckets = REGISTRY[source_id]
    official = any(host == domain or host.endswith("." + domain) for domain in domains)
    mirror = any(host in (bucket + ".s3.amazonaws.com",
                          bucket + ".s3.ap-south-1.amazonaws.com",
                          bucket + ".s3-ap-south-1.amazonaws.com") for bucket in buckets)
    if not (official or mirror):
        raise ValueError("URL host is outside the selected source registry")


def extractor_version() -> str:
    result = subprocess.run(["pdftotext", "-v"], capture_output=True, check=True, timeout=5)
    version = (result.stderr or result.stdout).decode("utf-8", errors="replace").splitlines()[0]
    return version[:160] + "; -layout -enc UTF-8"


def assert_candidate_entry(entry: dict) -> None:
    if (not isinstance(entry, dict) or entry.get("dataset_type") != "candidate"
            or entry.get("verification_status") != "candidate"
            or any(entry.get(key) for key in ("isSample", "isFictionalFixture", "is_sample", "is_fictional"))):
        raise ValueError("only candidates may enter this ledger; educational and promoted data excluded")
    if entry.get("document_class") != "judgment":
        raise ValueError("only judgment candidates; orders and statutes are separate")


def extract_pages(pdf_bytes: bytes) -> list[str]:
    if not pdf_bytes.startswith(b"%PDF-") or not 0 < len(pdf_bytes) <= MAX_PDF_BYTES:
        raise ValueError("not a bounded PDF")
    # Poppler is locally installed. This never executes shell code or downloads
    # a URL. The page strings are preserved verbatim for reproducible offsets.
    result = subprocess.run(
        ["pdftotext", "-layout", "-enc", "UTF-8", "-", "-"],
        input=pdf_bytes, capture_output=True, check=False, timeout=45
    )
    if result.returncode != 0:
        raise ValueError("PDF extraction failed")
    if len(result.stdout) > MAX_TEXT_BYTES:
        raise ValueError("extracted text exceeds policy size")
    text = result.stdout.decode("utf-8", errors="strict")
    if not text.endswith("\f"):
        raise ValueError("page boundaries missing from extractor output")
    pages = text[:-1].split("\f")
    if not 1 <= len(pages) <= MAX_PAGES:
        raise ValueError("page count exceeds policy bounds")
    return pages


def paragraph_spans(page: str):
    """Candidate blocks by blank-line separation; not official paragraph numbers."""
    for match in re.finditer(r"\S(?:.*?)(?=\n[ \t]*\n|\Z)", page, re.DOTALL):
        start = match.start()
        end = match.end()
        while end > start and page[end - 1].isspace():
            end -= 1
        if end > start:
            yield start, end, page[start:end]


class EvidenceStore:
    def __init__(self, conn: sqlite3.Connection):
        self.conn = conn
        self.conn.row_factory = sqlite3.Row
        self.conn.executescript(SCHEMA)
        if self.conn.execute("PRAGMA foreign_keys").fetchone()[0] != 1:
            raise RuntimeError("foreign keys disabled")

    def stage(self, entry: dict, pdf_bytes: bytes) -> dict:
        assert_candidate_entry(entry)
        court, source_id, source_url = (entry[k] for k in ("court", "source_id", "source_url"))
        validate_source(court, source_id, source_url)
        digest = hash_bytes(pdf_bytes)
        claimed = entry.get("sha256")
        if claimed is not None and claimed != digest:
            raise ValueError("raw PDF hash mismatch")
        existing = self.conn.execute(
            "SELECT court, extraction_status, page_count FROM documents WHERE sha256=?", (digest,)
        ).fetchone()
        if existing and existing["court"] != court:
            raise ValueError("identical PDF claimed for two courts; adjudicate discrepancy")
        if not existing:
            pages = extract_pages(pdf_bytes)
            spans = []
            for page_no, page in enumerate(pages, start=1):
                for start, end, text in paragraph_spans(page):
                    pid = f"p:{digest}:{page_no}:{start}:{end}"
                    spans.append((pid, digest, page_no, start, end, hash_bytes(text.encode("utf-8")), text))
            extraction = "needs_ocr" if any(not page.strip() for page in pages) else "text_extracted"
            with self.conn:
                self.conn.execute(
                    "INSERT INTO documents VALUES(?,?,?,?,?,?,?,?)",
                    (digest, court, len(pdf_bytes), extraction, len(pages), extractor_version(), "candidate", "candidate")
                )
                self.conn.executemany("INSERT INTO pages VALUES(?,?,?,?)", [
                    (digest, i, hash_bytes(page.encode("utf-8")), page)
                    for i, page in enumerate(pages, start=1)
                ])
                self.conn.executemany("INSERT INTO paragraphs VALUES(?,?,?,?,?,?,?)", spans)
                self.conn.execute("INSERT INTO source_observations(source_id,source_url,sha256) VALUES(?,?,?)", (source_id, source_url, digest))
        else:
            with self.conn:
                self.conn.execute(
                    "INSERT OR IGNORE INTO source_observations(source_id,source_url,sha256) VALUES(?,?,?)",
                    (source_id, source_url, digest)
                )
        return {"sha256": digest, "new_document": existing is None, "verification_status": "candidate"}

    def metrics(self) -> dict:
        # An offline candidate has no primary authentication receipt. The SQL
        # constraints intentionally prohibit any promotion in this initial phase.
        scalar = lambda q: self.conn.execute(q).fetchone()[0]
        return {
            "unique_candidate_pdf_hashes": scalar("SELECT COUNT(*) FROM documents"),
            "candidates_by_court": dict(self.conn.execute("SELECT court,COUNT(*) FROM documents GROUP BY court")),
            "source_observations": scalar("SELECT COUNT(*) FROM source_observations"),
            "sources_with_version_discrepancies": scalar(
                "SELECT COUNT(*) FROM (SELECT source_id,source_url FROM source_observations "
                "GROUP BY source_id,source_url HAVING COUNT(*)>1)"
            ),
            "paragraph_blocks": scalar("SELECT COUNT(*) FROM paragraphs"),
            "extracted_pages": scalar("SELECT COUNT(*) FROM pages"),
            "candidates_needing_ocr": scalar("SELECT COUNT(*) FROM documents WHERE extraction_status='needs_ocr'"),
            "authenticated_judgments": scalar(
                "SELECT COUNT(*) FROM documents WHERE dataset_type='authentic' AND verification_status='fully_verified'"
            ),
        }

    def export_manifest(self):
        """JSONL records omit paragraph text. Hash + offset are candidate provenance, not legal authority."""
        cursor = self.conn.execute(
            "SELECT s.source_id,s.source_url,s.staged_at_utc,d.sha256,d.court,d.extraction_status,d.page_count,d.extractor_version,"
            "d.dataset_type,d.verification_status FROM source_observations s "
            "JOIN documents d ON d.sha256=s.sha256 ORDER BY d.sha256,s.source_id,s.source_url"
        )
        for source in cursor:
            row = dict(source)
            row.update(schema_version="1", document_class="judgment")
            row["paragraphs"] = [
                dict(p) for p in self.conn.execute(
                    "SELECT paragraph_id,page,start_char,end_char,text_sha256 FROM paragraphs "
                    "WHERE sha256=? ORDER BY page,start_char,end_char", (source["sha256"],)
                )
            ]
            yield row


def read_local_pdf(root: Path, name: str) -> bytes:
    relative = Path(name)
    if relative.is_absolute():
        raise ValueError("PDF path must be relative to manifest root")
    path = (root / relative).resolve(strict=True)
    if not path.is_relative_to(root) or not path.is_file():
        raise ValueError("PDF path escapes manifest root")
    with path.open("rb") as stream:
        data = stream.read(MAX_PDF_BYTES + 1)
    if len(data) > MAX_PDF_BYTES:
        raise ValueError("PDF exceeds policy size")
    return data


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", type=Path, required=True, help="local SQLite candidate ledger (keep off Git)")
    sub = parser.add_subparsers(dest="command", required=True)
    intake = sub.add_parser("stage", help="stage a JSONL manifest of previously acquired local PDFs")
    intake.add_argument("manifest", type=Path)
    sub.add_parser("metrics")
    sub.add_parser("export")
    args = parser.parse_args(argv)
    with sqlite3.connect(args.db) as conn:
        store = EvidenceStore(conn)
        if args.command == "metrics":
            print(json.dumps(store.metrics(), sort_keys=True))
        elif args.command == "export":
            for record in store.export_manifest():
                print(json.dumps(record, ensure_ascii=False, sort_keys=True))
        else:
            root = args.manifest.resolve(strict=True).parent
            errors = 0
            with args.manifest.open(encoding="utf-8") as stream:
                for line_no, line in enumerate(stream, 1):
                    if not line.strip():
                        continue
                    try:
                        row = json.loads(line)
                        # Check labels before opening candidate files.
                        assert_candidate_entry(row)
                        result = store.stage(row, read_local_pdf(root, row["pdf_path"]))
                        print(json.dumps({"line": line_no, **result}, sort_keys=True))
                    except (KeyError, ValueError, TypeError, OSError, subprocess.SubprocessError, sqlite3.Error) as error:
                        errors += 1
                        reason = str(error) if type(error) is ValueError and str(error) in {
                            "only candidates may enter this ledger; educational and promoted data excluded",
                            "only judgment candidates; orders and statutes are separate",
                            "unknown source registry/court pairing", "invalid source URL length",
                            "invalid source URL character", "source requires a document-specific HTTPS URL",
                            "URL host is outside the selected source registry", "raw PDF hash mismatch",
                            "identical PDF claimed for two courts; adjudicate discrepancy",
                            "not a bounded PDF", "PDF extraction failed", "PDF path escapes manifest root",
                            "PDF path must be relative to manifest root", "PDF exceeds policy size",
                            "extracted text exceeds policy size", "page boundaries missing from extractor output",
                            "page count exceeds policy bounds",
                        } else type(error).__name__
                        print(json.dumps({"line": line_no, "rejected": reason}), file=sys.stderr)
            print(json.dumps({"metrics": store.metrics(), "rejected_rows": errors}), file=sys.stderr)
            return int(errors > 0)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
