# PROJECT-STATUS.md — Criminal Law Practice Academy (CLPA)

**Last Updated**: 2026-12-16  
**Active Phase Completed**: **Phase 07 — Precedent Library, Citation Inspector & Corrections Governance** (Awaiting Owner Review & Phase 08 Authorization)  
**Brand**: Criminal Law Practice Academy · *Learn the Law. Understand the Courts. Practise Independently.* · **Developed by Shergill**

## Subsystem Status Matrix

| Subsystem | Master-Plan Status | Notes |
|---|---|---|
| Roman Design System, Typography & 3 Display Modes (`P02.01`–`P02.05`) | **Working and verified** | 9 exact hex tokens, WCAG 2.2 AA contrast verified, Classical Light / Imperial Dark / Focused Reading preserved |
| Original Artwork & Animated Scales (`P02.09`–`P02.15`) | **Working and verified** | `CLPA-ART-001` (Lady Justice), `CLPA-ART-002` (Julius Caesar imagined historical visual), accessible Pause/Resume `ਤੱਕੜੀ` scales |
| Canonical 11-Module Curriculum & Directory Routes (`P03.01`–`P03.05`) | **Working and verified** | All 11 modules (`course-m00`..`course-m10`), 15 canonical chapters + live Owner-authored Firestore supplemental briefings |
| Owner Admin Studio, Audit Trail, Revisions & Locality Facts (`P04.01`–`P04.06`, `P06.05`, `P07.04`–`P07.17`) | **Working and verified** | 10-tab `/admin` Studio adding `Precedents (P07)` & `Source Registry`, plus `Draft Study Notice` handoff from Corrections Queue logged atomically to `/auditEvents` |
| Punjab Criminal Laws Directory, Police Registers & Daily Judgments Search (`P05.01`–`P05.06`) | **Working and verified** | Live `/explore/punjab-criminal-laws`, `/judgments` multi-field search, date range filtering & `PrecedentInspectorPanel` |
| Precedent Library, Source Registry, Citation Inspector & Study Notices (`P07.01`–`P07.17`, `A07.01`–`A07.02`) | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Sample Fixtures)* | Live `/precedents` (12 official primary + 5 discovery indexes, side-by-side comparison, sentence pinpoint inspector, approved Study Change Notices), `/users/{uid}/researchCards`, restricted export & `/notebook` alert propagation |
| Punjab Practice Lab: Tracker, Drafting, Virtual Courtroom & Hearing Desk (`P06.01`–`P06.04`, `P06.07`–`P06.13`) | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Fixtures)* | Live `/practice-lab` around `MATTER-PB-SYN-001`, 10 drafting families, server-evaluated 8-event courtroom (`/api/practice/evaluate`), real upload block (`403 /api/practice/upload`), printable Next-Hearing sheet |
| Locality Profiles & Visit Planner (`P06.05`–`P06.06`) | **Partially implemented** | Sangrur, Sunam & P&H High Court profiles + Owner single-fact withdrawal live; unverified physical counters explicitly marked `Pending local verification` |
| Dedicated Evidence Workbench & 3-Axis Law Comparison (`P06.14`–`P06.15`) | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Fixtures)* | Live `/evidence-workbench` (BSA/IEA + 3-question CCTV inspector) & `/law-comparison` (3 comparison tables + 3-axis transitional analyzer) |
| Special Criminal Statutes Commissioning Workspaces (`P06.16`–`P06.17`) | **Working and verified** *(18 workspaces)* · **Awaiting legal review** *(Commissions)* | Live `/special-statutes` registering all 18 subjects (`Prison Law` & `Temporary Release` separate), 10 independent review fields each |
| Firebase Auth & Isolated Firestore (`P01.05`, `P04.01`, `P06.05`, `P07.01`–`P07.17`) | **Working and verified** | Isolated DB `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` (`intelligent-cosine-kghtt`), hardened `firestore.rules` (incl. `sourceRegistry`, `precedents`, `studyChangeNotices`, `researchCards`) deployed via `DeployRules` |
| Phase 08 External Court Intake & Commercial Tiers | **Not implemented** | Intentionally withheld pending explicit Owner authorization (`M18`, `M22`) |
