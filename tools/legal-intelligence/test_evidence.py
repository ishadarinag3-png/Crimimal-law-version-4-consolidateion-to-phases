"""Offline synthetic plumbing tests. No case facts, citations, or real judgments."""
import contextlib
import io
import json
import sqlite3
import unittest
from pathlib import Path

from evidence import EvidenceStore, extract_pages, hash_bytes, main, paragraph_spans, read_local_pdf, validate_source


def synthetic_pdf(text="Synthetic extraction fixture", blank=False):
    """Tiny valid PDF solely for testing extraction; not a judgment."""
    stream = b"" if blank else ("BT /F1 12 Tf 60 720 Td (" + text + ") Tj ET").encode("ascii")
    objs = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Length " + str(len(stream)).encode() + b" >>\nstream\n" + stream + b"\nendstream",
    ]
    pdf = b"%PDF-1.4\n"
    offsets = [0]
    for i, obj in enumerate(objs, start=1):
        offsets.append(len(pdf))
        pdf += f"{i} 0 obj\n".encode() + obj + b"\nendobj\n"
    xref = len(pdf)
    pdf += f"xref\n0 {len(offsets)}\n0000000000 65535 f \n".encode()
    for offset in offsets[1:]:
        pdf += f"{offset:010d} 00000 n \n".encode()
    return pdf + f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()


def row(**kwargs):
    rec = dict(court="SCI", source_url="https://api.sci.gov.in/TEST-FIXTURE-NOT-A-JUDGMENT.pdf",
               source_id="sci-daily-judgments", dataset_type="candidate",
               verification_status="candidate", document_class="judgment")
    rec.update(kwargs)
    return rec


