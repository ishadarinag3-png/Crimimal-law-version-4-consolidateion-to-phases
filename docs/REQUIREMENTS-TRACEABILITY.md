# Requirements Traceability Register — Criminal Law Practice Academy

Preserves all permanent Master Mandate identifiers (`M01`–`M24`), Phase 01 identifiers (`P01.01`–`P01.11`, `E01.01`–`E01.12`, `A01.01`–`A01.03`), Phase 02 identifiers (`P02.01`–`P02.21`, `E02.01`–`E02.13`, `A02.01`–`A02.02`), Phase 03 identifiers (`P03.01`–`P03.08`), Phase 04 identifiers (`P04.01`–`P04.06`), Phase 05 identifiers (`P05.01`–`P05.06`), and Phase 06 identifiers (`P06.01`–`P06.17`, `A06.01`–`A06.03`) without renumbering.

## 1. Master Requirement Register (M01–M24)

| ID | Title | Current Status (End of Phase 06) | Evidence / Notes |
|---|---|---|---|
| M01 | Team and mission | **In Progress (Phase 03 Verified)** | Sequential multi-role legal curriculum, engineering, QA & verification executed |
| M02 | Preservation and authority | **Verified** | Existing Phase 01–02 CLPA routes, Firebase DB, rules, and Modules 00–04 preserved intact |
| M03 | Brand and artwork | **Verified (Phase 02 Preserved)** | Roman palette, original Lady Justice (`CLPA-ART-001`), animated bronze scales, Julius Caesar cultural visual (`CLPA-ART-002`), Media Registry |
| M04 | Homepage and navigation | **Verified (Phase 03 Expanded)** | 13-section homepage, collapsible desktop sidebar (`/courses` linked), 5-item mobile nav, `/courses` & `/courses/[courseSlug]` breadcrumbs |
| M05 | Directory-first catalogue | **Verified (Phase 03 — 11 Modules Live)** | `/courses` directory, `/courses/[courseSlug]` hubs, 11 canonical modules (Modules 00–10, 15 chapters), 0 broken catalogue links |
| M06 | Editable criminal case roadmap | **Verified (Phase 03 Upgraded)** | Stages 00–17 with full 9-field trilingual Admin editor (`updateDoc`/`setDoc`) + Revert-to-Default (`deleteDoc`) |
| M07 | Office and locality practice | **Partially implemented (Phase 06 Locality Planner Live)** | Sangrur, Sunam & P&H High Court profiles + Visit Planner + Owner single-fact withdrawal live; physical counter assignments kept `Pending local verification` |
| M08 | Student dashboard and notebook | **Working and verified (Phase 06 Branch Sync Isolated)** | `/notebook`, Continue Learning & `/users/{uid}/practiceAttempts` isolated from `/users/{uid}/progress` |
| M09 | Owner Administration Studio | **Working and verified (Phase 06 — 8 Governance Tabs)** | 8-tab `/admin` Studio adding `Locality Facts` single-fact withdrawal/restoration logged to immutable `/auditEvents` |
| M10 | Precedent and citation inspection | **Working and verified (Phase 05 Workbench; Full Citations Phase 07)** | Neutral Citation Format Validator, 6-point Precedent Protocol, Verification Status filter on `/judgments`; full citation engine deferred to Phase 07 |
| M11 | Sources and corrections | **Working and verified** | Official source references + `/corrections` queue + Owner single-fact locality withdrawal |
| M12 | Daily Judgments | **Implemented but awaiting external integration** | `/daily-judgments` & `/judgments` with verified official portal links; automated court intake deferred to Phase 08 |
| M13 | Languages and search | **Working and verified (Phase 06 Indexed)** | UTF-8 `en`/`pa`/`hi`/`bilingual` + `GlobalSearchDialog` indexing Phase 06 workbenches, 18 special statutes & 3 locality profiles |
| M14 | Practical pedagogy | **Working and verified (Mechanics) / Awaiting legal review (Phase 06 Fixtures)** | 11 canonical modules + 7-pillar matrix + Phase 06 end-to-end fictional matter journey (`MATTER-PB-SYN-001`) |
| M15 | Simulations and drafting | **Working and verified (Mechanics) / Awaiting legal review (Templates & Scenarios)** | Judicial File Movement Tracker, 10 drafting template families, 8 server-evaluated Virtual Courtroom events, Next-Hearing Desk & Evidence Workbench active as Private Mechanics Tests |
| M16 | Special statutes & transitional law | **Working and verified (Workbenches) / Awaiting legal review (18 Subject Commissions)** | 3 separate law comparison workbenches + 3-axis transitional analyzer + 18 special-statute commissioning workspaces (`Prison Law` & `Temporary Release` separate) |
| M17 | Evidence-grounded AI tutor | **Working and verified (Free Tier)** | Server-side `/api/ai/tutor`, `/api/ai/deep-research`, `/api/ai/analyze-doc` with abstention prompt |
| M18 | Commercial strategy | **Not implemented (Proposed UI Only)** | Paid commercial tiers remain strictly `proposed` with zero payments or paywalls |
| M19 | Technical integrity | **Working and verified** | Strict TypeScript, ESLint 0 errors, Zod validation, server-only rubrics, unit + live HTTP smoke suites |
| M20 | Offline learning | **Not implemented (Later Phase)** | Deferred to authorized offline/PWA phase |
| M21 | Security, privacy and ethics | **Working and verified (Phase 06 Rules Deployed)** | Pillar 0 default-deny rules (`practiceAttempts` + `localityFacts`), real upload blocking (`403`), zero client answer-key leak, noindex preview |
| M22 | Order and phase gates | **Working and verified** | Halting cleanly at End of Phase 06 handoff; no auto-advance to Phase 07 |
| M23 | Independent acceptance | **Partially implemented (Sequential Review; No Headless Browser)** | Truthful test reporting with sandbox constraints disclosed |
| M24 | Owner handover | **Working and verified (Phase 01–06 Docs)** | Complete `PHASE-06-REPORT.md`, traceability, status & resumable handoff docs |

