import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  Info,
  RotateCcw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CourseItem, QualificationLevel, StudentProfile } from '../types/educonnect';
import {
  ACTIVITY_OPTIONS,
  generateCourseRecommendations,
  INTEREST_OPTIONS,
  SUBJECT_OPTIONS,
} from '../utils/recommendationEngine';

interface RecommenderModuleProps {
  courses: CourseItem[];
  profile: StudentProfile | null;
  isSignedIn: boolean;
  savedCourseIds: Set<string>;
  onSavePreferences: (prefs: {
    qualification: QualificationLevel;
    stream: string;
    favoriteSubjects: string[];
    interests: string[];
  }) => Promise<void>;
  onToggleSaveCourse: (course: CourseItem) => void;
  onViewSyllabus: (courseId: string) => void;
}

const QUALIFICATION_OPTIONS: { value: QualificationLevel; label: string }[] = [
  { value: '10th', label: 'Completed 10th Standard' },
  { value: '12th', label: 'Completed 12th Standard' },
  { value: 'diploma', label: 'Diploma Student / Graduate' },
  { value: 'college', label: 'College / Undergraduate Student' },
];

const STREAM_OPTIONS = [
  'Science (PCM)',
  'Science (PCB)',
  'Commerce',
  'Arts & Humanities',
  'Vocational / Technical',
  'General / Exploring',
];

function normalizeStream(raw?: string): string {
  if (!raw) return 'Science (PCM)';
  if (STREAM_OPTIONS.includes(raw)) return raw;
  const lower = raw.toLowerCase();
  if (lower.includes('pcb') || lower.includes('bio') || lower.includes('med')) return 'Science (PCB)';
  if (lower.includes('science') || lower.includes('pcm')) return 'Science (PCM)';
  if (lower.includes('commerce')) return 'Commerce';
  if (lower.includes('arts') || lower.includes('human')) return 'Arts & Humanities';
  if (lower.includes('voc') || lower.includes('tech')) return 'Vocational / Technical';
  return 'General / Exploring';
}

