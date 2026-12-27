# Indian Legal Intelligence Database — evidence foundation (pilot)

This is an **additive, offline candidate ledger** for the Criminal Law Practice Academy (CLPA). It does not replace CLPA, alter Firestore, publish judgments, enable adapters, contact courts, provision cloud services, or change educational data. It is shared with LexAgent via a versioned, read-only JSONL evidence contract. The repository is public; never commit acquired PDFs, extracted legal records, manifests with restricted data, or client files.

## Audited repository baseline

The GitHub default branch was observed at commit 1e807fc61cce7322f6105d9072810b29a50a2d9f (18 December 2026; 223 recursive tree entries). Its incident runbook describes later controls, but the actual tree and status/register documents have the following limits:

* Existing Next.js/TypeScript/Firestore application has judgment search/filters, manual-first official adapters and authenticated administration. Relevant files are lib/phase08/daily-judgments-adapters.ts and app/api/daily-judgments/intake/route.ts, which validate manifest metadata, destination and staging workflow. Six configured SCI/P&H HC/Sangrur/statute connectors are disabled and manual-first by default.
* lib/phase07/precedent-data.ts provides source registry, precedent records, pinpoint inspector and review/withdrawal states. Preserved educational fixtures: three SAMPLE_JUDGMENTS in lib/legal-data.ts, four SAMPLE_PRECEDENT_RECORDS in lib/phase07/precedent-data.ts, and three synthetic dry-run entries in lib/phase08/daily-judgments-adapters.ts. These are separate fixture groups; none are authenticated court decisions.
* Existing search in lib/judgments-search.ts ranks/filter summaries and metadata. app/api/ai/semantic-search/route.ts embeds the static academy knowledge corpus (roadmap, lessons, glossary and statute transition notes) with Gemini and caches it in process memory. That is not a persistent paragraph-level judgments/vector index. Authoritative-source checks and review labels are valuable but do not demonstrate acquisition or pinning of raw court PDFs. Existing Phase 08 checksum covers normalized material, not the acquired PDF bytes.
* Existing statute transition tables, law-comparison workbenches and 18 subject commissions do not constitute a complete, provision-level, time-versioned legislation database. Existing transition lessons and curriculum stay intact.
* No bulk Python PDF/OCR pipeline, persistent full-text/vector index, citation graph, or verified mass-ingestion artifacts appear in this GitHub tree. **No live Firestore record count has been queried.** This branch begins with zero observed authenticated judgments; not a claim that live databases or private caches have zero records.
* Before integrating into the existing application, rebase/cherry-pick the additive folder onto the owner's newer approved private checkpoint and independently audit that version. The GitHub branch is not a substitute for more recent private work.

## Running the pilot

Requires Python 3.11+ with SQLite and the free Poppler pdftotext CLI already installed. No model key or network access needed.

    cd tools/legal-intelligence
    python3 -B -m unittest -v test_evidence.py
    python3 -B evidence.py --db /secure/local/path/pilot.sqlite stage /secure/local/path/candidates.jsonl
    python3 -B evidence.py --db /secure/local/path/pilot.sqlite metrics
    python3 -B evidence.py --db /secure/local/path/pilot.sqlite export > /secure/local/path/review-manifest.jsonl

Use a dedicated, restricted, offline data directory, not the Git working tree. Place candidate PDFs under the manifest's directory. Retain the exact original PDF bytes in a private content-addressed store keyed by the SHA-256 emitted at intake. The pilot computes but does not copy the raw PDF; do not discard the original. The stage command accepts JSONL objects with court (SCI or PHHC), source_id (registry ID below), source_url (document-specific HTTPS link), pdf_path (relative safe file path), document_class="judgment", dataset_type="candidate", verification_status="candidate", and optional sha256 (must match bytes if supplied). It rejects educational flags, promoted states, other document classes and URLs outside the selected registry. Read local inputs only; no downloading is implemented. Use external process isolation and resource limits before processing untrusted PDFs en masse.