## 2. Phase 01 Requirements (P01.01–P01.11, E01.01–E01.12, A01.01–A01.03)
*All Phase 01 requirement IDs remain preserved verbatim; see `docs/phases/PHASE-01-REPORT.md` and `docs/operations/BACKUP-RESTORE.md` for full baseline records.*

| Register Range | Status |
|---|---|
| `P01.01`–`P01.11` | **Verified** (Baseline preserved; off-host private Git remote & live GCS Firestore export remain pending Owner provisioning) |
| `E01.01`–`E01.12` | **Verified** (Sequential review disclosed) |
| `A01.01`–`A01.03` | **PASS** (Production untouched; isolated private preview active) |

## 3. Phase 02 Requirements (P02.01–P02.21)

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| P02.01 | Official Roman colour architecture (9 exact hex tokens) | **Verified** | `lib/design/tokens.ts`, `app/globals.css`, unit test verified |
| P02.02 | Semantic design tokens | **Verified** | Surface, text, interactive, focus, and 9 legal/semantic states in `app/globals.css` |
| P02.03 | Accessibility & WCAG 2.2 AA contrast verification | **Partial (Math + Code Verified; No Headless Axe)** | Programmatic contrast ratios (7.9:1–16.0:1), `:focus-visible`, skip link, non-colour-alone status indicators |
| P02.04 | Professional multilingual typography | **Verified** | `Cinzel`, `Source Serif 4`, `Plus Jakarta Sans`, `IBM Plex Mono`, `Noto Sans Gurmukhi`, `Noto Sans Devanagari` + 9 legal type classes |
| P02.05 | Three persistent display modes | **Verified** | Classical Light, Imperial Dark, Focused Reading (width/size) + no-flash bootstrap script + `localStorage` persistence |
| P02.06–P02.08 | Official branding & original logo | **Verified** | Title, tagline, `Developed by Shergill`, custom SVG favicon & header crest across layout, footer & 404 page |
| P02.09 | Original Lady Justice artwork | **Verified** | Generated `CLPA-ART-001` (`lady_justice_roman_1797246784503.jpg`) |
| P02.10 | Animated scales of justice (`ਤੱਕੜੀ — Scales of Justice`) | **Verified** | Lightweight CSS transform-only bronze scales SVG in `LadyJusticeArtwork.tsx`; static figure & background |
| P02.11 | Animation accessibility | **Verified** | Keyboard Pause/Resume button, `aria-pressed`, `localStorage`, automatic `prefers-reduced-motion` disable |
| P02.12 | Julius Caesar historical illustration | **Verified** | Generated `CLPA-ART-002` (`julius_caesar_forum_1797246786439.jpg`) with explicit imagined-historical disclaimer |
| P02.13 | Artwork attribution | **Verified** | Explicit captions & provenance distinguishing original artwork vs imagined historical illustrations |
| P02.14 | Media asset registry | **Verified** | `lib/design/media-registry.ts`, `docs/design/MEDIA-REGISTRY.md`, `/design-system#media-registry` |
| P02.15 | Indian practical illustrations readiness | **Verified** | 3 anonymised contemporary Indian illustrations (`CLPA-IND-001`..`003`) registered with zero real litigants |
| P02.16 | Complete 13-section homepage architecture | **Verified** | Modular `/components/home/*` sections verified via live HTTP smoke test |
| P02.17 | Commercial presentation (proposed, non-active) | **Verified** | Free active + 3 proposed plans clearly labelled; zero payments/Razorpay |
| P02.18 | Educational & institutional non-affiliation notices | **Verified** | Persistent footer notice band + dedicated `/legal/notices` page |
| P02.19 | Desktop collapsible sidebar & 5-item mobile bottom nav | **Verified** | `DesktopSidebar.tsx` (11 items) + `MobileNavigation.tsx` (5 items + Explore drawer + safe-area) |
| P02.20 | Context-sensitive navigation | **Verified** | `Breadcrumbs.tsx` (Back, Up to Parent, Roadmap return, Prev/Next chapter) on lessons, module hubs, judgments & explore pages |
| P02.21 | Daily Judgments entry page | **Verified** | `/daily-judgments` with verified HTTPS portals (SCI, P&H HC, eCourts, Sangrur) & honest status badges |

