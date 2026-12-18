# Incident Response, Urgent Withdrawal & Recovery Runbook — Criminal Law Practice Academy (CLPA)

**Owner & Data Fiduciary**: BabbuShergill73@gmail.com (`ACADEMY_IDENTITY.soleOwnerEmail`)  
**Jurisdiction**: India — Punjab (Sangrur District Courts, Sunam Court Complex, Punjab and Haryana High Court, Chandigarh)  
**Isolated Firebase Project**: `intelligent-cosine-kghtt`  
**Isolated Firestore Database**: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`  
**Requirement Coverage**: `M21`, `P01.08`–`P01.10`, `P04.20`, `P04.21`, `P09.08`, `P09.09`, `P09.11`, `P09.13`

---

## 1. Severity Classification Matrix

| Severity | Definition & Examples | Initial Triage Target | Escalation Owner |
| :--- | :--- | :--- | :--- |
| **SEV-1 (Critical)** | Exposed secret (`GEMINI_API_KEY`, `RESEARCH_TOKEN_SECRET`, `OFFERINGS_WEBHOOK_SANDBOX_SECRET`), accidental Civil Academy cross-connection, breach of DPDP-regulated personal data or POCSO/protected-witness identity exposure, unauthorised write to Firestore/Storage | Immediate (< 15 minutes) | Sole Owner (`BabbuShergill73@gmail.com`) |
| **SEV-2 (High)** | Urgent legal withdrawal required (inaccurate statutory claim, erroneous citation, withdrawn court order), offline IndexedDB cache serving withdrawn content, broken auth check on protected API routes | < 1 hour | Sole Owner + Assigned Legal Reviewer |
| **SEV-3 (Medium)** | AI provider outage (`gemini-4-hydrogen` / `gemini-3.5-flash-lite`), failed scheduled Daily Judgments check, transient IndexedDB sync mismatch, SVG diagram render warning | < 4 hours | Sole Owner |
| **SEV-4 (Low)** | Broken external reference link, typography or Gurmukhi/Devanagari wrap issue on narrow screen, non-blocking UI notice update | Next planned maintenance cycle | Sole Owner |

---

## 2. Urgent Legal Withdrawal & Offline Cache Invalidation SOP (`P04.20`, `P09.08`, `A09.01`)

When a published judgment brief, statutory note, locality record, or lesson revision is found to contain a material legal error, unredacted identifying information, or a court-recalled order:

1. **Mark Record Withdrawn (`Owner Studio -> Phase 07/08/09 Governance`)**:
   - Transition status to `withdrawn` with a mandatory withdrawal reason and timestamp.
   - Add the canonical ID (`judgment:<slug>` or `lesson:<id>`) to the withdrawal manifest exposed at `/api/offline/manifest`.
2. **Retrieval & Search Exclusion (`P09.01`, `A09.01`)**:
   - `retrieveAuthorisedPassages` in `/lib/phase09/tutor-engine.ts` filters strictly for `published` and non-withdrawn revisions (`!withdrawnIds.has(id)`).
   - `/api/ai/semantic-search` removes withdrawn/excluded IDs before ranking or returning snippets.
3. **Offline Client Purge (`P09.08`, `A09.01`)**:
   - Next time any learner reconnects, `reconcileOfflineRevisions()` in `/lib/phase09/offline-store.ts` fetches `/api/offline/manifest` (served with `Cache-Control: no-store`), purges every local IndexedDB copy matching a withdrawn or superseded ID, and logs the revocation timestamp visible in Settings and Lesson/Judgment banners.
4. **Shared Cache Protection (`P09.09`)**:
   - `/admin/*`, `/api/*`, `/notebook/*`, and `/settings/*` emit `Cache-Control: no-store, no-cache, must-revalidate, max-age=0`.
   - `/public/sw.js` bypasses caching for all `/api/*`, `/admin/*`, `/notebook/*`, `/settings/*`, and authenticated requests.
5. **External Export Limit Disclosure (`P09.10`)**:
   - Printed sheets, JSON/Markdown exports, and saved PDFs downloaded *prior* to withdrawal cannot be remotely erased from a learner's device; all exports embed revision hash, access date, and the P09.10 verification notice reminding readers to confirm status on CLPA before reliance.

---

## 3. Secret Rotation Procedures (`P09.13`)

| Secret Variable | Storage Location | Rotation Steps |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Server runtime environment only (`process.env`, never `NEXT_PUBLIC_*`) | 1. Generate new key in Google AI Studio / Cloud Console with IP/quota caps.<br>2. Update hosting secret manager.<br>3. Restart server (`restart_dev_server` / runtime redeploy).<br>4. Revoke compromised key.<br>5. Verify `/api/ai/tutor` health in preview. |
| `RESEARCH_TOKEN_SECRET` | Server runtime environment only | 1. Generate 32+ random bytes (`openssl rand -hex 32`).<br>2. Deploy new secret (invalidates previously signed research notebook export tokens immediately).<br>3. Record incident audit entry. |
| `OFFERINGS_WEBHOOK_SANDBOX_SECRET` | Server runtime environment only | 1. Generate 32+ random bytes.<br>2. Update sandbox HMAC verifier environment.<br>3. Re-test `/api/offerings/webhook-test` signature verification & replay rejection. |
| `CLPA_OWNER_PAID_AI_ENABLED` | Server runtime environment (`"false"` by default) | Keep `"false"` until explicit written Owner sign-off (`P09.06`). |

---

## 4. Separate Restore & Recovery Procedures (`P01.09`, `P09.11`)

Database, Storage, Authentication, and Source Code are backed up and recovered **independently** so failure in one plane does not cascade:

1. **Source Code & Configuration (`Git`)**:
   - Checkpoint maintained per phase on private repository branch.
   - Rollback: `git checkout <verified-phase-tag>` and re-run `npx tsc --noEmit && npm run lint && npm run build`.
2. **Cloud Firestore (`ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`)**:
   - Export collection snapshots (`courses`, `judgments`, `sources`, `phase09Governance`, `learnerFeedback`, `userProgress`, `researchNotebook`) to isolated backup bucket in project `intelligent-cosine-kghtt`.
   - Restore test: run `assertCriminalAcademyIsolation()` (`lib/env.ts`) before and after import to guarantee zero Civil Academy leakage. Re-deploy `firestore.rules` after running `npx eslint firestore.rules`.
3. **Firebase Storage (Uploaded PDFs / Media)**:
   - Maintain immutable SHA-256 hashes per PDF (`originalHash`) in the source/judgment registry.
   - Re-upload verified primary copies only from Owner-controlled archive; re-verify checksums against `judgments` metadata.
4. **Firebase Authentication & Identities (`BabbuShergill73@gmail.com`)**:
   - Firebase Auth UIDs and custom claims are bound to provider-backed Google Sign-In with mandatory Owner MFA.
   - Owner recovery uses verified Google Account recovery (MFA backup codes stored offline by Owner). Self-registration NEVER assigns Owner privileges (`P04.05`, verified in `firestore.rules`).

---

## 5. Recovery Objectives & Breach Notification (DPDP Act, 2023)

- **Target RPO (Recovery Point Objective)**: <= 24 hours for editorial curriculum/judgment revisions; immediate audit log append for governance/withdrawal actions.
- **Target RTO (Recovery Time Objective)**: <= 4 hours for full isolated preview restoration.
- **Digital Personal Data Protection Act, 2023 (India) Readiness**:
  - Data minimisation (`P09.11`): Only signed-in learner UID, minimal study timestamps, saved synthetic notes, and explicit opt-in feedback are stored. Real client files, sensitive Aadhaar/PAN/phone numbers, and protected witness/minor identities are blocked client/server-side (`detectAndRedactSensitiveInput`).
  - Self-serve export & deletion: Available via `/settings` (JSON/Markdown bundle + local IndexedDB purge + server deletion request).
  - Pre-registration gate: Live public registration, commercial checkout, and personal data collection beyond the Owner-invited preview remain gated pending statutory/privacy counsel review (`DPDP_READINESS_STATUS`).