class EvidenceTests(unittest.TestCase):
    def setUp(self):
        self.conn = sqlite3.connect(":memory:")
        self.store = EvidenceStore(self.conn)
        self.addCleanup(self.conn.close)
        self.pdf = synthetic_pdf()

    def test_poppler_extracts_synthetic_pdf(self):
        pages = extract_pages(self.pdf)
        self.assertEqual(len(pages), 1)
        self.assertIn("Synthetic extraction fixture", pages[0])

    def test_hash_paragraph_offset_and_export(self):
        result = self.store.stage(row(), self.pdf)
        self.assertEqual(result["sha256"], hash_bytes(self.pdf))
        export = list(self.store.export_manifest())
        self.assertEqual(len(export), 1)
        record = export[0]
        self.assertEqual(record["schema_version"], "1")
        self.assertEqual(record["verification_status"], "candidate")
        self.assertEqual(record["dataset_type"], "candidate")
        self.assertEqual(record["document_class"], "judgment")
        paragraph = record["paragraphs"][0]
        page = extract_pages(self.pdf)[paragraph["page"] - 1]
        text = page[paragraph["start_char"]:paragraph["end_char"]]
        self.assertEqual(paragraph["text_sha256"], hash_bytes(text.encode()))
        self.assertEqual(paragraph["paragraph_id"], f'p:{record["sha256"]}:1:{paragraph["start_char"]}:{paragraph["end_char"]}')
        self.assertNotIn("text", paragraph)
        page_row = self.conn.execute("SELECT page_text,text_sha256 FROM pages").fetchone()
        self.assertEqual(page_row["page_text"], page)
        self.assertEqual(page_row["text_sha256"], hash_bytes(page.encode("utf-8")))
        self.assertIn("pdftotext", record["extractor_version"])
        self.assertEqual(self.store.metrics()["authenticated_judgments"], 0)

    def test_dedup_and_preserved_mirror_provenance(self):
        first = self.store.stage(row(), self.pdf)
        second = self.store.stage(row(), self.pdf)
        third = self.store.stage(row(source_id="dattam-sci", source_url="https://indian-supreme-court-judgments.s3.ap-south-1.amazonaws.com/test-fixture.pdf"), self.pdf)
        self.assertTrue(first["new_document"])
        self.assertFalse(second["new_document"])
        self.assertFalse(third["new_document"])
        self.assertEqual(self.store.metrics()["unique_candidate_pdf_hashes"], 1)
        self.assertEqual(self.store.metrics()["source_observations"], 2)
        self.assertEqual(len(list(self.store.export_manifest())), 2)

    def test_changed_document_preserves_both_versions(self):
        self.store.stage(row(), self.pdf)
        self.store.stage(row(), synthetic_pdf("Second synthetic extraction fixture"))
        metrics = self.store.metrics()
        self.assertEqual(metrics["unique_candidate_pdf_hashes"], 2)
        self.assertEqual(metrics["sources_with_version_discrepancies"], 1)

    def test_hash_mismatch_rejected(self):
        with self.assertRaisesRegex(ValueError, "hash mismatch"):
            self.store.stage(row(sha256="f"*64), self.pdf)
        self.assertEqual(self.store.metrics()["unique_candidate_pdf_hashes"], 0)

    def test_forged_verification_and_education_rejected(self):
        for dataset_type, verification_status in [
            ("candidate", "source_matched"), ("authentic", "fully_verified"),
            ("educational", "candidate"), ("quarantined", "quarantined"),
        ]:
            with self.subTest(dataset_type=dataset_type, verification_status=verification_status):
                with self.assertRaises(ValueError):
                    self.store.stage(row(dataset_type=dataset_type, verification_status=verification_status), self.pdf)
        self.assertEqual(self.store.metrics()["unique_candidate_pdf_hashes"], 0)

    def test_legacy_sample_flag_rejected_even_with_candidate_labels(self):
        for key in ("isSample", "isFictionalFixture", "is_sample", "is_fictional"):
            with self.assertRaises(ValueError):
                self.store.stage(row(**{key: True}), self.pdf)
        self.assertEqual(self.store.metrics()["unique_candidate_pdf_hashes"], 0)

    def test_cli_zero_metrics(self):
        stream = io.StringIO()
        with contextlib.redirect_stdout(stream):
            self.assertEqual(main(["--db", ":memory:", "metrics"]), 0)
        result = json.loads(stream.getvalue())
        self.assertEqual(result["authenticated_judgments"], 0)
        self.assertEqual(result["unique_candidate_pdf_hashes"], 0)

    def test_nonjudgment_rejected(self):
        with self.assertRaisesRegex(ValueError, "only judgment"):
            self.store.stage(row(document_class="daily_order"), self.pdf)

    def test_pdf_extractor_failure_rejected(self):
        with self.assertRaisesRegex(ValueError, "PDF"):
            self.store.stage(row(), b"not a pdf")
        self.assertEqual(self.store.metrics()["unique_candidate_pdf_hashes"], 0)

    def test_blank_pdf_needs_ocr(self):
        self.store.stage(row(), synthetic_pdf(blank=True))
        self.assertEqual(self.store.metrics()["candidates_needing_ocr"], 1)
        self.assertEqual(self.store.metrics()["authenticated_judgments"], 0)

    def test_court_conflict_rejected(self):
        self.store.stage(row(), self.pdf)
        with self.assertRaisesRegex(ValueError, "two courts"):
            self.store.stage(row(court="PHHC", source_id="phhc-orders-judgments", source_url="https://highcourtchd.gov.in/test-fixture.pdf"), self.pdf)
        self.assertEqual(self.store.metrics()["source_observations"], 1)

    def test_url_policy_blocks_unapproved_hosts_and_credentials(self):
        for url in [
            "http://api.sci.gov.in/test.pdf", "https://sci.gov.in.attacker.invalid/test.pdf",
            "https://api.sci.gov.in@attacker.invalid/test.pdf", "https://foo:pass@api.sci.gov.in/test.pdf",
            "https://127.0.0.1/test.pdf", "https://api.sci.gov.in:8080/test.pdf",
            "https://api.sci.gov.in/", "https://api.sci.gov.in/test.pdf#fragment",
        ]:
            with self.subTest(url=url):
                with self.assertRaises(ValueError):
                    validate_source("SCI", "sci-daily-judgments", url)
        with self.assertRaises(ValueError):
            validate_source("PHHC", "sci-daily-judgments", row()["source_url"])
        with self.assertRaises(ValueError):
            validate_source("SCI", "dattam-sci", "https://other-bucket.s3.ap-south-1.amazonaws.com/test.pdf")

    def test_offset_is_codepoints_and_preserves_original_text(self):
        page = "  ਇਕ ਪੰਜਾਬੀ ਟੈਸਟ\n\n  दूसरा अनुच्छेद  \n"
        spans = list(paragraph_spans(page))
        self.assertEqual(len(spans), 2)
        for start, end, text in spans:
            self.assertEqual(page[start:end], text)
            self.assertEqual(text, text.strip())

    def test_manifest_path_policy(self):
        root = Path(__file__).resolve().parent if '__file__' in globals() and Path(__file__).exists() else Path.cwd()
        with self.assertRaisesRegex(ValueError, 'relative'):
            read_local_pdf(root, '/etc/hosts')
        with self.assertRaisesRegex(ValueError, 'escapes'):
            read_local_pdf(Path('/tmp'), '../etc/hosts')

    def test_schema_disallows_promoting_candidate(self):
        self.store.stage(row(), self.pdf)
        with self.assertRaises(sqlite3.IntegrityError):
            self.conn.execute("UPDATE documents SET dataset_type='authentic', verification_status='fully_verified'")


if __name__ == "__main__":
    unittest.main()