## 4. Phase 02 Engineering Enhancements & Acceptance (E02.01–E02.13, A02.01–A02.02)

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| E02.01 | Reusable component architecture | **Verified** | `AppShell`, `DesktopSidebar`, `MobileNavigation`, `SiteHeader`, `SiteFooter`, `HeroSection`, `LadyJusticeArtwork`, `ReadingToolbar`, `Breadcrumbs`, `StatusIndicator`, `States`, `AccessibleDialog` |
| E02.02 | Responsive design (320px–1440px) | **Partial (CSS/Layout Verified; No Headless Screenshots)** | Mobile-first grids, `overflow-x: clip`, safe-area padding, >=44px touch targets |
| E02.03 | Performance engineering | **Partial (Lab HTTP Measured; No Field CWV)** | Next `<Image>`, `display: 'swap'`, GPU transform-only scales, lab TTFB recorded |
| E02.04 | Interface language readiness | **Verified** | `/lib/i18n/ui-strings.ts` (`en`/`pa`/`hi`) with UTF-8 script unit tests |
| E02.05 | Professional interface states | **Verified** | `EmptyState`, `LoadingState`, `ErrorState`, `StatusIndicator` across pages & `/design-system` |
| E02.06 | Search interface foundation | **Verified** | `GlobalSearchDialog` (`Ctrl+K`) searching all 11 modules, 15 chapters, 18 roadmap stages & 10 glossary terms |
| E02.07 | Metadata & private preview identity | **Verified** | `robots: { index: false, follow: false }`, custom `app/icon.svg`, dynamic `html[lang]` |
| E02.08 | Design system showcase | **Verified** | `/design-system` live showcase (HTTP 200 verified) |
| E02.09 | Low-resource workstation compatibility | **Verified** | Single dev server, no heavy 3D/video engines, no Chromium install |
| E02.10 | Automated tests | **Partial (Unit + Smoke + TS + Lint PASS; Headless Playwright & Standalone Build Blocked by Sandbox)** | 19/19 unit, 23/23 live HTTP smoke, `tsc` 0 errors, `eslint` 0 errors |
| E02.11 | Independent visual & engineering review | **Verified (Sequential 8-Role Review)** | 3 defects caught & repaired; sequential limitation disclosed |
| E02.12 | Required Phase 02 documentation | **Verified** | All 8 mandated docs created/updated |
| E02.13 | Final recoverable Git checkpoint | **Verified (Local Checkpoint)** | Private local Git checkpoint created; off-host remote pending Owner URL |
| A02.01 | Functional acceptance (routes, breadcrumbs, themes, motion, mobile) | **Partial (SSR/Unit/Code Verified; Interactive Reload Needs Browser QA)** | All direct routes & breadcrumbs verified via HTTP 200; browser reload QA ready on live preview URL |
| A02.02 | Unavailable feature handling (zero dead links) | **Verified** | Upcoming Phase 05–06 items route cleanly to `/explore/[slug]` with honest pending status (unit & HTTP verified) |