export const RecommenderModule: React.FC<RecommenderModuleProps> = ({
  courses,
  profile,
  isSignedIn,
  savedCourseIds,
  onSavePreferences,
  onToggleSaveCourse,
  onViewSyllabus,
}) => {
  const [qualification, setQualification] = useState<QualificationLevel>(
    profile?.qualification || '12th'
  );
  const [stream, setStream] = useState<string>(normalizeStream(profile?.stream));
  const [favoriteSubjects, setFavoriteSubjects] = useState<string[]>(
    profile?.favoriteSubjects?.length
      ? profile.favoriteSubjects
      : ['Mathematics', 'Computer Science']
  );
  const [interests, setInterests] = useState<string[]>(
    profile?.interests?.length
      ? profile.interests
      : ['Problem Solving', 'Technology & Coding']
  );
  const [preferredActivities, setPreferredActivities] = useState<string[]>(() => {
    try {
      const saved = sessionStorage.getItem('educonnect_rec_activities');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [
      'Building software or digital tools',
      'Solving math and logic puzzles',
    ];
  });
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const syncedUidRef = useRef<string | null>(profile?.uid ?? null);
  const resultsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        'educonnect_rec_activities',
        JSON.stringify(preferredActivities)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [preferredActivities]);

  useEffect(() => {
    if (!profile) return;
    if (syncedUidRef.current !== profile.uid) {
      syncedUidRef.current = profile.uid;
      setQualification(profile.qualification || '12th');
      setStream(normalizeStream(profile.stream));
      if (profile.favoriteSubjects?.length) {
        setFavoriteSubjects(profile.favoriteSubjects);
      }
      if (profile.interests?.length) {
        setInterests(profile.interests);
      }
    }
  }, [profile]);

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else if (list.length < 10) {
      setList([...list, item]);
    }
  };

  const recommendations = useMemo(() => {
    const all = generateCourseRecommendations(courses, {
      qualification,
      stream,
      favoriteSubjects,
      interests,
      preferredActivities,
    });
    return onlyEligible ? all.filter((r) => r.eligibility.isCurrentlyEligible) : all;
  }, [courses, qualification, stream, favoriteSubjects, interests, preferredActivities, onlyEligible]);

  const handleSaveToProfile = async () => {
    setSavingPrefs(true);
    setSaveFeedback(null);
    try {
      await onSavePreferences({
        qualification,
        stream,
        favoriteSubjects,
        interests,
      });
      setSaveFeedback(
        isSignedIn
          ? 'Questionnaire preferences saved to your student profile in Cloud Firestore.'
          : 'Preferences saved locally for this session. Sign in with Google to sync across devices.'
      );
    } catch (err) {
      setSaveFeedback(
        err instanceof Error ? err.message : 'Unable to save preferences right now.'
      );
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleResetQuestionnaire = () => {
    setFavoriteSubjects([]);
    setInterests([]);
    setPreferredActivities([]);
    setOnlyEligible(false);
    setSaveFeedback(null);
  };

  const handleJumpToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6">
      {/* 5-Part Student Questionnaire */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Student Course Questionnaire &amp; Recommender
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl">
              Complete the 5-step questionnaire below. Our rule-based engine calculates your Interest Match Score (0–100%) from your subjects, interests, and preferred activities, while checking academic eligibility separately.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetQuestionnaire}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Choices
            </button>
            <button
              type="button"
              onClick={handleSaveToProfile}
              disabled={savingPrefs}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              {savingPrefs ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </div>

        {saveFeedback && (
          <p className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-lg px-3.5 py-2.5">
            {saveFeedback}
          </p>
        )}

        {/* Step 1 & 2: Educational Qualification & Stream */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
          <div>
            <label
              htmlFor="rec-qualification"
              className="block text-sm font-bold text-slate-900 mb-1"
            >
              1. Educational Qualification
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Used for the separate eligibility check.
            </p>
            <select
              id="rec-qualification"
              value={qualification}
              onChange={(e) => setQualification(e.target.value as QualificationLevel)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {QUALIFICATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="rec-stream"
              className="block text-sm font-bold text-slate-900 mb-1"
            >
              2. Academic Stream
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Select your current or planned school/college stream.
            </p>
            <select
              id="rec-stream"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {STREAM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Step 3: Favourite Subjects */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                3. Favourite Subjects (Up to 40% weight)
              </h2>
              <p className="text-xs text-slate-500">
                Pick the school or college subjects you enjoy studying most.
              </p>
            </div>
            <span className="text-xs text-slate-500 font-mono-tabular shrink-0">
              {favoriteSubjects.length} / 10 selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {SUBJECT_OPTIONS.map((sub) => {
              const active = favoriteSubjects.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => toggleItem(favoriteSubjects, setFavoriteSubjects, sub)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Interests */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                4. Career &amp; Academic Interests (Up to 35% weight)
              </h2>
              <p className="text-xs text-slate-500">
                Choose topics and problem areas you want to explore.
              </p>
            </div>
            <span className="text-xs text-slate-500 font-mono-tabular shrink-0">
              {interests.length} / 10 selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {INTEREST_OPTIONS.map((interest) => {
              const active = interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleItem(interests, setInterests, interest)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 5: Preferred Activities */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                5. Preferred Activities (Up to 25% weight)
              </h2>
              <p className="text-xs text-slate-500">
                Select the hands-on activities and work styles you enjoy doing day to day.
              </p>
            </div>
            <span className="text-xs text-slate-500 font-mono-tabular shrink-0">
              {preferredActivities.length} / 10 selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {ACTIVITY_OPTIONS.map((activity) => {
              const active = preferredActivities.includes(activity);
              return (
                <button
                  key={activity}
                  type="button"
                  onClick={() =>
                    toggleItem(preferredActivities, setPreferredActivities, activity)
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {activity}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rule Transparency Footer & Jump Action */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              Rule-based formula: Favourite Subjects (max 40) + Interests (max 35) + Preferred Activities (max 25) = Interest Match Score (0–100%). Eligibility is checked separately.
            </span>
          </p>
          <button
            type="button"
            onClick={handleJumpToResults}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            View {recommendations.length} Recommendations
          </button>
        </div>
      </section>

      {/* Recommendations Results */}
      <section ref={resultsRef} className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recommended Courses &amp; Explanations
            </h2>
            <p className="text-xs text-slate-500">
              Ranked by Interest Match Score · Separate Eligibility Check shown on every card
            </p>
          </div>

          <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setOnlyEligible(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !onlyEligible
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Matches ({courses.length})
            </button>
            <button
              type="button"
              onClick={() => setOnlyEligible(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                onlyEligible
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Eligible Now Only
            </button>
          </div>
        </div>

        {recommendations.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No courses match your current eligibility filter
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Switch to &ldquo;All Matches&rdquo; to see next-stage pathways you can work toward.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {recommendations.map((rec) => {
              const isSaved = savedCourseIds.has(rec.course.id);
              const eligible = rec.eligibility.isCurrentlyEligible;

              return (
                <article
                  key={rec.course.id}
                  className="bg-white border border-slate-200 rounded-xl p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-blue-700">
                        {rec.course.field} · {rec.course.stream} · {rec.course.duration}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        {rec.course.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600">
                        {rec.course.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSaveCourse(rec.course)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                          isSaved
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewSyllabus(rec.course.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        View Syllabus
                      </button>
                    </div>
                  </div>

                  {/* Separate Interest Match Score vs Eligibility Check */}
                  <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Left: Rule-Based Interest Match Score */}
                    <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-blue-900 flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-blue-600" />
                          Interest Match Score ({rec.interestMatchLevel})
                        </span>
                        <span className="text-sm font-bold text-blue-700 font-mono-tabular">
                          {rec.interestScore}%
                        </span>
                      </div>

                      {/* Clean Visual Score Bar */}
                      <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all"
                          style={{ width: `${rec.interestScore}%` }}
                        />
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">
                        {rec.whyItMatches}
                      </p>

                      <p className="text-[11px] text-slate-500 font-mono-tabular">
                        Breakdown: Subjects +{rec.subjectPoints} · Interests +{rec.interestPoints} · Activities +{rec.activityPoints}
                      </p>
                    </div>

                    {/* Right: Independent Eligibility Check */}
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                          {eligible ? (
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <ShieldAlert className="w-4 h-4 text-amber-600" />
                          )}
                          Separate Eligibility Check
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            eligible ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {rec.eligibility.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {rec.eligibility.reason}
                      </p>

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>
                          Checked against {qualification} · {stream}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
