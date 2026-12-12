export type QualificationLevel = '10th' | '12th' | 'diploma' | 'college';

export type CourseCategory =
  | 'after-10th'
  | 'after-12th'
  | 'diploma'
  | 'undergraduate'
  | 'postgraduate';

export type AcademicStream =
  | 'Science'
  | 'Commerce'
  | 'Arts'
  | 'Vocational'
  | 'All Streams';

export type CareerField =
  | 'Science'
  | 'Commerce'
  | 'Arts'
  | 'Medical'
  | 'Engineering'
  | 'Law'
  | 'Business'
  | 'Design'
  | 'Agriculture'
  | 'Diploma & Vocational';

export type ModuleId =
  | 'dashboard'
  | 'explore'
  | 'recommend'
  | 'syllabus'
  | 'careers'
  | 'skills'
  | 'mentoring'
  | 'learning-hub'
  | 'learn-daily';

export interface SubjectDetail {
  code: string;
  name: string;
  credits: number;
  explanation: string;
}

export interface SemesterPlan {
  semester: number;
  title: string;
  subjects: SubjectDetail[];
}

export interface OfficialSourceLink {
  title: string;
  url: string;
  authority: string;
}

export interface CourseItem {
  id: string;
  title: string;
  shortCode: string;
  primaryCategory: CourseCategory;
  categories: CourseCategory[];
  afterLevel: QualificationLevel[];
  stream: AcademicStream;
  field: CareerField;
  duration: string;
  universityName: string;
  academicYear: string;
  officialSourceLinks: OfficialSourceLink[];
  summary: string;
  sampleEligibility: string;
  sampleAdmissionInfo: string;
  relevantSubjects: string[];
  relevantInterests: string[];
  relevantActivities: string[];
  requiredSkills: string[];
  higherEducationOptions: string[];
  careerOutcomes: string[];
  semesters: SemesterPlan[];
  isSampleData: boolean;
  sampleNote: string;
}

export interface CareerItem {
  id: string;
  title: string;
  field: CareerField;
  relatedCourseIds: string[];
  description: string;
  requiredQualifications: string;
  technicalSkills: string[];
  professionalSkills: string[];
  higherEducationOptions: string[];
  workEnvironments: string[];
  isSampleData: boolean;
}

export interface SkillCourseItem {
  id: string;
  title: string;
  provider: string;
  field: CareerField;
  relatedCareerIds: string[];
  costType: 'Free' | 'Paid';
  priceNote: string;
  certificateInfo: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  skillsCovered: string[];
  url: string;
  enrolmentVerified: boolean;
  description: string;
}

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  institution: string;
  expertise: string[];
  supportedLevels: QualificationLevel[];
  bio: string;
  availability: string;
  languages: string[];
}

export interface StudyNote {
  id: string;
  title: string;
  subject: string;
  level: QualificationLevel;
  readTime: string;
  summary: string;
  keyPoints: string[];
  sampleExample: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticeQuiz {
  id: string;
  title: string;
  subject: string;
  level: QualificationLevel;
  questions: QuizQuestion[];
}

export interface StudentProfile {
  uid: string;
  displayName: string;
  email: string;
  qualification: QualificationLevel;
  stream: string;
  favoriteSubjects: string[];
  interests: string[];
  dailyStreak: number;
  lastDailyQuizDate?: string;
}

export interface SavedCourseRecord {
  courseId: string;
  title: string;
  field: string;
  afterLevel: string;
}

export type SavedItemType = 'course' | 'skill' | 'resource' | 'syllabus';

export interface SavedItemRecord {
  itemId: string;
  userId: string;
  itemType: SavedItemType;
  refId: string;
  title: string;
  field: string;
  afterLevel: string;
}

export interface StudyTask {
  taskId: string;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
}

export interface QuizAttempt {
  attemptId: string;
  quizType: 'daily' | 'practice';
  quizTitle: string;
  score: number;
  totalQuestions: number;
  dateKey: string;
}

export interface VerifiedSourceNote {
  noteId: string;
  courseId: string;
  sourceTitle: string;
  sourceUrl: string;
  noteText: string;
}

export interface MentorRequestItem {
  requestId: string;
  studentId: string;
  studentName: string;
  studentQualification: string;
  mentorId: string;
  mentorName: string;
  topic: string;
  message: string;
  preferredSlot: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Cancelled';
}
