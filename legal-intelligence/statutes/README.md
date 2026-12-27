# Indian legal intelligence: statutory source register (offline seed)

This isolated addition does **not** change any app route, existing legal fixtures, curriculum, database, rules, production deployment, or phase gate. It is separate from the Phase 06 teaching comparison and special-statute commissioning workspaces. No paid service or network request runs during validation.

## Baseline

Seven candidate-only source records, zero authenticated statutory editions, zero legal reviews, zero sections ingested. India Code locators were identified from official sources on 27 December 2026. A source locator is not evidence that an edition has been retrieved, is current, or governs a given matter. In particular do not apply a blanket 1 July 2024 date to every provision, discard prior versions, infer applicability from a decision date, or treat an absence of a recorded repeal/savings event as proof of its absence.

## Evidence lifecycle

* Candidate: only a source locator; capture and legal-review metadata remain null. Each act has explicit unverified commencement, repeal and savings placeholders.
* Edition verified: future capture requires original artifact digest (SHA-256), precise edition label, and retrieval date; save bytes and rights/attribution separately. Hash confirms byte identity, not legal authenticity. Retain Gazette and amendment evidence, including state variations.
* Legal reviewed: require a recorded review decision identifying edition, jurisdiction, provisions and effective scope; source/precedent checks and reviewer decision must be independently authenticated outside this structural validator. Never assume a status flag authenticates anything.
* Withdrawn: retain history and a review/withdrawal decision reference; never erase the previous edition. Append a new version referencing an earlier version of the same statute.
* Temporal event evidence: each verified event has a provision/territorial scope, effective date, official source URL, SHA-256 and exact pinpoint. Preserve multiple events for different sections, savings clauses, amendments and dates. Unknown data remains null and unverified. The Gazette discovery entry is not itself a notification citation.

Neither this register nor the validator grants production readiness, creates any legal text, or authorizes public distribution. Publication remains disabled regardless of stage. An independently verified edition plus amendment chronology, rights review, section-level evidence, legal review and owner approval are separate gates. Do not auto-upload candidate or synthetic records to Academy/LexAgent. Later read-only adapters may consume this versioned contract; do not replace the existing comparison and educational datasets.

## Run locally without API credentials or dependencies

```sh
python3 -B legal-intelligence/statutes/validate_registry.py legal-intelligence/statutes/registry.v1.json
python3 -B legal-intelligence/statutes/test_registry.py
```

The validator checks structure, allowed hosts, duplicate keys/identifiers, version lineage, evidence metadata, explicit temporal categories and publication safety. It cannot guarantee source existence, match digest to bytes not supplied, identify the legally applicable version, or prove any review decision. Test data is synthetic and never enters the candidate register.

Official source locators in the JSON come from India Code. [Gazette of India](https://egazette.gov.in/) is the discovery channel for authoritative commencement/amendment notifications. Confirm original notification contents and provision scope before recording any effective dates. Use official source attribution and check publication restrictions before storing/distributing text.