## 5. Phase 03 Requirements (P03.01–P03.08)

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| P03.01 | Canonical curriculum expansion (Modules 05–10, 10 new chapters, 11 new MCQs) | **Verified** | `lib/curriculum-phase03.ts`, `lib/legal-data.ts` (`course-m00`..`course-m10`, 15 chapters, UTF-8 `en`/`pa`/`hi`, zero fabricated citations) |
| P03.02 | Directory-first curriculum catalog (`/courses`) | **Verified** | `app/courses/page.tsx`, `components/CoursesDirectoryClient.tsx` (track filters, search, per-module progress, supplemental Firestore courses) |
| P03.03 | Module overview hub (`/courses/[courseSlug]`) & hierarchical breadcrumbs | **Verified** | `app/courses/[courseSlug]/page.tsx`, `components/CourseOverviewClient.tsx`, updated `LessonDetailClient.tsx` (`Up to Module XX Overview`) |
| P03.04 | Practice directories, practical questions & spotlight activation + broken slug repair | **Verified** | `lib/navigation/catalogue.ts` (4 Phase 02 slug mismatches fixed; Superdari, Trial, Evidence, Cross-Examination & Judicial Precedents directories activated) |
| P03.05 | Expanded Global Search & sidebar/homepage integration | **Verified** | `GlobalSearchDialog` indexes all 11 modules & 15 chapters; `DesktopSidebar` links directly to `/courses`; `PracticeDirectoriesSection` showcases Modules 00–10 |
| P03.06 | Full 9-field trilingual Roadmap Editor (00–17) in Owner Admin Studio | **Verified** | `app/admin/page.tsx` loads overrides, edits all 9 fields safely (`updateDoc` vs `setDoc` preserving `createdAt`), and supports `deleteDoc` revert to canonical default |
| P03.07 | Supplemental Firestore Curriculum authoring in Owner Admin Studio | **Verified** | `app/admin/page.tsx` Curriculum tab lists 11 canonical modules and publishes/removes supplemental `/courses/{courseId}` records compliant with `firestore.rules` |
| P03.08 | Phase 03 automated tests & governance documentation | **Verified** | `tests/unit/phase03-curriculum-and-roadmap.test.ts`, expanded `tests/integration/http-smoke.test.ts`, `docs/phases/PHASE-03-REPORT.md` |

## 6. Phase 04 Requirements (P04.01–P04.06)

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| P04.01 | Immutable `/auditEvents` & `/contentRevisions` schema + deployed Firestore security rules | **Verified** | `firebase-blueprint.json`, `security_spec.md`, `firestore.rules` (0 ESLint errors, deployed via `DeployRules`) |
| P04.02 | Shared governance validators, safe URL guard & Master Gate parent sync | **Verified** | `lib/governance.ts`, `lib/admin-firestore.ts` |
| P04.03 | Lesson-level trilingual Firestore authoring & live module hub display | **Verified** | `components/admin/LessonAuthoringPanel.tsx`, `components/CourseOverviewClient.tsx` |
| P04.04 | Editorial content revision proposal & approval workflow (`draft` → `in_review` → `approved`/`rejected`/`superseded`) | **Verified** | `components/admin/RevisionGovernancePanel.tsx` |
| P04.05 | Immutable Audit Log viewer & judgment lifecycle controls (`draft`/`published`/`archived`) | **Verified** | `components/admin/AuditLogPanel.tsx`, `app/admin/page.tsx` |
| P04.06 | Phase 04 automated unit tests & governance documentation | **Verified** | `tests/unit/phase04-governance-and-audit.test.ts`, `docs/phases/PHASE-04-REPORT.md` |

