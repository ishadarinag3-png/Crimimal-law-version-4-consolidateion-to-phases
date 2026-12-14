# Criminal Law Practice Academy (CLPA) — Firestore Security Specification

## 1. Data Invariants
1. **Sole-Owner Authority (M09 / M21)**: Only the verified owner (`BabbuShergill73@gmail.com` with `email_verified == true`) or an explicitly granted UID in `/admins/{uid}` may create, edit, publish, archive, or delete `/judgments`, `/courses`, `/courses/{courseId}/lessons`, `/roadmapStages`, or `/admins`.
2. **Public Read Scope**: Unauthenticated and student visitors may ONLY read documents in `/judgments`, `/courses`, `/lessons`, and `/roadmapStages` whose `status == 'published'`. Draft and archived records are visible exclusively to admins.
3. **PII Isolation**: `/users/{userId}` contains email and personal preferences. No user may read or list another user's profile, notes, or progress.
4. **No Self-Assigned Admin Roles**: On `/users/{userId}` create, non-admin callers MUST have `role == 'student'` and cannot mutate `role` on update.
5. **Strict Key Allowlists & Size Bounds**: Every create and update passes an `isValid[Entity]` blueprint validating required keys, allowed keys (`hasOnly`), string `.size()` limits, bounded arrays (`statutes.size() <= 10`), and server-enforced timestamps (`request.time`).
6. **Master Gate & Immutability**: Subcollection documents (`/users/{userId}/notes/{noteId}`, `/users/{userId}/progress/{lessonId}`) verify parent user ownership (`userId == request.auth.uid`), match `ownerId == request.auth.uid`, and lock immutable fields (`ownerId`, `createdAt`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Self-Elevation Attack**: Student creates `/users/{uid}` with `{ role: "admin" }`.
2. **Role Mutation Attack**: Student updates `/users/{uid}` changing `role` from `"student"` to `"admin"`.
3. **Unverified Admin Email Spoof**: Request with `token.email == "BabbuShergill73@gmail.com"` but `token.email_verified == false` attempts to write `/judgments/j1`.
4. **Public Draft Scraping**: Public visitor queries `/judgments` without filtering `status == "published"` or attempts `get` on a `status: "draft"` judgment.
5. **PII Blanket Read**: Authenticated User B attempts `get` or `list` on `/users/userA`.
6. **Cross-Tenant Note Spoofing**: User B attempts to create `/users/userA/notes/n1` with `ownerId: "userB"`.
7. **Shadow Field Injection**: Admin or student includes undocumented ghost field `isVerified: true` on `/users/{uid}/notes/n1`.
8. **ID Poisoning**: Client writes to `/users/{uid}/notes/` with a 1500-byte invalid ID containing special characters (`../../admin`).
9. **Denial-of-Wallet Oversized Payload**: Student writes a 50KB string to `/users/{uid}/notes/n1.content` (exceeding 8000-byte limit).
10. **Timestamp Backdating**: Client supplies a fake past timestamp for `createdAt` instead of `request.time`.
11. **Terminal State Bypass on Corrections**: Non-admin reporter attempts to update `/corrections/{id}` to `status: "resolved"`.
12. **Unbounded Statute Array Injection**: Admin attempts to create `/judgments/j1` with 25 elements in `statutes` (exceeding limit of 10).
