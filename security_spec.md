# Security Spec — Trợ lý Tin học THPT

## 1. Data Invariants
- `users/{userId}` holds private teacher profile info (`email` PII). Only `userId == request.auth.uid` (with `email_verified == true` for writes) may read or write. Collection listing is denied.
- `users/{userId}/lessonPlans/{planId}` holds a teacher's private saved lesson plans. Only `userId == request.auth.uid` may get, list, create, update, or delete. `ownerId` must equal `request.auth.uid` and is immutable.
- `publicLessonPlans/{publicPlanId}` holds community-shared lesson plans with **zero PII** (no email, phone, address). Anyone may read/list only documents where `isVisible == true`. Only verified signed-in authors (`authorUid == request.auth.uid`) may create, update, or delete their own public plans.
- All document IDs (`userId`, `planId`, `publicPlanId`) match `^[a-zA-Z0-9_\-]+$` and are `<= 128` chars.
- All `createdAt` and `updatedAt` timestamps must strictly equal `request.time`. `createdAt` is immutable on update.
- `grade` must be an integer in `{10, 11, 12}` and `durationPeriods` must be an integer in `1..12`.
- All strings have explicit `.size()` upper bounds; no shadow keys allowed on `create` or `update`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated private read**: Anonymous client calls `getDoc(users/alice/lessonPlans/p1)`.
2. **Cross-user private read**: `bob` calls `getDocs(users/alice/lessonPlans)`.
3. **PII scrape**: `bob` calls `getDoc(users/alice)` or `getDocs(users)`.
4. **Identity spoofing (private create)**: `bob` creates `users/bob/lessonPlans/p1` with `ownerId: "alice"`.
5. **Identity spoofing (public create)**: `bob` creates `publicLessonPlans/pub1` with `authorUid: "alice"`.
6. **Unverified email write**: User with `email_verified: false` creates `publicLessonPlans/pub1`.
7. **Shadow field injection**: `alice` creates `publicLessonPlans/pub1` with extra ghost field `isAdmin: true` or `email: "a@b.com"`.
8. **ID poisoning**: `alice` creates `publicLessonPlans/` with a 200-char ID or invalid chars (`"bad/id$!"`).
9. **Client timestamp forgery**: `alice` creates `users/alice/lessonPlans/p1` with `createdAt: "2020-01-01"`.
10. **Grade/period poisoning**: `alice` updates `publicLessonPlans/pub1` with `grade: 5` or `durationPeriods: 99`.
11. **Unauthorized public edit/delete**: `bob` tries to update or delete `alice`'s `publicLessonPlans/pub1`.
12. **Hidden doc scraping**: Anonymous client queries `publicLessonPlans` without filtering `isVisible == true` (attempting to read a hidden doc where `isVisible == false`).
