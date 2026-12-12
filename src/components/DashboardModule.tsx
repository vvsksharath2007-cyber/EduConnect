import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bookmark,
  Briefcase,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import {
  CourseItem,
  ModuleId,
  QualificationLevel,
  SavedCourseRecord,
  StudentProfile,
  StudyTask,
} from '../types/educonnect';

interface DashboardModuleProps {
  profile: StudentProfile | null;
  isSignedIn: boolean;
  courses: CourseItem[];
  savedCourses: SavedCourseRecord[];
  studyTasks: StudyTask[];
  mentorRequestCount: number;
  dailyQuizCompletedToday: boolean;
  onNavigate: (module: ModuleId) => void;
  onSelectCourseForSyllabus: (courseId: string) => void;
  onSignIn: () => void;
}

const QUALIFICATION_LABELS: Record<QualificationLevel, string> = {
  '10th': '10th Standard Completed',
  '12th': '12th Standard Completed',
  diploma: 'Diploma Student',
  college: 'College Student',
};

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  profile,
  isSignedIn,
  courses,
  savedCourses,
  studyTasks,
  mentorRequestCount,
  dailyQuizCompletedToday,
  onNavigate,
  onSelectCourseForSyllabus,
  onSignIn,
}) => {
  const [imgError, setImgError] = useState(false);

  const pendingTasksCount = studyTasks.filter((t) => !t.completed).length;

  const moduleCards: {
    id: ModuleId;
    title: string;
    subtitle: string;
    detail: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'explore',
      title: 'Career Exploration',
      subtitle: '10th, 12th, Diploma & College pathways',
      detail: `${courses.length} sample programs`,
      icon: Compass,
    },
    {
      id: 'recommend',
      title: 'Course Recommender',
      subtitle: 'Rule-based subject & interest matching',
      detail: 'Separate eligibility check',
      icon: Target,
    },
    {
      id: 'syllabus',
      title: 'Degree & Syllabus',
      subtitle: 'Semesters, durations & subject guides',
      detail: 'Add verified sources',
      icon: BookOpen,
    },
    {
      id: 'careers',
      title: 'Career & Job Guidance',
      subtitle: 'Roles, skills & higher study paths',
      detail: 'Industry role briefs',
      icon: Briefcase,
    },
    {
      id: 'skills',
      title: 'Additional Skills',
      subtitle: 'Curated free & paid online courses',
      detail: 'NPTEL, SWAYAM & more',
      icon: Layers,
    },
    {
      id: 'mentoring',
      title: 'Student Mentoring',
      subtitle: 'Connect with academic advisors',
      detail: `${mentorRequestCount} active requests`,
      icon: Users,
    },
    {
      id: 'learning-hub',
      title: 'Learning Hub',
      subtitle: 'Notes, practice quizzes & study planner',
      detail: `${pendingTasksCount} pending tasks`,
      icon: GraduationCap,
    },
    {
      id: 'learn-daily',
      title: 'Learn Daily',
      subtitle: '5-question daily aptitude & concept quiz',
      detail: dailyQuizCompletedToday ? 'Completed today' : 'Ready to play',
      icon: Flame,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Split Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-blue-700 tracking-wide">
                {profile
                  ? `${QUALIFICATION_LABELS[profile.qualification] || profile.qualification} · ${profile.stream || 'Exploring'}`
                  : 'For 10th, 12th, Diploma & College Students'}
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                {profile
                  ? `Welcome back, ${(profile.displayName || 'Student').split(' ')[0]}. Plan your next academic step.`
                  : 'Explore degrees, syllabi, skills, and mentoring in one clear space.'}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                EduConnect helps you compare streams after 10th and 12th, match courses using transparent subject rules, inspect semester syllabi, and build daily study habits. Sample educational data is clearly marked so you can verify official board and university links.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('recommend')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Find Matching Courses
              </button>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
              >
                Browse All Pathways
                <ArrowRight className="w-4 h-4" />
              </button>
              {!isSignedIn && (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  Sign in with Google to save progress
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-blue-50 min-h-[220px] lg:min-h-full relative">
            {!imgError ? (
              <img
                src="/src/assets/images/educonnect_hero_campus_1796746466921.jpg"
                alt="Students collaborating on study blueprints and career paths"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-50 to-slate-100">
                <GraduationCap className="w-12 h-12 text-blue-600 mb-3" />
                <p className="text-sm font-semibold text-slate-800">
                  Structured Academic Pathways
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  10th · 12th · Diploma · College
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 4-column summary strip below hero */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-slate-200 divide-y lg:divide-y-0 divide-x divide-slate-200 bg-slate-50/70">
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500">Sample Pathways</p>
            <p className="mt-1 text-xl font-bold text-slate-900 font-mono-tabular">
              {courses.length}
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500">Saved Courses</p>
            <p className="mt-1 text-xl font-bold text-blue-700 font-mono-tabular">
              {savedCourses.length}
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500">Pending Study Tasks</p>
            <p className="mt-1 text-xl font-bold text-slate-900 font-mono-tabular">
              {pendingTasksCount}
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500">Daily Quiz Streak</p>
            <p className="mt-1 text-xl font-bold text-blue-700 font-mono-tabular">
              {profile?.dailyStreak ?? 0} days
            </p>
          </div>
        </div>
      </section>

      {/* 8 Modules Grid */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Learning & Exploration Modules</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Choose a module below to explore courses, check syllabi, request mentoring, or practice daily.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {moduleCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-300 hover:bg-blue-50/30 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0 mt-1" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-snug">
                    {card.subtitle}
                  </p>
                  <p className="mt-3 text-xs font-medium text-blue-700 font-mono-tabular">
                    {card.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Saved Courses & Daily Action Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2.5">
              <Bookmark className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Your Saved Courses</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors whitespace-nowrap"
            >
              Explore more
            </button>
          </div>

          {savedCourses.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-slate-200 rounded-lg bg-slate-50/50 px-4">
              <p className="text-sm font-medium text-slate-700">
                No courses saved yet
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Bookmark courses in Career Exploration or the Course Recommender to compare them here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Explore Courses
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {savedCourses.map((item) => (
                <div
                  key={item.courseId}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.field} · After {item.afterLevel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCourseForSyllabus(item.courseId)}
                    className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Syllabus
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <Award className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Today&apos;s Daily Challenge</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Practice 5 quick questions across Reasoning, Science, Career Pathways, and Digital Literacy to build a steady study habit.
            </p>
          </div>

          <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Status today</span>
              <span className="font-semibold text-blue-700">
                {dailyQuizCompletedToday ? 'Completed' : 'Pending · 5 Questions'}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
              <span>Current streak</span>
              <span className="font-semibold text-slate-900 font-mono-tabular">
                {profile?.dailyStreak ?? 0} days
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('learn-daily')}
            className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {dailyQuizCompletedToday ? 'Review Today’s Quiz' : 'Start Daily Quiz'}
          </button>
        </div>
      </section>
    </div>
  );
};
