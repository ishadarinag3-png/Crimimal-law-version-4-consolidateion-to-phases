# NEXT-SESSION.md — Resumable Development Handoff (End of Phase 06)

## 1. Accepted Workspace & Environment
- **Working Directory**: `/app/applet`
- **Private Preview URL**: `https://ais-dev-u3xw62zdnc2a4o2tdcf5e5-734066621115.asia-east1.run.app`
- **Phase 06 Active Workspaces (Private Mechanics Tests — Awaiting Legal Review)**:
  - **Punjab Practice Lab** (Tracker, Drafting & Scrutiny Lab, Virtual Courtroom, Next-Hearing Desk, Locality Planner): `/practice-lab`
  - **Criminal Evidence Workbench (BSA 2023 & IEA 1872)**: `/evidence-workbench`
  - **Law Comparison & 3-Axis Transitional Analyzer (IPC/BNS, CrPC/BNSS, IEA/BSA)**: `/law-comparison`
  - **Special Criminal Statutes Commissioning Workspaces (18 Subjects)**: `/special-statutes`
  - **Server Practice APIs**: `/api/practice/evaluate` (server-side versioned rubrics, zero client keys) & `/api/practice/upload` (HTTP `403` client upload block)
- **Preserved Phase 01–05 Routes**: `/`, `/courses`, `/courses/[courseSlug]/[lessonSlug]`, `/explore/punjab-criminal-laws`, `/daily-judgments`, `/judgments`, `/notebook`, `/admin` (now 8 governance tabs including `Locality Facts`), `/design-system`, `/settings`, `/legal/notices`.
- **Firebase Project**: `intelligent-cosine-kghtt` (Isolated Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` — Civil Academy never touched).
- **Sole Owner Account**: `BabbuShergill73@gmail.com`

## 2. End-of-Phase-06 Verification Status
- `firestore.rules` deployed via `DeployRules` RPC with Pillar 0 default-deny, strict learner-scoped `/users/{uid}/practiceAttempts/{attemptId}` (isolated from `/progress`), Owner-only writable `/localityFacts/{factId}`, and immutable `/auditEvents`.
- `npx next typegen && npm run typecheck`, `npm run lint`, `npx eslint firestore.rules`, `npm run test` (incl. `T06-01`–`T06-07`), and live SSR/API `npm run test:smoke` all verified green.
- **Known Sandbox Constraints**:
  1. No headless Chromium/Playwright binary in container — run interactive browser reload, two-tab conflict, print preview, and mobile touch QA directly via the private preview URL.
  2. Running standalone `next build` concurrently with the managed `next dev` server in the 4 GiB / 0 Swap sandbox risks OOM container recycle; verify via `npx next typegen && npm run typecheck`, `npm run lint`, unit tests, and live SSR smoke tests.
  3. Container `/app/applet` has no active `.git` repo; export workspace or link an off-host private Git remote for cross-recycle durability.

## 3. Owner Decisions & Next Authorized Phase
- **Do NOT start Phase 07** (full citation & precedent verification system) or **Phase 08** (external court intake) until outstanding Phase 06 acceptance gates are satisfied. Phase-number authorization through 35 is already recorded; see section 4.
- **Pending Owner Reviews**:
  1. End-to-end learner journey walkthrough on `/practice-lab` (Application → Scrutiny Objection → Language Switch/Reload → Correction → Resubmission → Virtual Courtroom → Next-Hearing Sheet).
  2. Commissioning legal review for the fictional practice fixtures, 10 drafting template families, and 18 special-statute subjects.
  3. On-site local verification of Sangrur, Sunam, and P&H High Court counters before changing any item from `Pending local verification`.

## 4. CLPAV4 bounded repair checkpoint — 16 December 2026 IST

- Owner authorization through Phase 35 is recorded in `docs/CLPAV4-AUTONOMOUS-DEVELOPMENT.md`; it supersedes the older phase-number restriction above, not independent acceptance or legal/locality review.
- Parent `ba0ee7ca4a68084583cf147734b7a530229bb669`, CI run 49617518070: frozen install, Next types, typecheck, lint, rules lint, unit tests and compilation passed. Browser, live Firebase integration, independent professional review and recovery acceptance remain unverified.
- Existing P07.01–P07.04 pure source-reference policy repaired: nonblank but invalid review/check dates no longer qualify. Calendar dates and explicit-offset ISO timestamps are supported; this is a format check, not proof that a real review occurred. Synthetic regression: isolated Node 22.16.0 test (explicit .ts import for Node) initially 6 pass/1 fail, then 7 pass/0 fail; isolated strict TypeScript check passed. Full branch CI must be checked on the resulting commit.
- Original 20-phase plan and detailed Phase 07 instructions located in Library. Complete separate 15–35 extension is now available in docs/CLPAV4-Master-Instructions-15-35.md and owner Library Markdown (677 lines); standing instructions rechecked 2026-12-16. Read relevant full phase requirements before implementation.
- Do not advance dependent work. Resolve A06.01 legal approvals, A06.02 browser/device QA, multi-user isolated Firebase and earlier outstanding acceptance; preserve private fixture status. No publication or deployment. Registry remains partial; no owner UI or authoritative source verification claimed.

## 5. Verified browser checkpoint — 16 December 2026

- Commit `de0d3e724be941aee9dcf5a778f3fa19476cf531`, CI run 49741606261: 54 unit and 33 HTTP tests passed; both A06.02 browser PASS markers verified in job logs. Guest synthetic objection, Punjabi switch, mobile-width reload, corrected resubmission and original revision/objection preservation passed. No real-device or signed-in Firebase acceptance implied.
- Next independent task: isolated Firebase authorization or remaining browser journeys; A06.01 professional review, physical locality checks and full A06.02 device acceptance remain open. No dependent Phase 07 advancement.