Staging computes a SHA-256 of exact PDF bytes, extracts Unicode text with Poppler, retains original extracted pages and their hashes, tool version and page-local candidate paragraph blocks, and emits deterministic page offsets/hashes and a UTC local staging time. Empty pages flag needs_ocr; OCR is not implemented and text_extracted does not prove complete/accurate text. Same raw SHA is stored once; different source observations are retained. Changing bytes at a source URL are flagged as a source-version discrepancy, not overwritten. Cross-court claims for identical PDF bytes are rejected. Byte equality is not case-identity deduplication: differently compressed or translated copies require separate identity/version reconciliation. This pilot never promotes records to authentic: SQL constraints enforce candidate-only storage until separate verified receipt and review workflow exists.

### Shared JSONL v1 contract (CLPA ↔ LexAgent)

One source-observation row per source_id + source_url + raw sha256; duplicate byte hashes from different sources may occur; count distinct authentic case identities only after version and duplicate adjudication. Required contract fields:
 
| Key | Type / purpose |
| --- | --- |
| schema_version | string "1" |
| court | string SCI or PHHC (initial scope) |
| document_class | string judgment |
| source_id | registered source identifier |
| source_url | exact candidate source HTTPS URL |
| sha256 | lowercase 64-character hex, exact acquired PDF bytes |
| dataset_type | candidate, authentic, educational or quarantined; writer only emits candidate |
| verification_status | candidate, source_matched, fully_verified or quarantined; writer only emits candidate |
| paragraphs | array of paragraph metadata objects |
| paragraph_id | p:<raw sha256>:<1-indexed page>:<start_char>:<end_char> |
| page | 1-indexed page |
| start_char, end_char | Unicode code-point offsets in exact Poppler page text, inclusive/exclusive |
| text_sha256 | SHA-256 hex of exact UTF-8 paragraph slice |

The paragraph fields are nested objects in paragraphs, not top-level fields. IDs describe extracted blocks, not official numbered paragraphs. The writer also provides extraction_status, page_count, extractor_version, staged_at_utc. It never includes paragraph/page text in JSONL; content stays in local SQLite. A shared manifest cannot establish source authenticity on its own. LexAgent may emit legacy or educational observations with missing source proof; do not supply false official metadata, and do not import these into this ledger. An independent official-document receipt and successful source/identity/extraction review must precede any later promotion; the pilot deliberately has no bypass. Authentic counts are zero until that gate is implemented and passed.

## Source registry and permission gates

| Source ID | Provenance | Approved role |
| --- | --- | --- |
| sci-daily-judgments | https://www.sci.gov.in/judgements-judgement-date/ and official sci.gov.in document hosts | Official source; verify exact document URL, final destination, bytes, retrieval time and official identity |
| phhc-orders-judgments | https://highcourtchd.gov.in/?trs=judgements and official highcourtchd.gov.in document hosts | Official source; verify as above |
| dattam-sci | https://registry.opendata.aws/indian-supreme-court-judgments/ | Licensed candidate mirror, 1950–2025 per registry |
| dattam-phhc | https://registry.opendata.aws/indian-high-court-judgments/ | Licensed candidate mirror for 25 HCs; initially restrict to P&H HC using validated metadata |

AWS Open Data Registry identifies Dattam Labs as maintainer and CC-BY-4.0 as its dataset license; anonymous access to the named buckets does not require an AWS account. Preserve attribution, object key, retrieval time, license and exact raw hash. Mirror PDFs are not automatically authentic; High Court copies may be recompressed. Official original and derivative byte hashes are different evidence objects; never claim equality without comparing. Candidate staging permits URL hosts, but cannot prove final HTTP destinations or legal identity. Any downloader should use bounded downloads/rate limits, permitted official endpoints and terms, public access without bypasses, strict redirect host validation, queue/resume, retries/backoff, and privacy restrictions.

Publication is a distinct legal/rights review. SCI website policies https://www.sci.gov.in/website-policies/ and eSCR policies https://scr.sci.gov.in/scrsearch/?escr_flag=&p=pdf_search%2Ffooterlinks%2Fcp require source acknowledgement and exclude third-party content. P&H High Court rules https://highcourtchd.gov.in/sub_pages/top_menu/about/events_files/chap5partBV5.pdf include conditions on obtaining/publishing reportable judgment copies. Review permissions and applicable privacy/redaction obligations before public commercial republication. Never publish protected identities or sealed material. No data publication is enabled by this branch.

## Implementation milestones and acceptance

