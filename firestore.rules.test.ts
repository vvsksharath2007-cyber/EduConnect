/**
 * Security Rule Verification Specification (Dirty Dozen Adversarial Suite)
 * Documents expected PERMISSION_DENIED outcomes against firestore.rules.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  reason: string;
}

export const DIRTY_DOZEN_CASES: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on Profile Create',
    path: '/users/userA',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isOwner(userId) requires request.auth.uid == userId and data.uid == userId.',
  },
  {
    id: 2,
    name: 'Shadow Field Injection on Profile',
    path: '/users/userA',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'hasOnly() rejects extra keys like isAdmin or role.',
  },
  {
    id: 3,
    name: 'Unverified Email Write',
    path: '/users/userA',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isVerifiedUser() requires request.auth.token.email_verified == true.',
  },
  {
    id: 4,
    name: 'PII Blanket Read on Users',
    path: '/users',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'allow list on /users is restricted to isAdmin() only.',
  },
  {
    id: 5,
    name: 'Mentor Request & SavedItem Identity Spoofing',
    path: '/savedItems/item1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'incoming().userId == request.auth.uid and incoming().studentId == request.auth.uid are enforced.',
  },
  {
    id: 6,
    name: 'Mentor Request Status Shortcutting',
    path: '/mentorRequests/req1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'incoming().status == "Pending" is strictly enforced on create.',
  },
  {
    id: 7,
    name: 'Terminal State Mutation on Mentor Request',
    path: '/mentorRequests/req1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: '!(existing().status in ["Completed", "Cancelled"]) locks terminal records.',
  },
  {
    id: 8,
    name: 'Unfiltered List Query on SavedItems & Mentor Requests',
    path: '/savedItems',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'allow list checks resource.data.userId == request.auth.uid (and studentId on mentorRequests).',
  },
  {
    id: 9,
    name: 'Resource Poisoning via Invalid ID',
    path: '/users/userA/studyTasks/bad$id',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidId() rejects invalid characters and IDs > 128 chars.',
  },
  {
    id: 10,
    name: 'Array Exhaustion on Favorite Subjects',
    path: '/users/userA',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidStringList(arr, 10) limits arrays to <= 10 elements.',
  },
  {
    id: 11,
    name: 'Timestamp Forgery on Study Task or SavedItem',
    path: '/users/userA/studyTasks/task1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'incoming().createdAt == request.time requires serverTimestamp().',
  },
  {
    id: 12,
    name: 'Catalog Tampering by Non-Admin',
    path: '/syllabus/btech-cse-sem1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'writes on /courses, /syllabus, /careers, /skills, /resources, and /mentors require isAdmin().',
  },
];