## 7. Phase 05 Requirements (P05.01–P05.06)

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| P05.01 | Trilingual Punjab criminal laws, Police Rules (1934) & P&H High Court Rules dataset | **Verified** | `lib/punjab-criminal-laws.ts` (6 canonical entries, 4 Police Registers, 6-step Precedent Protocol, zero fabricated citations) |
| P05.02 | Interactive `/explore/punjab-criminal-laws` directory & Police Station Registers table | **Verified** | `components/PunjabCriminalLawsClient.tsx`, `app/explore/[slug]/page.tsx`, `lib/navigation/catalogue.ts` |
| P05.03 | Neutral Citation Format Validator (`INSC`/`PHHC`/Reporter) & 6-point Courtroom Precedent Readiness Protocol | **Verified** | `components/PrecedentInspectorPanel.tsx`, `components/JudgmentsPortalClient.tsx` |
| P05.04 | Judgments Archive Verification Status filter (`All` / `Owner Verified Only` / `Sample Previews Only`) | **Verified** | `components/JudgmentsPortalClient.tsx` |
| P05.05 | Global Search (`Ctrl+K`) indexing of Punjab local laws & Police Station Registers | **Verified** | `components/ui/AccessibleDialog.tsx` |
| P05.06 | Phase 05 automated unit & HTTP smoke tests + governance handover docs | **Verified** | `tests/unit/phase05-punjab-laws-and-precedent.test.ts`, `tests/integration/http-smoke.test.ts`, `docs/phases/PHASE-05-REPORT.md` |

