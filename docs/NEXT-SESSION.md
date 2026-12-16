# NEXT-SESSION.md — Resumable Development Handoff (End of Phase 07)

## 1. Accepted Workspace & Environment
- **Working Directory**: `/app/applet`
- **Phase 07 Active Workspaces**:
  - **Precedent Library, Citation Inspector, Comparison & Official Source Registry**: `/precedents`
  - **Private Learner Research Cards, Correction Alerts & Restricted Citation Export**: `/notebook`
  - **Structured Error Reporting**: Available across `/precedents`, `/judgments/[slug]`, and all `/courses/[courseSlug]/[lessonSlug]` pages (`ReportErrorPanel.tsx` → `/corrections`)
  - **Owner Governance Studio**: `/admin` (`Precedents (P07)`, `Source Registry`, and `Corrections` queue with 1-click **Draft Study Notice** handoff)
- **Preserved Phase 01–06 Routes**: `/`, `/courses`, `/courses/[courseSlug]/[lessonSlug]`, `/explore/punjab-criminal-laws`, `/daily-judgments`, `/judgments` (with multi-field search & date range filter + `PrecedentInspectorPanel`), `/practice-lab`, `/evidence-workbench`, `/law-comparison`, `/special-statutes`, `/design-system`, `/settings`, `/legal/notices`.
- **Firebase Project**: `intelligent-cosine-kghtt` (Isolated Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` — Civil Academy never touched).
- **Sole Owner Account**: `BabbuShergill73@gmail.com`

## 2. End-of-Phase-07 Verification Status
- `firestore.rules` deployed via `DeployRules` RPC with Pillar 0 default-deny covering `/sourceRegistry/{sourceId}`, `/precedents/{precedentId}` (public blocked from `draft`/`in_review`), `/studyChangeNotices/{noticeId}` (public blocked unless `editorialStatus == 'approved'`), and `/users/{uid}/researchCards/{cardId}` (strict `isOwner(uid)`).
- `npx next typegen && npm run typecheck`, `npm run lint`, `npx eslint firestore.rules`, `npm run test` (60/60 unit tests across 11 files), and targeted live SSR smoke tests all verified green.
- **Known Sandbox Constraints**:
  1. No headless Chromium/Playwright binary in container — spot-check live Google Auth Research Card saves, Admin Source/Precedent publishing, and print/export dialogs directly on the private preview URL.
  2. Running standalone `next build` or 30-route concurrent SSR smoke runs alongside `next dev` in the 4 GiB / 0 Swap sandbox risks OOM container recycle; run verification sequentially.

## 3. Owner Decisions & Next Authorized Phase
- **Do NOT start Phase 08** (automated external court intake/polling) or activate paid tiers (`M18`) until the Owner reviews Phase 07 (`docs/phases/PHASE-07-REPORT.md`) and explicitly authorizes Phase 08.
- **Pending Owner Reviews**:
  1. Replace `[Sample Citation - Replace via Admin]` sample fixtures on `/admin` → **Precedents (P07)** with verified live Indian Supreme Court / Punjab & Haryana High Court rulings before production release.
  2. Spot-check the **Report an Error** → **Corrections Queue (`Draft Study Notice`)** → **Approved Study Change Notice** → **`/notebook` Restricted Export** loop under live Owner authentication.