1. **Foundation (this branch)**: local candidate stage, raw SHA, provenance, paragraph blocks and offsets, exact-byte dedup, version discrepancy metric, blank-page/OCR flags, export contract, sample/promotion guard. Synthetic tests only. No fresh authenticated real count.
2. **Verified acquisition/P&H & SCI pilot**: use official and permitted open-data discovery; cache original PDFs by raw hash; record exact document URL, HTTP receipt, timestamps, origin and archive/derivative metadata. Review matching official identity (court, date, case number/order, neutral citation when actually available), extraction integrity, withdrawals/revisions and privacy. No fabricated title/citation or headnote. Build deterministic metadata parser, OCRmyPDF/Tesseract language-aware workflow and review of mixed/scanned pages. Retain both original and derivative hashes. Start a small manually validated seed, then accept 10,000 unique fully verified judgments only with receipts, case identity, validated extraction and document-type policy. Count candidate, source-matched, fully verified, quarantined and publication-authorized separately. Revisions/translations/orders are not new authenticated judgments merely because bytes differ.
3. **35,000 / 100,000**: expand acquisition only within confirmed rights and budgets; indexed metadata/SQLite FTS5 local baseline then evaluate PostgreSQL full-text plus local open-source embeddings and pgvector (no provisioning until permitted). Separate authentic legal retrieval from fictional academy retrieval. Measure query Recall@k, precision, citation/paragraph anchoring, abstention, latency, provenance coverage and OCR discrepancy on a held-out test set. Integrate read-only, versioned authenticated results into existing Academy search and LexAgent through a scoped API/manifest, not cross-database production writes.
4. **250,000 / 500,000 / one million**: benchmark disk, OCR workers, indexing, storage/backups, incremental updates and case-identity deduplication; source links and paragraph evidence required for every surfaced assertion. Add typed citation graph edges (cites, distinguishes, overrules only with verified court language; inferred edges flagged separately), statute-version graph, replay/refetch and withdrawal invalidation. Consider open-source object store, PostgreSQL/FTS/pgvector, local OpenSearch and graphs only as measured capacity requires; no paid service or production merging without owner approval. Before each milestone audit independently with LexAgent and maintain automated test/quality/discrepancy reports. Never equate inventory rows, PDF count, or estimated data-source size with authenticated judgments.

### Statutes (parallel track, separate data namespace)

Initial candidate official editions: [IPC](https://www.indiacode.nic.in/indiacode/handle/123456789/15407), [BNS](https://www.indiacode.nic.in/indiacode/handle/123456789/20062), [CrPC](https://www.indiacode.nic.in/handle/123456789/15247), [BNSS](https://www.indiacode.nic.in/bitstream/123456789/21920/1/the_bharatiya_nagarik_suraksha_sanhita%2C_2023.pdf), [Indian Evidence Act](https://www.indiacode.nic.in/bitstream/123456789/6819/1/indian_evidence_act_1872.pdf), [BSA](https://www.indiacode.nic.in/indiacode/handle/123456789/20063), [CPC](https://www.indiacode.nic.in/indiacode/handle/123456789/2191), plus [Gazette of India](https://egazette.gov.in/) for amendment and commencement notices. These links are not a certification of the text as currently in force.

Implement statutory source receipts, immutable provision IDs (Act/section/subsection), versions with effective-from/to, amendment and commencement authority, repealed/transitional/savings treatment and original text hash. Preserve the 1 July 2024 criminal-code transition logic, verify specific commencement/savings exceptions and applicability case by case; never use a single date as a substitute for the law. Keep as-of-date and jurisdiction queries distinct; no legal rule becomes searchable as current law without source review.

## Verification and honest status

Executed 16 offline synthetic tests with Python 3.12.16 and Poppler 25.03.0, testing genuine local PDF extraction from synthetic PDF bytes, blank-page detection, hash integrity, paragraph offset and text hashes, UTF-8 offsets, candidate schema, exact-byte dedup, separate source observations, version discrepancy, cross-court conflict, URL/path policy, fixture flag rejection and disabled promotion. No real case files, external calls, cloud provisioning, production changes, or AI tokens were used. Existing TypeScript app was not rebuilt or freshly integration-tested in this increment; none of its files are changed. No live Firebase access or ingestion occurred. The existing app's full suite and integration with its latest private checkpoint are mandatory prior to merge.
