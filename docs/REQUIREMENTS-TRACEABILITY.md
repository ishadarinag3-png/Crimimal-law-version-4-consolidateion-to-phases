# Requirements Traceability Register — Criminal Law Practice Academy

Preserves all permanent Master Mandate identifiers (`M01`–`M24`), Phase 01 identifiers (`P01.01`–`P01.11`, `E01.01`–`E01.12`, `A01.01`–`A01.03`), and Phase 02 identifiers (`P02.01`–`P02.21`, `E02.01`–`E02.13`, `A02.01`–`A02.02`) without renumbering.

## 1. Master Requirement Register (M01–M24)

| ID | Title | Current Status (End of Phase 02) | Evidence / Notes |
|---|---|---|---|
| M01 | Team and mission | **In Progress (Phase 02 Verified)** | Sequential multi-role design, engineering, accessibility & QA executed |
| M02 | Preservation and authority | **Verified** | Existing CLPA routes, Firebase DB, rules, and curriculum preserved intact |
| M03 | Brand and artwork | **Verified (Phase 02)** | Roman palette, original Lady Justice (`CLPA-ART-001`), animated bronze scales, Julius Caesar cultural visual (`CLPA-ART-002`), Media Registry |
| M04 | Homepage and navigation | **Verified (Phase 02)** | 13-section modular homepage, collapsible desktop sidebar (11 items), 5-item mobile bottom nav, context breadcrumbs |
| M05 | Directory-first catalogue | **Partial (14 Directory Shells + Modules 0–4)** | Full canonical authoring scheduled for Phase 03 |
| M06 | Editable criminal case roadmap | **Verified** | Stages 00–17 active with stable IDs (`stage-00`..`stage-17`) & Admin override |
| M07 | Office and locality practice | **Partial** | Sangrur, Sunam & P&H High Court workflows documented in Modules 0–4 & Glossary |
| M08 | Student dashboard and notebook | **Verified (Phase 02 Preview)** | `/notebook` + truthful Continue Learning & Dashboard Preview (zero fabricated stats) |
| M09 | Owner Administration Studio | **Partial (Core Verified; Full Phase 04)** | `/admin` protected by verified Sole-Owner Google Auth + Firestore Rules |
| M10 | Precedent and citation inspection | **Partial** | Structured judgment schema, sample disclosure & Landmark empty state |
| M11 | Sources and corrections | **Verified** | 6 official sources + `/corrections` learner report & owner resolution workflow |
| M12 | Daily Judgments | **Partial (Entry Page Verified in Phase 02)** | `/daily-judgments` & `/judgments` with verified official portal links; automated ingestion in Phase 08 |
| M13 | Languages and search | **Verified (Foundation + Global Search UI)** | UTF-8 `en`/`pa`/`hi`/`bilingual` + `Noto Sans Gurmukhi/Devanagari` + `GlobalSearchDialog` |
| M14 | Practical pedagogy | **Partial (Modules 0–4)** | 7-question practical pedagogy + checklists + bare-act cross-refs + MCQs |
| M15 | Simulations and drafting | **Partial** | Drafting Lab (3 templates) active; courtroom/cross-examination simulators in Phase 06 |
| M16 | Special statutes & transitional law | **Partial** | NDPS Module 3 + 12-row IPC/CrPC/IEA vs BNS/BNSS/BSA table (incl. Sec. 531 BNSS) |
| M17 | Evidence-grounded AI tutor | **Verified (Free Tier)** | Server-side `/api/ai/tutor`, `/api/ai/deep-research`, `/api/ai/analyze-doc` with abstention prompt |
| M18 | Commercial strategy | **Prepared (Non-Commercial Proposed UI)** | Proposed tiers displayed without payments, Razorpay, or forced paywalls (`P02.17`) |
| M19 | Technical integrity | **Verified** | Strict TypeScript, ESLint 0 errors, Zod validation, 16 unit + 12 HTTP smoke tests |
| M20 | Offline learning | **Missing (Later Phase)** | Deferred to authorized offline/PWA phase |
| M21 | Security, privacy and ethics | **Verified (Phase 02)** | Pillar 0 default-deny rules, secret hygiene tests, noindex preview, Privacy/Terms/Notices page |
| M22 | Order and phase gates | **Verified** | Halting cleanly at Phase 02 handoff; no auto-advance to Phase 03 |
| M23 | Independent acceptance | **Partial (Sequential Review; No Headless Browser)** | Truthful test reporting with sandbox constraints disclosed |
| M24 | Owner handover | **Verified (Phase 01 & 02 Docs)** | Complete design, media, accessibility, architecture, security & handoff docs |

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
| P02.20 | Context-sensitive navigation | **Verified** | `Breadcrumbs.tsx` (Back, Up to Parent, Roadmap return, Prev/Next chapter) on lessons, judgments & explore pages |
| P02.21 | Daily Judgments entry page | **Verified** | `/daily-judgments` with verified HTTPS portals (SCI, P&H HC, eCourts, Sangrur) & honest status badges |

