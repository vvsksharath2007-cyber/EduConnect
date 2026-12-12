# EduConnect Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. A student profile (`users/{userId}`) can only be read, created, or updated by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) or an admin.
2. Student subcollections (`savedCourses`, `studyTasks`, `quizAttempts`, `sourceNotes`) require the parent user document to exist (`exists(/databases/$(database)/documents/users/$(userId))`), enforce verified owner identity, and enforce strict field allowlists and size bounds.
3. Top-level `savedItems/{itemId}` records require `userId == request.auth.uid`, an existing `/users/$(request.auth.uid)` profile on create, and restrict read/list/update/delete strictly to the owning student or admin.
4. A `mentorRequests/{requestId}` document must always have `studentId == request.auth.uid` on create, `status == 'Pending'` on create, and immutable `studentId` and `createdAt`.
5. Once a `mentorRequests/{requestId}` reaches a terminal status (`Completed` or `Cancelled`), students cannot modify it further.
6. Public catalog collections (`courses`, `syllabus`, `careers`, `skills`, `resources`, `mentors`) only expose documents where `resource.data.isPublished == true` and block all client writes except verified admins.
7. All string fields enforce explicit `.size()` ceilings, all IDs match `^[a-zA-Z0-9_\-]+$`, and all timestamps must equal `request.time`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Identity Spoofing on Profile Create**: Creating `/users/userA` while authenticated as `userB` or setting `uid: "userB"` inside `/users/userA`.
2. **Shadow Field Injection on Profile**: Creating `/users/userA` with an unexpected `isAdmin: true` or `role: "admin"` field.
3. **Unverified Email Write**: Creating a profile, saved item, or mentor request when `request.auth.token.email_verified == false`.
4. **PII Blanket Read**: Listing `/users` or getting `/users/userB` while authenticated as `userA`.
5. **Mentor Request & SavedItem Identity Spoofing**: Creating `/mentorRequests/req1` with `studentId: "victim_uid"` or `/savedItems/item1` with `userId: "victim_uid"`.
6. **Mentor Request Status Shortcutting**: Creating `/mentorRequests/req1` directly with `status: "Completed"`.
7. **Terminal State Mutation**: Updating `/mentorRequests/req1` as a student after `status` is already `"Completed"` or `"Cancelled"`.
8. **Query Trust Bypass on Scoped Collections**: Running `collection('mentorRequests')` or `collection('savedItems')` list queries without filtering by `auth.uid` as a non-admin.
9. **Resource Poisoning via Oversized ID**: Creating `/users/userA/studyTasks/<200-char-id>` or `/savedItems/bad$id`.
10. **Array Exhaustion**: Setting `favoriteSubjects` in `/users/userA` to 25 items (`> 10` limit) or passing a non-string element.
11. **Timestamp Forgery**: Creating a `studyTask` or `savedItem` with `createdAt`/`savedAt` set to a client-chosen past date instead of `serverTimestamp()` (`request.time`).
12. **Public Catalog Tampering**: Attempting to write or delete `/courses/btech-cse`, `/syllabus/btech-cse-sem1`, `/careers/software-engineer`, `/skills/skill-cs50-python`, `/resources/note-1`, or `/mentors/mentor-1` as a regular student.
