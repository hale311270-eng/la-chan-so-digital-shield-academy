# Security Specification – Lá Chắn Số Firestore Rules

## 1. Data Invariants
1. Default-deny catch-all: every path outside explicitly matched collections rejects read and write.
2. PII isolation: `/users/{userId}` holds `email` and `displayName` and is readable/writable strictly by `request.auth.uid == userId`. Collection listing on `/users` is forbidden (`allow list: if false`).
3. Parent Master Gate: subcollections `/users/{userId}/quizAttempts/{attemptId}` and `/users/{userId}/activities/{activityId}` require an existing parent `/users/{userId}` document and `resource.data.uid == request.auth.uid` on list queries.
4. Verified writes: all `create`, `update`, and `delete` operations require `request.auth.token.email_verified == true`.
5. Temporal integrity: `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on create and update.
6. Immutable records: `quizAttempts` and `activities` are append-only (no client `update`). `contactMessages` cannot be altered or deleted by the submitter after creation.
7. Bounded payloads: every string has `.size()` limits, every array is strictly bounded (`<= 64` or `<= 32`) with first-element string type check when non-empty, and all single-doc IDs match `^[a-zA-Z0-9_\\-]+$` (max 128 chars).

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Cross-user profile read**: Authenticated user B reads `/users/userA`.
2. **User directory scraping**: Authenticated user A runs `list` on `/users`.
3. **Identity spoofing on create**: User A creates `/users/userA` with `{ uid: "userB", ... }`.
4. **Shadow field injection**: User A creates/updates `/users/userA` with extra key `isAdmin: true` or `role: "admin"`.
5. **Unverified email write**: User with `email_verified: false` creates `/users/userA` or `/contactMessages/m1`.
6. **Timestamp forgery**: User A creates `/users/userA` with client-supplied past `createdAt`.
7. **Immutable field tampering**: User A updates `/users/userA` changing `uid` or `createdAt` or `email`.
8. **Array overflow / type poisoning**: User A updates `/users/userA` with `completedLessonIds` of length 65 or `[12345]`.
9. **Score tampering (mutation of attempt)**: User A updates `/users/userA/quizAttempts/a1` to raise `score` from 40 to 100.
10. **Invalid score bounds**: User A creates `quizAttempts/a2` with `score: 150` or `correctCount > totalCount`.
11. **Path ID poisoning**: User A creates `/contactMessages/bad..id$with/spaces` or a 200-char document ID.
12. **Cross-user contact read**: User B reads or lists `/contactMessages` belonging to User A.