## 4. Phase 02 Engineering Enhancements & Acceptance (E02.01–E02.13, A02.01–A02.02)

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| E02.01 | Reusable component architecture | **Verified** | `AppShell`, `DesktopSidebar`, `MobileNavigation`, `SiteHeader`, `SiteFooter`, `HeroSection`, `LadyJusticeArtwork`, `ReadingToolbar`, `Breadcrumbs`, `StatusIndicator`, `States`, `AccessibleDialog` |
| E02.02 | Responsive design (320px–1440px) | **Partial (CSS/Layout Verified; No Headless Screenshots)** | Mobile-first grids, `overflow-x: clip`, safe-area padding, >=44px touch targets |
| E02.03 | Performance engineering | **Partial (Lab HTTP Measured; No Field CWV)** | Next `<Image>`, `display: 'swap'`, GPU transform-only scales, lab TTFB recorded |
| E02.04 | Interface language readiness | **Verified** | `/lib/i18n/ui-strings.ts` (`en`/`pa`/`hi`) with UTF-8 script unit tests |
| E02.05 | Professional interface states | **Verified** | `EmptyState`, `LoadingState`, `ErrorState`, `StatusIndicator` across pages & `/design-system` |
| E02.06 | Search interface foundation | **Verified** | `GlobalSearchDialog` (`Ctrl+K`) searching verified multilingual academy data |
| E02.07 | Metadata & private preview identity | **Verified** | `robots: { index: false, follow: false }`, custom `app/icon.svg`, dynamic `html[lang]` |
| E02.08 | Design system showcase | **Verified** | `/design-system` live showcase (HTTP 200 verified) |
| E02.09 | Low-resource workstation compatibility | **Verified** | Single dev server, no heavy 3D/video engines, no Chromium install |
| E02.10 | Automated tests | **Partial (Unit + Smoke + TS + Lint PASS; Headless Playwright & Standalone Build Blocked by Sandbox)** | 16/16 unit, 12/12 live HTTP smoke, `tsc` 0 errors, `eslint` 0 errors |
| E02.11 | Independent visual & engineering review | **Verified (Sequential 8-Role Review)** | 3 defects caught & repaired; sequential limitation disclosed |
| E02.12 | Required Phase 02 documentation | **Verified** | All 8 mandated docs created/updated |
| E02.13 | Final recoverable Git checkpoint | **Verified (Local Checkpoint)** | Private local Git checkpoint created; off-host remote pending Owner URL |
| A02.01 | Functional acceptance (routes, breadcrumbs, themes, motion, mobile) | **Partial (SSR/Unit/Code Verified; Interactive Reload Needs Browser QA)** | All direct routes & breadcrumbs verified via HTTP 200; browser reload QA ready on live preview URL |
| A02.02 | Unavailable feature handling (zero dead links) | **Verified** | Every upcoming directory/tool routes to `/explore/[slug]` with honest pending status (unit & HTTP verified) |
