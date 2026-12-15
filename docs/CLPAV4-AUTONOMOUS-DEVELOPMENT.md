# clpav4 — Autonomous development mandate

Owner instruction, 15 December 2026: develop Phases 01–15 autonomously, testing and advancing in sequence. Internal project/branch name: `clpav4`. Public product brand remains Criminal Law Practice Academy — Developed by Shergill.

## Scope and safeguards
- This is an isolated development branch from the existing criminal academy. Do not merge, deploy, activate payments, modify production data or loosen authentication without separate approval. No civil academy changes.
- Read AGENTS.md, the consolidated master plan, the traceability register, and all phase handoffs. Preserve their requirement identifiers and approved features. The owner's instruction authorizes development through Phase 15, not substantive legal publication or bypassing acceptance gates. Record this distinction when reconciling earlier phase authorization instructions.
- Existing documentation reports Phase 06 mechanics completed but pending independent runtime, legal and locality verification. Treat every previous claim as unverified until reproduced where possible. Do not rebuild working features unnecessarily.

## Execution loop
1. Inventory the branch and baseline; record commit, clean working tree, dependency lock and test environment. Backups and recovery exercises must be isolated.
2. Reconcile all Phase 01–06 requirements; repair reproducible defects without destructive changes. Track missing credentials, devices and professional reviews as explicit blockers.
3. Implement Phase 07 precedent, citation and corrections; Phase 08 official court intake; Phase 09 tutor, offline, privacy and security; Phase 10 independent acceptance; then Phase 11 complaint to police report; Phase 12 custody, bail and court offices; Phase 13 medico-legal and forensic chain; Phase 14 evidence and electronic records; Phase 15 trial advocacy and court record.
4. For each phase, map requirement IDs to code, evidence and tests; add regression tests; run frozen dependency installation, type generation/typecheck, lint, Firestore rules checks, unit tests, isolated runtime smoke tests, production build, and browser tests where available. Never use a production database for automated write tests. Do not infer a pass from skipped tests.
5. If a check fails, diagnose and fix the root cause, rerun the failed test and the regression suite. Limit repeated identical attempts; record persistent blockers and continue only with independent safe tasks. Do not advance a dependent acceptance gate with a failing prerequisite.
6. Commit each independently validated checkpoint and update traceability, status and next-session handoff. Record actual commands and results, skipped checks, risks and legal review status. Stop at Phase 15 or a blocking dependency; prepare a private review, not a production release.

## Legal content
Use authoritative primary texts, official judgments and Punjab court rules; verify versions, commencement and savings, judgment identity and treatment, source links and pinpoint references. Secondary sources are discovery only. Provide bilingual Punjabi–English lessons, vernacular court terminology, practical fictional cases and clearly marked simulations. No invented legal claims or automatic approval of unverified material.

## Initial status
Branch created from existing main. No phase newly implemented or tests executed by this mandate commit. The existing Phase 06 report is historical evidence, not fresh acceptance. Execution requires a runtime with the repository, dependencies and isolated test configuration. No background runner is started by this file.
