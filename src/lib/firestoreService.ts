import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  CareerField,
  CareerItem,
  CourseCategory,
  CourseItem,
  MentorProfile,
  MentorRequestItem,
  QualificationLevel,
  QuizAttempt,
  SavedCourseRecord,
  SavedItemRecord,
  SavedItemType,
  SkillCourseItem,
  StudentProfile,
  StudyNote,
  StudyTask,
  VerifiedSourceNote,
} from '../types/educonnect';

function cleanId(raw: string): string {
  const sanitized = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return sanitized || `id_${Date.now()}`;
}

export async function ensureStudentProfile(user: User): Promise<StudentProfile> {
  const uid = cleanId(user.uid);
  const userRef = doc(db, 'users', uid);
  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid,
        displayName: String(data.displayName || user.displayName || 'Student'),
        email: String(data.email || user.email || ''),
        qualification: (data.qualification as QualificationLevel) || '12th',
        stream: String(data.stream || 'Science'),
        favoriteSubjects: Array.isArray(data.favoriteSubjects) ? data.favoriteSubjects : [],
        interests: Array.isArray(data.interests) ? data.interests : [],
        dailyStreak: typeof data.dailyStreak === 'number' ? data.dailyStreak : 0,
        lastDailyQuizDate: data.lastDailyQuizDate ? String(data.lastDailyQuizDate) : undefined,
      };
    }

    const defaultProfile: StudentProfile = {
      uid,
      displayName: (user.displayName || 'Student').slice(0, 100),
      email: (user.email || 'student@educonnect.local').slice(0, 200),
      qualification: '12th',
      stream: 'Science',
      favoriteSubjects: ['Mathematics', 'Computer Science'],
      interests: ['Problem Solving', 'Technology & Coding'],
      dailyStreak: 0,
    };

    await setDoc(userRef, {
      ...defaultProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return defaultProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
  }
}

