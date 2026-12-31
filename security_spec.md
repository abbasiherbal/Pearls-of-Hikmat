# Security Specification — Mufradat Unani Materia Medica

## 1. Data Invariants
1. Every document inside `/monographs/{monographId}` must carry a valid `id` matching the path ID (`^[a-zA-Z0-9_\-]+$`, max 128 chars) and an immutable `ownerId` matching `request.auth.uid` on creation.
2. Public encyclopedia reads (`get` and `list`) only expose monographs with `visibility == 'public'`. Private drafts (`visibility == 'private'`) are readable solely by `ownerId` or a verified Admin.
3. Only signed-in users with `request.auth.token.email_verified == true` may create or mutate monographs.
4. No unverified or spoofed email can gain Admin privileges: `isAdmin()` requires `email_verified == true`.
5. All timestamp fields (`createdAt`, `updatedAt`, `savedAt`) must equal server `request.time` on write, and `createdAt` and `ownerId` are immutable on update.
6. Every string has an explicit `.size()` cap matching `firebase-blueprint.json`; every list is strictly size-bounded and first-element type-checked.
7. `/users/{userId}/bookmarks/{monographId}` is strictly isolated to `request.auth.uid == userId`; cross-user read or write is denied.
8. `/admins/{userId}` forbids all client writes.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Create**: Anonymous client calls `setDoc(/monographs/bad-1, ...)` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Signed-in user with `email_verified: false` attempts to create a monograph -> `PERMISSION_DENIED`.
3. **Admin Email Spoofing**: User claims admin email with `email_verified: false` and tries to delete another user's monograph -> `PERMISSION_DENIED`.
4. **Owner Spoofing**: User A creates a monograph setting `ownerId: "user-B"` -> `PERMISSION_DENIED`.
5. **Shadow / Ghost Field Injection**: User A creates a monograph with extra field `isAdminApproved: true` -> `PERMISSION_DENIED`.
6. **Value Poisoning on Update**: User A updates `englishName` to a 500-char string (cap 120) -> `PERMISSION_DENIED`.
7. **Timestamp Forgery**: User A passes client-forged `createdAt: "1999-01-01"` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
8. **Immutable Field Hijack**: User A updates `ownerId` or `createdAt` on an existing monograph -> `PERMISSION_DENIED`.
9. **ID Poisoning**: Client writes to `/monographs/` with a 200-char ID or spaces/symbols -> `PERMISSION_DENIED`.
10. **Array Overflow DoS**: Client pushes 50 entries into `afal` (cap 15) -> `PERMISSION_DENIED`.
11. **Private Draft Leak**: User B lists or gets `/monographs/draft-a` where `visibility == 'private'` and `ownerId == 'user-A'` -> `PERMISSION_DENIED`.
12. **Cross-User Bookmark Snooping**: User B reads or writes `/users/user-A/bookmarks/kalonji` -> `PERMISSION_DENIED`.
