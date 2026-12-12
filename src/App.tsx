import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  Flame,
  GraduationCap,
  LayoutDashboard,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Target,
  Users,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider, testFirestoreConnection } from './lib/firebase';
import {
  addSourceNote,
  cancelMentorRequest,
  createStudyTask,
  deleteSourceNote,
  deleteStudyTask,
  ensureStudentProfile,
  fetchPublishedCareers,
  fetchPublishedCourses,
  fetchPublishedMentors,
  fetchPublishedResources,
  fetchPublishedSkills,
  fetchPublishedSyllabi,
  fetchQuizAttempts,
  fetchSavedCourses,
  fetchSavedItems,
  fetchSourceNotes,
  fetchStudentMentorRequests,
  fetchStudyTasks,
  recordQuizAttempt,
  submitMentorRequest,
  syncSampleCatalogToFirestoreAsAdmin,
  toggleSavedCourseInFirestore,
  toggleSavedItemInFirestore,
  toggleStudyTaskCompletion,
  updateStudentProfile,
} from './lib/firestoreService';
import { getLocalDateKey, getPreviousLocalDateKey } from './utils/dateUtils';
import { COURSES_DATA } from './data/coursesData';
import {
  ADDITIONAL_SKILLS_COURSES,
  CAREERS_DATA,
} from './data/careersAndSkillsData';
import {
  MENTORS_DATA,
  PRACTICE_QUIZZES_DATA,
  STUDY_NOTES_DATA,
} from './data/mentorsAndLearningData';
import {
  CareerField,
  CourseItem,
  MentorRequestItem,
  ModuleId,
  QualificationLevel,
  QuizAttempt,
  SavedCourseRecord,
  StudentProfile,
  StudyTask,
  VerifiedSourceNote,
} from './types/educonnect';
import { DashboardModule } from './components/DashboardModule';
import { CareerExplorationModule } from './components/CareerExplorationModule';
import { RecommenderModule } from './components/RecommenderModule';
import { DegreeSyllabusModule } from './components/DegreeSyllabusModule';
import { CareerGuidanceModule } from './components/CareerGuidanceModule';
import { AdditionalSkillsModule } from './components/AdditionalSkillsModule';
import { MentoringModule } from './components/MentoringModule';
import { LearningHubModule } from './components/LearningHubModule';
import { LearnDailyModule } from './components/LearnDailyModule';

const NAV_ITEMS: {
  id: ModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'explore', label: 'Explore Courses', icon: Compass },
  { id: 'recommend', label: 'Course Recommender', icon: Target },
  { id: 'syllabus', label: 'Degree & Syllabus', icon: BookOpen },
  { id: 'careers', label: 'Career & Jobs', icon: Briefcase },
  { id: 'skills', label: 'Additional Skills', icon: Layers },
  { id: 'mentoring', label: 'Student Mentoring', icon: Users },
  { id: 'learning-hub', label: 'Learning Hub', icon: GraduationCap },
  { id: 'learn-daily', label: 'Learn Daily', icon: Flame },
];

const LOCAL_STORAGE_KEY = 'educonnect_guest_state_v1';

interface GuestState {
  profile: StudentProfile;
  savedCourses: SavedCourseRecord[];
  studyTasks: StudyTask[];
  quizAttempts: QuizAttempt[];
  sourceNotes: VerifiedSourceNote[];
  mentorRequests: MentorRequestItem[];
}

function getDefaultGuestState(): GuestState {
  return {
    profile: {
      uid: 'guest',
      displayName: 'Student Explorer',
      email: '',
      qualification: '12th',
      stream: 'Science',
      favoriteSubjects: ['Mathematics', 'Computer Science'],
      interests: ['Problem Solving', 'Technology & Coding'],
      dailyStreak: 0,
    },
    savedCourses: [],
    studyTasks: [
      {
        taskId: 'sample_task_1',
        title: 'Review Calculus Derivatives Notes',
        subject: 'Mathematics',
        dueDate: '2026-12-12',
        completed: false,
      },
      {
        taskId: 'sample_task_2',
        title: 'Compare B.Tech CSE and Polytechnic Syllabus',
        subject: 'Career Planning',
        dueDate: '2026-12-14',
        completed: true,
      },
    ],
    quizAttempts: [],
    sourceNotes: [],
    mentorRequests: [],
  };
}

