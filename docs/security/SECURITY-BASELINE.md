# Security Baseline & Governance Specification (P01.05, P01.07, E01.07)

## 1. Foundational Security Controls Implemented
1. **Secret Management**:
   - `GEMINI_API_KEY` is accessed exclusively in server-side modules (`lib/gemini.ts`, `/app/api/ai/*`).
   - Verified via automated unit test (`tests/unit/isolation-and-env.test.ts`) that zero client components or page modules reference `GEMINI_API_KEY`.
   - `.gitignore` excludes `.env*` (except `.env.example`), `node_modules/`, `.next/`, `coverage/`, and `*.log`; backup archives are stored strictly outside the workspace (`/tmp/clpa-phase01-backup`) so they can never be committed to Git.
2. **Environment Validation & Isolation (`lib/env.ts`)**:
   - Validates runtime configuration with Zod (`validateRuntimeEnvironment`).
   - Rejects `NEXT_PUBLIC_GEMINI_API_KEY` if ever set.
   - Blocks startup if Firebase config or academy identifiers match Civil Law Practice Academy patterns or unexpected database IDs.
3. **Database Access Policies (`firestore.rules` & `security_spec.md`)**:
   - **Pillar 0 Default-Deny**: `match /{document=**} { allow read, write: if false; }`.
   - **Verified Sole-Owner Authority**: Write/publish/delete on `/judgments`, `/courses`, `/lessons`, `/roadmapStages`, and `/admins` requires `email_verified == true` and exact match to `babbushergill73@gmail.com` (or explicit `/admins/{uid}` grant).
   - **Anti-Self-Elevation**: Standard learners cannot register or update their `/users/{uid}` profile with `role: "admin"`.
   - **PII & Private Note Isolation**: Learners may only access their own `/users/{uid}`, `/users/{uid}/notes/*`, and `/users/{uid}/progress/*` documents.
   - **Strict Allowlists & Bounds**: `hasOnly(...)` key validation, string length limits, bounded statute arrays (`<= 10`), and server-enforced `request.time` timestamps.
   - **Static Rules Audit**: Verified with `npx eslint firestore.rules` (`@firebase/eslint-plugin-security-rules`) — **0 errors, 0 warnings**.
4. **Input Validation & Sanitization**:
   - Server API routes validate inputs (prompt sizes, allowed file MIME types, 12 MB upload cap).
   - Editable Procedural SVG Studio sanitizes all generated and edited SVG markup via `DOMPurify` (`USE_PROFILES: { svg: true }`) before rendering or exporting.
5. **Secure Error Handling**:
   - `formatGeminiError()` translates 403/429/404/500 errors into actionable user messages without exposing API keys or internal stack traces.
   - Logging avoids printing secret environment values.
6. **Dependency Auditing**:
   - `bun audit --audit-level=high` executed during Phase 01.
   - **Result**: Zero high/critical advisories in runtime dependencies (`next`, `react`, `firebase`, `@google/genai`, `zod`, `dompurify`, `react-markdown`). Advisory alerts reported only in build-time CLI/CSS tooling (`postcss`, transitive `tar` under `firebase-tools` / `@tailwindcss/postcss`), tracked for upstream toolchain updates.

## 2. Authority & Access Assessment (P01.07)

| Resource Area | Current Local / Sandbox Access | Production Modification Status |
|---|---|---|
| Local workspace (`/app/applet`) | Full read/write inside isolated sandbox | N/A (sandbox development workspace) |
| Private Git repository | Local private Git repository initialized in `/app/applet` (no remote push credentials configured) | Remote private repository not yet linked (Owner decision) |
| Firestore database | Dedicated dev database `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` provisioned and rules deployed | Separate production database not provisioned; production untouched |
| Firebase Auth (Google) | Configured for sandbox/preview domains via `firebase-applet-config.json` | Production custom domain OAuth authorized domains pending Owner setup |
| Firebase Storage | Bucket identifier present (`intelligent-cosine-kghtt.firebasestorage.app`) | Storage rules & private download signing not yet configured |
| Hosting / Production | Preview Cloud Run URLs managed by AI Studio | **Blocked / Not Authorized** (A01.02 — no production deployment performed) |

## 3. Future Controls Planned (Phase 04+)
- API rate limiting (per-IP / per-UID quota enforcement on `/api/ai/*`).
- Session revocation & admin audit log stream (`/auditEvents/{eventId}`).
- Firebase Storage security rules and short-lived signed URLs for licensed/private judicial PDFs.
- Automated CI dependency and security-rule gates in `.github/workflows/`.