export async function updateStudentProfile(
  uid: string,
  updates: Partial<Omit<StudentProfile, 'uid' | 'email'>>
): Promise<void> {
  const safeUid = cleanId(uid);
  const userRef = doc(db, 'users', safeUid);
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (typeof updates.displayName === 'string') {
    payload.displayName = updates.displayName.trim().slice(0, 100) || 'Student';
  }
  if (updates.qualification) {
    payload.qualification = updates.qualification;
  }
  if (typeof updates.stream === 'string') {
    payload.stream = updates.stream.trim().slice(0, 60);
  }
  if (Array.isArray(updates.favoriteSubjects)) {
    payload.favoriteSubjects = updates.favoriteSubjects.slice(0, 10).map((s) => s.slice(0, 60));
  }
  if (Array.isArray(updates.interests)) {
    payload.interests = updates.interests.slice(0, 10).map((s) => s.slice(0, 60));
  }
  if (typeof updates.dailyStreak === 'number') {
    payload.dailyStreak = Math.max(0, Math.min(3650, Math.floor(updates.dailyStreak)));
  }
  if (typeof updates.lastDailyQuizDate === 'string') {
    payload.lastDailyQuizDate = updates.lastDailyQuizDate.slice(0, 20);
  }

  try {
    await updateDoc(userRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${safeUid}`);
  }
}

// Legacy subcollection reader (kept for backward compatibility)
export async function fetchSavedCourses(uid: string): Promise<SavedCourseRecord[]> {
  const safeUid = cleanId(uid);
  const path = `users/${safeUid}/savedCourses`;
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        courseId: String(data.courseId || d.id),
        title: String(data.title || ''),
        field: String(data.field || ''),
        afterLevel: String(data.afterLevel || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleSavedCourseInFirestore(
  uid: string,
  course: SavedCourseRecord,
  currentlySaved: boolean
): Promise<void> {
  const safeUid = cleanId(uid);
  const safeCourseId = cleanId(course.courseId);
  const path = `users/${safeUid}/savedCourses/${safeCourseId}`;
  const ref = doc(db, path);

  try {
    if (currentlySaved) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        courseId: safeCourseId,
        title: course.title.slice(0, 160),
        field: course.field.slice(0, 80),
        afterLevel: course.afterLevel.slice(0, 40),
        savedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      currentlySaved ? OperationType.DELETE : OperationType.CREATE,
      path
    );
  }
}

// Primary top-level /savedItems collection operations
export async function fetchSavedItems(uid: string): Promise<SavedItemRecord[]> {
  const safeUid = cleanId(uid);
  const path = 'savedItems';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', safeUid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const itemType: SavedItemType =
        data.itemType === 'skill' ||
        data.itemType === 'resource' ||
        data.itemType === 'syllabus'
          ? data.itemType
          : 'course';
      return {
        itemId: String(data.itemId || d.id),
        userId: String(data.userId || safeUid),
        itemType,
        refId: String(data.refId || ''),
        title: String(data.title || ''),
        field: String(data.field || ''),
        afterLevel: String(data.afterLevel || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleSavedItemInFirestore(
  uid: string,
  item: Omit<SavedItemRecord, 'itemId' | 'userId'>,
  currentlySaved: boolean
): Promise<SavedItemRecord | null> {
  const safeUid = cleanId(uid);
  const safeRefId = cleanId(item.refId);
  const itemId = cleanId(`${safeUid}_${item.itemType}_${safeRefId}`);
  const path = `savedItems/${itemId}`;
  const ref = doc(db, path);

  try {
    if (currentlySaved) {
      await deleteDoc(ref);
      return null;
    }

    const record: SavedItemRecord = {
      itemId,
      userId: safeUid,
      itemType: item.itemType,
      refId: safeRefId,
      title: (item.title.trim() || 'Saved Item').slice(0, 160),
      field: (item.field.trim() || 'General').slice(0, 80),
      afterLevel: (item.afterLevel.trim() || 'All Levels').slice(0, 40),
    };

    await setDoc(ref, {
      ...record,
      savedAt: serverTimestamp(),
    });
    return record;
  } catch (error) {
    handleFirestoreError(
      error,
      currentlySaved ? OperationType.DELETE : OperationType.CREATE,
      path
    );
  }
}

export async function fetchStudyTasks(uid: string): Promise<StudyTask[]> {
  const safeUid = cleanId(uid);
  const path = `users/${safeUid}/studyTasks`;
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        taskId: String(data.taskId || d.id),
        title: String(data.title || ''),
        subject: String(data.subject || ''),
        dueDate: String(data.dueDate || ''),
        completed: Boolean(data.completed),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createStudyTask(
  uid: string,
  task: Omit<StudyTask, 'taskId'>
): Promise<StudyTask> {
  const safeUid = cleanId(uid);
  const taskId = cleanId(`task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${safeUid}/studyTasks/${taskId}`;

  const cleanTask: StudyTask = {
    taskId,
    title: (task.title.trim() || 'Study Task').slice(0, 160),
    subject: (task.subject.trim() || 'General').slice(0, 80),
    dueDate: (task.dueDate.trim() || '2026-12-15').slice(0, 30),
    completed: Boolean(task.completed),
  };

  try {
    await setDoc(doc(db, path), {
      ...cleanTask,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return cleanTask;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function toggleStudyTaskCompletion(
  uid: string,
  taskId: string,
  completed: boolean
): Promise<void> {
  const safeUid = cleanId(uid);
  const safeTaskId = cleanId(taskId);
  const path = `users/${safeUid}/studyTasks/${safeTaskId}`;
  try {
    await updateDoc(doc(db, path), {
      completed,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteStudyTask(uid: string, taskId: string): Promise<void> {
  const safeUid = cleanId(uid);
  const safeTaskId = cleanId(taskId);
  const path = `users/${safeUid}/studyTasks/${safeTaskId}`;
  try {
    await deleteDoc(doc(db, path));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchQuizAttempts(uid: string): Promise<QuizAttempt[]> {
  const safeUid = cleanId(uid);
  const path = `users/${safeUid}/quizAttempts`;
  try {
    const q = query(collection(db, path), orderBy('completedAt', 'desc'), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        attemptId: String(data.attemptId || d.id),
        quizType: data.quizType === 'daily' ? 'daily' : 'practice',
        quizTitle: String(data.quizTitle || ''),
        score: Number(data.score || 0),
        totalQuestions: Number(data.totalQuestions || 1),
        dateKey: String(data.dateKey || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function recordQuizAttempt(
  uid: string,
  attempt: Omit<QuizAttempt, 'attemptId'>
): Promise<QuizAttempt> {
  const safeUid = cleanId(uid);
  const attemptId = cleanId(`quiz_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${safeUid}/quizAttempts/${attemptId}`;
  const cleanAttempt: QuizAttempt = {
    attemptId,
    quizType: attempt.quizType,
    quizTitle: (attempt.quizTitle.trim() || 'Quiz').slice(0, 160),
    score: Math.max(0, Math.min(100, attempt.score)),
    totalQuestions: Math.max(1, Math.min(100, attempt.totalQuestions)),
    dateKey: attempt.dateKey.slice(0, 20),
  };

  try {
    await setDoc(doc(db, path), {
      ...cleanAttempt,
      completedAt: serverTimestamp(),
    });
    return cleanAttempt;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchSourceNotes(uid: string): Promise<VerifiedSourceNote[]> {
  const safeUid = cleanId(uid);
  const path = `users/${safeUid}/sourceNotes`;
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        noteId: String(data.noteId || d.id),
        courseId: String(data.courseId || ''),
        sourceTitle: String(data.sourceTitle || ''),
        sourceUrl: String(data.sourceUrl || ''),
        noteText: String(data.noteText || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addSourceNote(
  uid: string,
  note: Omit<VerifiedSourceNote, 'noteId'>
): Promise<VerifiedSourceNote> {
  const safeUid = cleanId(uid);
  const noteId = cleanId(`src_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${safeUid}/sourceNotes/${noteId}`;

  const cleanNote: VerifiedSourceNote = {
    noteId,
    courseId: cleanId(note.courseId),
    sourceTitle: note.sourceTitle.trim().slice(0, 160),
    sourceUrl: note.sourceUrl.trim().slice(0, 300),
    noteText: note.noteText.trim().slice(0, 500),
  };

  try {
    await setDoc(doc(db, path), {
      ...cleanNote,
      createdAt: serverTimestamp(),
    });
    return cleanNote;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteSourceNote(uid: string, noteId: string): Promise<void> {
  const safeUid = cleanId(uid);
  const safeNoteId = cleanId(noteId);
  const path = `users/${safeUid}/sourceNotes/${safeNoteId}`;
  try {
    await deleteDoc(doc(db, path));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchStudentMentorRequests(uid: string): Promise<MentorRequestItem[]> {
  const safeUid = cleanId(uid);
  const path = 'mentorRequests';
  try {
    const q = query(
      collection(db, path),
      where('studentId', '==', safeUid),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        requestId: String(data.requestId || d.id),
        studentId: String(data.studentId || safeUid),
        studentName: String(data.studentName || ''),
        studentQualification: String(data.studentQualification || ''),
        mentorId: String(data.mentorId || ''),
        mentorName: String(data.mentorName || ''),
        topic: String(data.topic || ''),
        message: String(data.message || ''),
        preferredSlot: String(data.preferredSlot || ''),
        status: (data.status as MentorRequestItem['status']) || 'Pending',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function submitMentorRequest(
  uid: string,
  payload: Omit<MentorRequestItem, 'requestId' | 'studentId' | 'status'>
): Promise<MentorRequestItem> {
  const safeUid = cleanId(uid);
  const requestId = cleanId(`mreq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `mentorRequests/${requestId}`;

  const cleanReq: MentorRequestItem = {
    requestId,
    studentId: safeUid,
    studentName: (payload.studentName.trim() || 'Student').slice(0, 100),
    studentQualification: (payload.studentQualification.trim() || '12th').slice(0, 60),
    mentorId: cleanId(payload.mentorId),
    mentorName: (payload.mentorName.trim() || 'Academic Mentor').slice(0, 100),
    topic: payload.topic.trim().slice(0, 160),
    message: payload.message.trim().slice(0, 1000),
    preferredSlot: (payload.preferredSlot.trim() || 'Mon · 5:00 PM').slice(0, 80),
    status: 'Pending',
  };

  try {
    await setDoc(doc(db, path), {
      ...cleanReq,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return cleanReq;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelMentorRequest(requestId: string): Promise<void> {
  const safeId = cleanId(requestId);
  const path = `mentorRequests/${safeId}`;
  try {
    await updateDoc(doc(db, path), {
      status: 'Cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// =========================================================================
// Public Educational Catalog Queries (courses, syllabus, careers, skills, resources, mentors)
// Strictly scoped with where('isPublished', '==', true) to satisfy security rules.
// =========================================================================

export interface PublicCourseSummaryDoc {
  courseId: string;
  title: string;
  shortCode: string;
  primaryCategory: CourseCategory;
  afterLevel: string;
  stream: string;
  field: CareerField;
  duration: string;
  universityName: string;
  academicYear: string;
  summary: string;
  sampleEligibility: string;
  sampleAdmissionInfo: string;
  isSampleData: boolean;
}

export interface PublicSyllabusDoc {
  syllabusId: string;
  courseId: string;
  semesterNumber: number;
  semesterTitle: string;
  universityName: string;
  academicYear: string;
  subjectNames: string[];
  officialSourceUrl: string;
  isSampleData: boolean;
}

export interface PublicResourceDoc {
  resourceId: string;
  resourceType: 'note' | 'quiz';
  title: string;
  subject: string;
  level: QualificationLevel;
  summary: string;
  isSampleData: boolean;
}

export async function fetchPublishedCourses(): Promise<PublicCourseSummaryDoc[]> {
  const path = 'courses';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        courseId: String(data.courseId || d.id),
        title: String(data.title || ''),
        shortCode: String(data.shortCode || ''),
        primaryCategory: (data.primaryCategory as CourseCategory) || 'undergraduate',
        afterLevel: String(data.afterLevel || '12th'),
        stream: String(data.stream || 'All Streams'),
        field: (data.field as CareerField) || 'Science',
        duration: String(data.duration || ''),
        universityName: String(data.universityName || ''),
        academicYear: String(data.academicYear || ''),
        summary: String(data.summary || ''),
        sampleEligibility: String(data.sampleEligibility || ''),
        sampleAdmissionInfo: String(data.sampleAdmissionInfo || ''),
        isSampleData: Boolean(data.isSampleData ?? true),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedSyllabi(): Promise<PublicSyllabusDoc[]> {
  const path = 'syllabus';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        syllabusId: String(data.syllabusId || d.id),
        courseId: String(data.courseId || ''),
        semesterNumber: Number(data.semesterNumber || 1),
        semesterTitle: String(data.semesterTitle || ''),
        universityName: String(data.universityName || ''),
        academicYear: String(data.academicYear || ''),
        subjectNames: Array.isArray(data.subjectNames) ? data.subjectNames.map(String) : [],
        officialSourceUrl: String(data.officialSourceUrl || ''),
        isSampleData: Boolean(data.isSampleData ?? true),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedCareers(): Promise<Partial<CareerItem>[]> {
  const path = 'careers';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: String(data.careerId || d.id),
        title: String(data.title || ''),
        field: (data.field as CareerField) || 'Science',
        description: String(data.description || ''),
        requiredQualifications: String(data.requiredQualifications || ''),
        technicalSkills: Array.isArray(data.technicalSkills) ? data.technicalSkills.map(String) : [],
        professionalSkills: Array.isArray(data.professionalSkills) ? data.professionalSkills.map(String) : [],
        higherEducationOptions: Array.isArray(data.higherEducationOptions) ? data.higherEducationOptions.map(String) : [],
        isSampleData: Boolean(data.isSampleData ?? true),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedSkills(): Promise<SkillCourseItem[]> {
  const path = 'skills';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: String(data.skillId || d.id),
        title: String(data.title || ''),
        provider: String(data.provider || ''),
        field: (data.field as CareerField) || 'Engineering',
        relatedCareerIds: Array.isArray(data.relatedCareerIds) ? data.relatedCareerIds.map(String) : [],
        costType: data.costType === 'Paid' ? 'Paid' : 'Free',
        priceNote: String(data.priceNote || ''),
        certificateInfo: String(data.certificateInfo || ''),
        duration: String(data.duration || ''),
        level:
          data.level === 'Intermediate' || data.level === 'Advanced'
            ? data.level
            : 'Beginner',
        skillsCovered: Array.isArray(data.skillsCovered) ? data.skillsCovered.map(String) : [],
        url: String(data.url || ''),
        enrolmentVerified: Boolean(data.enrolmentVerified ?? true),
        description: String(data.description || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedResources(): Promise<PublicResourceDoc[]> {
  const path = 'resources';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        resourceId: String(data.resourceId || d.id),
        resourceType: data.resourceType === 'quiz' ? 'quiz' : 'note',
        title: String(data.title || ''),
        subject: String(data.subject || ''),
        level: (data.level as QualificationLevel) || '12th',
        summary: String(data.summary || ''),
        isSampleData: Boolean(data.isSampleData ?? true),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedMentors(): Promise<Partial<MentorProfile>[]> {
  const path = 'mentors';
  try {
    const q = query(collection(db, path), where('isPublished', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: String(data.mentorId || d.id),
        name: String(data.name || ''),
        role: String(data.role || ''),
        institution: String(data.institution || ''),
        expertise: Array.isArray(data.expertise) ? data.expertise.map(String) : [],
        bio: String(data.bio || ''),
        availability: String(data.availability || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/**
 * Explicit admin-only utility to publish bundled sample catalog documents
 * into the 6 public Firestore collections (courses, syllabus, careers, skills, resources, mentors).
 */
export async function syncSampleCatalogToFirestoreAsAdmin(payload: {
  courses: CourseItem[];
  careers: CareerItem[];
  skills: SkillCourseItem[];
  notes: StudyNote[];
  mentors: MentorProfile[];
}): Promise<number> {
  const batch = writeBatch(db);
  let writeCount = 0;

  payload.courses.slice(0, 20).forEach((course) => {
    const courseId = cleanId(course.id);
    batch.set(doc(db, 'courses', courseId), {
      courseId,
      title: course.title.slice(0, 160),
      shortCode: course.shortCode.slice(0, 40),
      primaryCategory: course.primaryCategory,
      afterLevel: course.afterLevel.join(' / ').slice(0, 40),
      stream: course.stream.slice(0, 60),
      field: course.field.slice(0, 80),
      duration: course.duration.slice(0, 60),
      universityName: course.universityName.slice(0, 180),
      academicYear: course.academicYear.slice(0, 80),
      summary: course.summary.slice(0, 600),
      sampleEligibility: course.sampleEligibility.slice(0, 400),
      sampleAdmissionInfo: course.sampleAdmissionInfo.slice(0, 400),
      isPublished: true,
      isSampleData: course.isSampleData,
    });
    writeCount += 1;

    if (course.semesters[0]) {
      const sem = course.semesters[0];
      const syllabusId = cleanId(`${courseId}_sem${sem.semester}`);
      batch.set(doc(db, 'syllabus', syllabusId), {
        syllabusId,
        courseId,
        semesterNumber: sem.semester,
        semesterTitle: sem.title.slice(0, 160),
        universityName: course.universityName.slice(0, 180),
        academicYear: course.academicYear.slice(0, 80),
        subjectNames: sem.subjects.slice(0, 12).map((s) => s.name.slice(0, 100)),
        officialSourceUrl: (course.officialSourceLinks[0]?.url || 'https://www.ugc.gov.in/').slice(0, 300),
        isPublished: true,
        isSampleData: course.isSampleData,
      });
      writeCount += 1;
    }
  });

  payload.careers.slice(0, 10).forEach((career) => {
    const careerId = cleanId(career.id);
    batch.set(doc(db, 'careers', careerId), {
      careerId,
      title: career.title.slice(0, 160),
      field: career.field.slice(0, 80),
      description: career.description.slice(0, 600),
      requiredQualifications: career.requiredQualifications.slice(0, 400),
      technicalSkills: career.technicalSkills.slice(0, 15).map((s) => s.slice(0, 100)),
      professionalSkills: career.professionalSkills.slice(0, 15).map((s) => s.slice(0, 100)),
      higherEducationOptions: career.higherEducationOptions.slice(0, 10).map((s) => s.slice(0, 100)),
      isPublished: true,
      isSampleData: career.isSampleData,
    });
    writeCount += 1;
  });

  payload.skills.slice(0, 20).forEach((skill) => {
    const skillId = cleanId(skill.id);
    batch.set(doc(db, 'skills', skillId), {
      skillId,
      title: skill.title.slice(0, 160),
      provider: skill.provider.slice(0, 100),
      field: skill.field.slice(0, 80),
      relatedCareerIds: skill.relatedCareerIds.slice(0, 10).map((id) => cleanId(id)),
      costType: skill.costType,
      priceNote: skill.priceNote.slice(0, 200),
      certificateInfo: skill.certificateInfo.slice(0, 240),
      duration: skill.duration.slice(0, 60),
      level: skill.level,
      skillsCovered: skill.skillsCovered.slice(0, 12).map((s) => s.slice(0, 100)),
      url: skill.url.slice(0, 300),
      enrolmentVerified: skill.enrolmentVerified,
      description: skill.description.slice(0, 500),
      isPublished: true,
    });
    writeCount += 1;
  });

  payload.notes.slice(0, 10).forEach((note) => {
    const resourceId = cleanId(note.id);
    batch.set(doc(db, 'resources', resourceId), {
      resourceId,
      resourceType: 'note',
      title: note.title.slice(0, 160),
      subject: note.subject.slice(0, 80),
      level: note.level,
      summary: note.summary.slice(0, 600),
      isPublished: true,
      isSampleData: true,
    });
    writeCount += 1;
  });

  payload.mentors.slice(0, 10).forEach((mentor) => {
    const mentorId = cleanId(mentor.id);
    batch.set(doc(db, 'mentors', mentorId), {
      mentorId,
      name: mentor.name.slice(0, 100),
      role: mentor.role.slice(0, 120),
      institution: mentor.institution.slice(0, 140),
      expertise: mentor.expertise.slice(0, 10).map((e) => e.slice(0, 100)),
      bio: mentor.bio.slice(0, 600),
      availability: mentor.availability.slice(0, 100),
      isPublished: true,
    });
    writeCount += 1;
  });

  try {
    await batch.commit();
    return writeCount;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'courses/syllabus/careers/skills/resources/mentors');
  }
}