## 8. Phase 06 Requirements (P06.01–P06.17, A06.01–A06.03)
*Uses the exact 6 master-plan statuses (`Working and verified`, `Implemented but awaiting external integration`, `Awaiting legal review`, `Partially implemented`, `Blocked`, `Not implemented`), keeping software mechanics separate from substantive legal review and local verification.*

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| P06.01 | Judicial File Movement Tracker, court-office simulator, drafting lab, virtual courtroom & Next-Hearing Preparation Desk around one versioned fictional matter (`MATTER-PB-SYN-001`) | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Fixtures)* | `lib/practice-lab/matter-workflow.ts`, `components/practice-lab/PunjabPracticeLabClient.tsx`, `/practice-lab`, `T06-01` |
| P06.02 | One canonical reviewed workflow across tracker, lesson, exercise & printable checklist | **Working and verified** *(Model)* · **Awaiting legal review** *(Workflow)* | `CANONICAL_WORKFLOW_STEPS` across Swimlanes, List, Printable Checklist & canonical module links |
| P06.03 | Model preparer, submitter, receiving office/official, register, scrutiny, endorsement, acceptance/rejection/referral, objection, correction, resubmission, courtroom movement, outcome, custody & next step | **Working and verified** | Full workflow step schema + `wf-alt-referral` & `wf-alt-rejection` (`T06-01`, `T06-02`) |
| P06.04 | Swimlanes, keyboard-accessible ordered list alternative, source & review state per step | **Working and verified** | Swimlanes + ordered list + 4 beginner questions + official source URLs |
| P06.05 | Locality profiles & visit planner for Sangrur, Sunam & P&H High Court with official links, date checked & Owner single-fact withdrawal | **Partially implemented** | `lib/practice-lab/localities.ts`, `/practice-lab?tab=localities`, `LocalityGovernancePanel.tsx` in `/admin`, deployed `/localityFacts` rules (`T06-03`) |
| P06.06 | Keep unverifiable counters pending (`Pending local verification`); never infer Sunam from Sangrur | **Working and verified** | Unverified counters marked `pending-local-verification`; Sunam isolated (`T06-03`) |
| P06.07 | Register all 10 drafting template families with learner-copy edits and honest pending state for unreviewed originals | **Awaiting legal review** | `DRAFTING_TEMPLATE_FAMILIES` (all 10 families registered; `T06-04`) |
| P06.08 | Validate placeholders, annexures, cross-references & regenerate document index; distinguish submitted/objection/corrected revisions | **Working and verified** | `validateDraftSubmission`, `buildDocumentIndex`, first-problem focus, `rev-1`/`rev-2` history (`T06-01`, `T06-04`) |
| P06.09 | Simulate remand, appearance, bail, examination-in-chief, cross, evidentiary objections, arguments & compliance | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Scenarios)* | `lib/practice-lab/courtroom-rubrics.server.ts`, `/api/practice/evaluate` (`T06-01`, `T06-05`) |
| P06.10 | Synthetic files, learner-scoped persistent branches, versioned server-side rubrics/keys, replay & scoped reset | **Working and verified** | `usePracticeBranch.ts`, `/users/{uid}/practiceAttempts/{attemptId}`, server-only rubrics, replay & single-branch reset (`T06-02`, `T06-04`, `T06-05`) |
| P06.11 | Next-Hearing Preparation Desk (latest order, next event, confirmed/disputed issues, evidence, unresolved defects, index & tasks) | **Working and verified** | Hearing Desk tab (`nextHearingDate: null`, no auto-completed tasks; `T06-01`) |
| P06.12 | Export an educational preparation sheet | **Working and verified** | Printable educational preparation sheet inside `/practice-lab?tab=hearing-desk` |
| P06.13 | Exclude real client uploads | **Working and verified** | UI `rejectRealFileUpload` + server `POST /api/practice/upload` (`403 REAL_CLIENT_UPLOADS_PROHIBITED`; `T06-05`) |
| P06.14 | Dedicated Evidence Workbench (BSA 2023 & IEA 1872, witness examination, exhibits, objections & 3-question electronic evidence) | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Fixtures)* | `/evidence-workbench`, `EvidenceWorkbenchClient.tsx`, original labels preserved, 3 independent CCTV questions (`T06-06`) |
| P06.15 | IPC/BNS, CrPC/BNSS & IEA/BSA comparison with versioned sources, one-to-many & no-equivalent vs unmapped, distinct 3-axis analysis & `"Indeterminate — Further Legal Review Required"` | **Working and verified** *(Engine & UI)* · **Awaiting legal review** *(Statutory audit)* | `/law-comparison`, `LawComparisonClient.tsx`, `analyzeTransitionalApplicability` (`T06-06`) |
| P06.16 | Special-statute workspaces for all 18 subjects (Prison Law & Temporary Release tracked separately) | **Working and verified** *(18 workspaces)* · **Awaiting legal review** *(Commissions)* | `/special-statutes`, `SpecialStatutesClient.tsx`, `SPECIAL_STATUTE_WORKSPACES` (`T06-07`) |
| P06.17 | Separate commissioning verification of formal titles, ingredients, forum, procedure, bail, evidence, authorities, exceptions, territorial reach & transitions + source-change invalidation | **Working and verified** *(Controls)* · **Awaiting legal review** *(Specialists)* | 10 independent review tasks per subject, `unassigned-not-contacted`, `invalidateSubjectApprovalsOnSourceChange` (`T06-07`) |
| A06.01 | Section 01 end-to-end learner journey operational with language/reload persistence | **Working and verified** *(Unit/SSR/API; Browser QA on preview URL)* | `PracticalQuestionLauncher.tsx` → `/practice-lab`, `T06-01` |
| A06.02 | Security, learner isolation, zero client answer-key leak & isolated lesson progress | **Working and verified** | Deployed `firestore.rules`, `T06-05` unit + live HTTP API tests |
| A06.03 | Honest status separation (`Private mechanics test` / `Awaiting legal review`), zero fabricated dates/citations, paid tiers proposed | **Working and verified** | Explicit labels across Phase 06 UIs, `COMMERCIAL_TIERS_PROPOSED`, `docs/phases/PHASE-06-REPORT.md` |