function loadGuestState(): GuestState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return getDefaultGuestState();
    const parsed = JSON.parse(raw) as Partial<GuestState>;
    const defaults = getDefaultGuestState();
    return {
      profile: parsed.profile || defaults.profile,
      savedCourses: Array.isArray(parsed.savedCourses) ? parsed.savedCourses : [],
      studyTasks: Array.isArray(parsed.studyTasks) ? parsed.studyTasks : defaults.studyTasks,
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      sourceNotes: Array.isArray(parsed.sourceNotes) ? parsed.sourceNotes : [],
      mentorRequests: Array.isArray(parsed.mentorRequests) ? parsed.mentorRequests : [],
    };
  } catch {
    return getDefaultGuestState();
  }
}

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES_DATA[0].id);
  const [selectedSkillCareerId, setSelectedSkillCareerId] = useState<string>(
    CAREERS_DATA[0]?.id || 'all'
  );
  const [careerFieldFilter, setCareerFieldFilter] = useState<'all' | CareerField>('all');

  // Firebase Auth & Firestore state
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [loadingUserData, setLoadingUserData] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);

  // Guest fallback + live hydrated state
  const [guestState, setGuestState] = useState<GuestState>(() => loadGuestState());
  const [coursesCatalog, setCoursesCatalog] = useState<CourseItem[]>(COURSES_DATA);
  const [careersCatalog, setCareersCatalog] = useState(CAREERS_DATA);
  const [skillsCatalog, setSkillsCatalog] = useState(ADDITIONAL_SKILLS_COURSES);
  const [notesCatalog, setNotesCatalog] = useState(STUDY_NOTES_DATA);
  const [mentorsCatalog, setMentorsCatalog] = useState(MENTORS_DATA);
  const [syncingCatalog, setSyncingCatalog] = useState(false);
  const [catalogSyncMsg, setCatalogSyncMsg] = useState<string | null>(null);
  const [savingCourseIds, setSavingCourseIds] = useState<Set<string>>(() => new Set());

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [savedCourses, setSavedCourses] = useState<SavedCourseRecord[]>([]);
  const [studyTasks, setStudyTasks] = useState<StudyTask[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([]);
  const [sourceNotes, setSourceNotes] = useState<VerifiedSourceNote[]>([]);
  const [mentorRequests, setMentorRequests] = useState<MentorRequestItem[]>([]);

  // Persist guest state cleanly in localStorage when not signed in
  useEffect(() => {
    if (!firebaseUser) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(guestState));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [guestState, firebaseUser]);

  // Startup Firestore connectivity check & Auth state subscription
  useEffect(() => {
    void testFirestoreConnection();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Mirror guest state into live workspace state when not signed in
  useEffect(() => {
    if (!authReady || firebaseUser) return;
    setWorkspaceError(null);
    setProfile(guestState.profile);
    setSavedCourses(guestState.savedCourses);
    setStudyTasks(guestState.studyTasks);
    setQuizAttempts(guestState.quizAttempts);
    setSourceNotes(guestState.sourceNotes);
    setMentorRequests(guestState.mentorRequests);
  }, [authReady, firebaseUser, guestState]);

  // Hydrate published public catalog collections (courses, syllabus, careers, skills, resources, mentors)
  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;

    async function hydratePublicCatalogs() {
      try {
        const [
          pubCourses,
          pubSyllabi,
          pubCareers,
          pubSkills,
          pubResources,
          pubMentors,
        ] = await Promise.all([
          fetchPublishedCourses(),
          fetchPublishedSyllabi(),
          fetchPublishedCareers(),
          fetchPublishedSkills(),
          fetchPublishedResources(),
          fetchPublishedMentors(),
        ]);

        if (cancelled) return;

        if (pubCourses.length > 0 || pubSyllabi.length > 0) {
          const courseMap = new Map(pubCourses.map((c) => [c.courseId, c]));
          setCoursesCatalog(
            COURSES_DATA.map((base) => {
              const remote = courseMap.get(base.id);
              const remoteSyllabi = pubSyllabi.filter((s) => s.courseId === base.id);
              return {
                ...base,
                title: remote?.title || base.title,
                summary: remote?.summary || base.summary,
                universityName: remote?.universityName || base.universityName,
                academicYear: remote?.academicYear || base.academicYear,
                sampleEligibility: remote?.sampleEligibility || base.sampleEligibility,
                sampleAdmissionInfo: remote?.sampleAdmissionInfo || base.sampleAdmissionInfo,
                isSampleData: remote?.isSampleData ?? base.isSampleData,
                semesters:
                  remoteSyllabi.length > 0
                    ? base.semesters.map((sem) => {
                        const match = remoteSyllabi.find(
                          (rs) => rs.semesterNumber === sem.semester
                        );
                        return match
                          ? { ...sem, title: match.semesterTitle || sem.title }
                          : sem;
                      })
                    : base.semesters,
              };
            })
          );
        }

        if (pubCareers.length > 0) {
          const careerMap = new Map(pubCareers.map((c) => [c.id, c]));
          setCareersCatalog(
            CAREERS_DATA.map((base) => {
              const remote = careerMap.get(base.id);
              return remote
                ? {
                    ...base,
                    title: remote.title || base.title,
                    description: remote.description || base.description,
                    requiredQualifications:
                      remote.requiredQualifications || base.requiredQualifications,
                  }
                : base;
            })
          );
        }

        if (pubSkills.length > 0) {
          const baseIds = new Set(ADDITIONAL_SKILLS_COURSES.map((s) => s.id));
          const extraRemote = pubSkills.filter((s) => !baseIds.has(s.id));
          const remoteMap = new Map(pubSkills.map((s) => [s.id, s]));
          setSkillsCatalog([
            ...ADDITIONAL_SKILLS_COURSES.map((base) => remoteMap.get(base.id) || base),
            ...extraRemote,
          ]);
        }

        if (pubResources.length > 0) {
          const resMap = new Map(pubResources.map((r) => [r.resourceId, r]));
          setNotesCatalog(
            STUDY_NOTES_DATA.map((base) => {
              const remote = resMap.get(base.id);
              return remote && remote.resourceType === 'note'
                ? { ...base, title: remote.title || base.title, summary: remote.summary || base.summary }
                : base;
            })
          );
        }

        if (pubMentors.length > 0) {
          const mentorMap = new Map(pubMentors.map((m) => [m.id, m]));
          setMentorsCatalog(
            MENTORS_DATA.map((base) => {
              const remote = mentorMap.get(base.id);
              return remote
                ? {
                    ...base,
                    name: remote.name || base.name,
                    role: remote.role || base.role,
                    availability: remote.availability || base.availability,
                  }
                : base;
            })
          );
        }
      } catch {
        // Keep bundled sample educational catalog silently when Firestore catalog is unreachable or empty
      }
    }

    void hydratePublicCatalogs();

    return () => {
      cancelled = true;
    };
  }, [authReady]);

  // Load Firestore data strictly when auth state or authenticated user changes
  useEffect(() => {
    if (!authReady || !firebaseUser) return;

    let cancelled = false;
    const activeUser = firebaseUser;
    const uid = activeUser.uid;

    async function hydrateUserWorkspace() {
      setLoadingUserData(true);
      setWorkspaceError(null);
      try {
        const userProfile = await ensureStudentProfile(activeUser);
        if (cancelled) return;
        setProfile(userProfile);

        const [savedItemsDocs, legacySavedCourses, tasks, attempts, notes, requests] =
          await Promise.all([
            fetchSavedItems(uid),
            fetchSavedCourses(uid),
            fetchStudyTasks(uid),
            fetchQuizAttempts(uid),
            fetchSourceNotes(uid),
            fetchStudentMentorRequests(uid),
          ]);

        if (cancelled) return;
        const mergedSavedMap = new Map<string, SavedCourseRecord>();
        legacySavedCourses.forEach((c) => mergedSavedMap.set(c.courseId, c));
        savedItemsDocs
          .filter((item) => item.itemType === 'course')
          .forEach((item) =>
            mergedSavedMap.set(item.refId, {
              courseId: item.refId,
              title: item.title,
              field: item.field,
              afterLevel: item.afterLevel,
            })
          );

        setSavedCourses(Array.from(mergedSavedMap.values()));
        setStudyTasks(tasks);
        setQuizAttempts(attempts);
        setSourceNotes(notes);
        setMentorRequests(requests);
      } catch (err) {
        if (!cancelled) {
          setWorkspaceError(
            err instanceof Error
              ? `Cloud sync warning: ${err.message}`
              : 'Unable to sync your workspace with Cloud Firestore right now.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingUserData(false);
        }
      }
    }

    void hydrateUserWorkspace();

    return () => {
      cancelled = true;
    };
  }, [authReady, firebaseUser]);

  const savedCourseIds = useMemo(
    () => new Set(savedCourses.map((c) => c.courseId)),
    [savedCourses]
  );

  const activeMentorRequestCount = useMemo(
    () =>
      mentorRequests.filter(
        (r) => r.status === 'Pending' || r.status === 'Scheduled'
      ).length,
    [mentorRequests]
  );

  const todayKey = getLocalDateKey();
  const dailyQuizCompletedToday = profile?.lastDailyQuizDate === todayKey;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in right now.';
      setAuthError(msg);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign out right now.'
      );
    }
  };

  const navigateTo = (module: ModuleId) => {
    setActiveModule(module);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewSyllabus = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigateTo('syllabus');
  };

  const handleViewCareers = (field: CareerField) => {
    const hasFieldCareers = careersCatalog.some((career) => career.field === field);
    setCareerFieldFilter(
      hasFieldCareers
        ? field
        : field === 'Diploma & Vocational'
          ? 'Engineering'
          : 'all'
    );
    navigateTo('careers');
  };

  const handleOpenCareerSkills = (careerId: string) => {
    setSelectedSkillCareerId(careerId);
    navigateTo('skills');
  };

  const handleToggleSaveCourse = async (course: CourseItem) => {
    if (savingCourseIds.has(course.id)) return;
    const currentlySaved = savedCourseIds.has(course.id);
    const record: SavedCourseRecord = {
      courseId: course.id,
      title: course.title,
      field: course.field,
      afterLevel: course.afterLevel.join(' / '),
    };

    if (firebaseUser) {
      setSavingCourseIds((prev) => new Set(prev).add(course.id));
      try {
        await toggleSavedItemInFirestore(
          firebaseUser.uid,
          {
            itemType: 'course',
            refId: course.id,
            title: course.title,
            field: course.field,
            afterLevel: course.afterLevel.join(' / '),
          },
          currentlySaved
        );
        if (currentlySaved) {
          await toggleSavedCourseInFirestore(firebaseUser.uid, record, true);
        }
        setSavedCourses((prev) =>
          currentlySaved
            ? prev.filter((item) => item.courseId !== course.id)
            : [record, ...prev]
        );
      } catch (err) {
        setWorkspaceError(
          err instanceof Error
            ? `Unable to update saved items: ${err.message}`
            : 'Unable to update saved items right now.'
        );
      } finally {
        setSavingCourseIds((prev) => {
          const next = new Set(prev);
          next.delete(course.id);
          return next;
        });
      }
    } else {
      setGuestState((prev) => ({
        ...prev,
        savedCourses: currentlySaved
          ? prev.savedCourses.filter((item) => item.courseId !== course.id)
          : [record, ...prev.savedCourses],
      }));
    }
  };

  const handleSavePreferences = async (prefs: {
    qualification: QualificationLevel;
    stream: string;
    favoriteSubjects: string[];
    interests: string[];
  }) => {
    if (firebaseUser && profile) {
      await updateStudentProfile(firebaseUser.uid, prefs);
      setProfile({ ...profile, ...prefs });
    } else {
      setGuestState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...prefs },
      }));
    }
  };

  const handleAddSourceNote = async (note: Omit<VerifiedSourceNote, 'noteId'>) => {
    if (firebaseUser) {
      const created = await addSourceNote(firebaseUser.uid, note);
      setSourceNotes((prev) => [created, ...prev]);
    } else {
      const created: VerifiedSourceNote = {
        ...note,
        noteId: `local_src_${Date.now()}`,
      };
      setGuestState((prev) => ({
        ...prev,
        sourceNotes: [created, ...prev.sourceNotes],
      }));
    }
  };

  const handleDeleteSourceNote = async (noteId: string) => {
    if (firebaseUser) {
      await deleteSourceNote(firebaseUser.uid, noteId);
      setSourceNotes((prev) => prev.filter((n) => n.noteId !== noteId));
    } else {
      setGuestState((prev) => ({
        ...prev,
        sourceNotes: prev.sourceNotes.filter((n) => n.noteId !== noteId),
      }));
    }
  };

  const handleSubmitMentorRequest = async (payload: {
    studentName: string;
    studentQualification: string;
    mentorId: string;
    mentorName: string;
    topic: string;
    message: string;
    preferredSlot: string;
  }) => {
    if (firebaseUser) {
      const created = await submitMentorRequest(firebaseUser.uid, payload);
      setMentorRequests((prev) => [created, ...prev]);
    } else {
      const created: MentorRequestItem = {
        ...payload,
        requestId: `local_req_${Date.now()}`,
        studentId: 'guest',
        status: 'Pending',
      };
      setGuestState((prev) => ({
        ...prev,
        mentorRequests: [created, ...prev.mentorRequests],
      }));
    }
  };

  const handleCancelMentorRequest = async (requestId: string) => {
    if (firebaseUser) {
      await cancelMentorRequest(requestId);
      setMentorRequests((prev) =>
        prev.map((r) =>
          r.requestId === requestId ? { ...r, status: 'Cancelled' } : r
        )
      );
    } else {
      setGuestState((prev) => ({
        ...prev,
        mentorRequests: prev.mentorRequests.map((r) =>
          r.requestId === requestId ? { ...r, status: 'Cancelled' } : r
        ),
      }));
    }
  };

  const handleAddStudyTask = async (task: Omit<StudyTask, 'taskId'>) => {
    if (firebaseUser) {
      const created = await createStudyTask(firebaseUser.uid, task);
      setStudyTasks((prev) => [created, ...prev]);
    } else {
      const created: StudyTask = {
        ...task,
        taskId: `local_task_${Date.now()}`,
      };
      setGuestState((prev) => ({
        ...prev,
        studyTasks: [created, ...prev.studyTasks],
      }));
    }
  };

  const handleToggleStudyTask = async (taskId: string, completed: boolean) => {
    if (firebaseUser) {
      await toggleStudyTaskCompletion(firebaseUser.uid, taskId, completed);
      setStudyTasks((prev) =>
        prev.map((t) => (t.taskId === taskId ? { ...t, completed } : t))
      );
    } else {
      setGuestState((prev) => ({
        ...prev,
        studyTasks: prev.studyTasks.map((t) =>
          t.taskId === taskId ? { ...t, completed } : t
        ),
      }));
    }
  };

  const handleDeleteStudyTask = async (taskId: string) => {
    if (firebaseUser) {
      await deleteStudyTask(firebaseUser.uid, taskId);
      setStudyTasks((prev) => prev.filter((t) => t.taskId !== taskId));
    } else {
      setGuestState((prev) => ({
        ...prev,
        studyTasks: prev.studyTasks.filter((t) => t.taskId !== taskId),
      }));
    }
  };

  const handleRecordPracticeQuiz = async (
    quizTitle: string,
    score: number,
    total: number
  ) => {
    const attemptPayload: Omit<QuizAttempt, 'attemptId'> = {
      quizType: 'practice',
      quizTitle,
      score,
      totalQuestions: total,
      dateKey: todayKey,
    };

    if (firebaseUser) {
      const created = await recordQuizAttempt(firebaseUser.uid, attemptPayload);
      setQuizAttempts((prev) => [created, ...prev]);
    } else {
      setGuestState((prev) => ({
        ...prev,
        quizAttempts: [
          { ...attemptPayload, attemptId: `local_quiz_${Date.now()}` },
          ...prev.quizAttempts,
        ],
      }));
    }
  };

  const handleCompleteDailyQuiz = async (
    score: number,
    total: number,
    dateKey: string
  ) => {
    const attemptPayload: Omit<QuizAttempt, 'attemptId'> = {
      quizType: 'daily',
      quizTitle: 'Daily Learning Challenge',
      score,
      totalQuestions: total,
      dateKey,
    };

    const currentStreak = profile?.dailyStreak || 0;
    const yesterdayKey = getPreviousLocalDateKey();
    const isNewDay = profile?.lastDailyQuizDate !== dateKey;
    const nextStreak = !isNewDay
      ? currentStreak
      : profile?.lastDailyQuizDate === yesterdayKey
        ? currentStreak + 1
        : 1;

    if (firebaseUser && profile) {
      const created = await recordQuizAttempt(firebaseUser.uid, attemptPayload);
      setQuizAttempts((prev) => [created, ...prev]);
      if (isNewDay) {
        await updateStudentProfile(firebaseUser.uid, {
          dailyStreak: nextStreak,
          lastDailyQuizDate: dateKey,
        });
        setProfile({
          ...profile,
          dailyStreak: nextStreak,
          lastDailyQuizDate: dateKey,
        });
      }
    } else {
      setGuestState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          dailyStreak: nextStreak,
          lastDailyQuizDate: dateKey,
        },
        quizAttempts: [
          { ...attemptPayload, attemptId: `local_daily_${Date.now()}` },
          ...prev.quizAttempts,
        ],
      }));
    }
  };

  const isAdminUser = firebaseUser?.email === 'vvsksharath2007@gmail.com';

  const handleAdminSyncCatalog = async () => {
    if (!isAdminUser || syncingCatalog) return;
    setSyncingCatalog(true);
    setWorkspaceError(null);
    setCatalogSyncMsg(null);
    try {
      const count = await syncSampleCatalogToFirestoreAsAdmin({
        courses: coursesCatalog,
        careers: careersCatalog,
        skills: skillsCatalog,
        notes: notesCatalog,
        mentors: mentorsCatalog,
      });
      setCatalogSyncMsg(`Published ${count} catalog records to Firestore.`);
    } catch (err) {
      setWorkspaceError(
        err instanceof Error
          ? `Catalog sync error: ${err.message}`
          : 'Unable to publish catalog documents right now.'
      );
    } finally {
      setSyncingCatalog(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 clean single-line zones */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle module navigation"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="text-xl font-bold tracking-tight text-blue-700 whitespace-nowrap shrink-0"
            >
              EduConnect
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className={`hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'dashboard' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigateTo('explore')}
              className={`hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'explore' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Explore
            </button>
            <button
              type="button"
              onClick={() => navigateTo('recommend')}
              className={`hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'recommend' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Recommend
            </button>
            <button
              type="button"
              onClick={() => navigateTo('mentoring')}
              className={`hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'mentoring' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Mentoring
            </button>
            <button
              type="button"
              onClick={() => navigateTo('learning-hub')}
              className={`hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'learning-hub' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Learning Hub
            </button>
          </nav>

          <div className="shrink-0">
            {firebaseUser ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                {profile?.displayName?.split(' ')[0] || 'Account'} · Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in
              </button>
            )}
          </div>
        </div>
      </header>

      {authError && (
        <div className="bg-red-50 border-b border-red-200 px-6 py-2.5 text-xs text-red-700 text-center">
          {authError}
        </div>
      )}

      {workspaceError && (
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 text-xs text-amber-900 flex items-center justify-center gap-3">
          <span>{workspaceError}</span>
          <button
            type="button"
            onClick={() => setWorkspaceError(null)}
            className="font-semibold underline hover:text-amber-950"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Workspace: Sidebar + Content Viewport */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1 flex flex-col lg:flex-row gap-8">
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 bg-white border border-slate-200 rounded-xl p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors text-left ${
                    active
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {loadingUserData ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                Loading your student workspace...
              </p>
            </div>
          ) : (
            <>
              {activeModule === 'dashboard' && (
                <DashboardModule
                  profile={profile}
                  isSignedIn={Boolean(firebaseUser)}
                  courses={coursesCatalog}
                  savedCourses={savedCourses}
                  studyTasks={studyTasks}
                  mentorRequestCount={activeMentorRequestCount}
                  dailyQuizCompletedToday={dailyQuizCompletedToday}
                  onNavigate={navigateTo}
                  onSelectCourseForSyllabus={handleViewSyllabus}
                  onSignIn={handleSignIn}
                />
              )}

              {activeModule === 'explore' && (
                <CareerExplorationModule
                  courses={coursesCatalog}
                  savedCourseIds={savedCourseIds}
                  onToggleSaveCourse={handleToggleSaveCourse}
                  onViewSyllabus={handleViewSyllabus}
                  onViewCareers={handleViewCareers}
                />
              )}

              {activeModule === 'recommend' && (
                <RecommenderModule
                  courses={coursesCatalog}
                  profile={profile}
                  isSignedIn={Boolean(firebaseUser)}
                  savedCourseIds={savedCourseIds}
                  onSavePreferences={handleSavePreferences}
                  onToggleSaveCourse={handleToggleSaveCourse}
                  onViewSyllabus={handleViewSyllabus}
                />
              )}

              {activeModule === 'syllabus' && (
                <DegreeSyllabusModule
                  courses={coursesCatalog}
                  careers={careersCatalog}
                  selectedCourseId={selectedCourseId}
                  onSelectCourse={setSelectedCourseId}
                  savedCourseIds={savedCourseIds}
                  onToggleSaveCourse={handleToggleSaveCourse}
                  sourceNotes={sourceNotes}
                  onAddSourceNote={handleAddSourceNote}
                  onDeleteSourceNote={handleDeleteSourceNote}
                  onOpenCareerSkills={handleOpenCareerSkills}
                />
              )}

              {activeModule === 'careers' && (
                <CareerGuidanceModule
                  careers={careersCatalog}
                  courses={coursesCatalog}
                  initialFieldFilter={careerFieldFilter}
                  onViewSyllabus={handleViewSyllabus}
                  onExploreSkills={handleOpenCareerSkills}
                />
              )}

              {activeModule === 'skills' && (
                <AdditionalSkillsModule
                  careers={careersCatalog}
                  skillCourses={skillsCatalog}
                  selectedCareerId={selectedSkillCareerId}
                  onSelectCareer={setSelectedSkillCareerId}
                />
              )}

              {activeModule === 'mentoring' && (
                <MentoringModule
                  mentors={mentorsCatalog}
                  requests={mentorRequests}
                  profile={profile}
                  isSignedIn={Boolean(firebaseUser)}
                  onSubmitRequest={handleSubmitMentorRequest}
                  onCancelRequest={handleCancelMentorRequest}
                  onSignIn={handleSignIn}
                />
              )}

              {activeModule === 'learning-hub' && (
                <LearningHubModule
                  notes={notesCatalog}
                  quizzes={PRACTICE_QUIZZES_DATA}
                  tasks={studyTasks}
                  onAddTask={handleAddStudyTask}
                  onToggleTask={handleToggleStudyTask}
                  onDeleteTask={handleDeleteStudyTask}
                  onRecordPracticeQuiz={handleRecordPracticeQuiz}
                />
              )}

              {activeModule === 'learn-daily' && (
                <LearnDailyModule
                  dailyStreak={profile?.dailyStreak || 0}
                  lastDailyQuizDate={profile?.lastDailyQuizDate}
                  recentAttempts={quizAttempts}
                  onCompleteDailyQuiz={handleCompleteDailyQuiz}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            EduConnect · Student Learning, Career Exploration &amp; Mentoring Platform
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p>
              Sample educational curriculum data shown for guidance — always verify official board and university portals.
            </p>
            {isAdminUser && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={syncingCatalog}
                  onClick={handleAdminSyncCatalog}
                  className="font-semibold text-blue-700 hover:underline disabled:opacity-50 whitespace-nowrap"
                >
                  {syncingCatalog ? 'Publishing Catalog...' : 'Publish Sample Catalog to Firestore'}
                </button>
                {catalogSyncMsg && (
                  <span className="text-emerald-700 font-medium">
                    {catalogSyncMsg}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
