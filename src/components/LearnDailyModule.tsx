import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { getTodaysDailyQuestions } from '../data/mentorsAndLearningData';
import { QuizAttempt } from '../types/educonnect';
import { getLocalDateKey } from '../utils/dateUtils';

interface LearnDailyModuleProps {
  dailyStreak: number;
  lastDailyQuizDate?: string;
  recentAttempts: QuizAttempt[];
  onCompleteDailyQuiz: (score: number, total: number, dateKey: string) => Promise<void>;
}

export const LearnDailyModule: React.FC<LearnDailyModuleProps> = ({
  dailyStreak,
  lastDailyQuizDate,
  recentAttempts,
  onCompleteDailyQuiz,
}) => {
  const todayKey = getLocalDateKey();
  const questions = useMemo(() => getTodaysDailyQuestions(todayKey), [todayKey]);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const alreadyDoneToday = lastDailyQuizDate === todayKey;

  const score = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmit = async () => {
    setSaving(true);
    setSubmitError(null);
    setSubmitted(true);
    try {
      await onCompleteDailyQuiz(score, questions.length, todayKey);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Quiz graded locally, but could not save your streak to Cloud Firestore.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setSubmitError(null);
  };

  const dailyAttempts = recentAttempts.filter((a) => a.quizType === 'daily');

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-700 font-mono-tabular">
              Daily Challenge · {todayKey}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Learn Daily Quiz
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Answer 5 quick questions every day across Reasoning, Science, Career Pathways, and Digital Skills.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-blue-50 border border-blue-100 rounded-xl px-5 py-3 shrink-0">
            <Flame className="w-6 h-6 text-blue-600" />
            <div>
              <p className="text-xs text-slate-600">Current Streak</p>
              <p className="text-lg font-bold text-blue-900 font-mono-tabular">
                {dailyStreak} days
              </p>
            </div>
          </div>
        </div>

        {alreadyDoneToday && !submitted && (
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            You have already completed today&apos;s daily quiz! You can still practice below anytime.
          </div>
        )}
      </section>

      {/* Questions */}
      <section className="space-y-4">
        {questions.map((q, index) => {
          const chosen = answers[q.id];
          return (
            <div
              key={q.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
            >
              <p className="text-xs font-medium text-blue-700">
                Question {index + 1} of {questions.length} · {q.topic}
              </p>
              <h2 className="text-base font-bold text-slate-900">
                {q.question}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q.options.map((opt, optIdx) => {
                  const isChosen = chosen === optIdx;
                  const isCorrect = q.correctIndex === optIdx;

                  let style =
                    'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300';
                  if (submitted) {
                    if (isCorrect) {
                      style =
                        'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                    } else if (isChosen && !isCorrect) {
                      style = 'bg-red-50 border-red-400 text-red-900';
                    }
                  } else if (isChosen) {
                    style =
                      'bg-blue-50 border-blue-600 text-blue-900 font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`text-left px-4 py-3 text-sm border rounded-lg transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <span className="font-semibold text-slate-800">
                    Explanation:
                  </span>{' '}
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </section>

      {submitError && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-900">
          {submitError}
        </div>
      )}

      {/* Submit / Result Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {submitted ? (
          <>
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-blue-600" />
              <div>
                <p className="text-base font-bold text-slate-900 font-mono-tabular">
                  You scored {score} / {questions.length}
                </p>
                <p className="text-xs text-slate-600">
                  Review the explanations above to strengthen any tricky concepts.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Practice Again
            </button>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-600 font-mono-tabular">
              Answered {Object.keys(answers).length} of {questions.length}{' '}
              questions
            </p>
            <button
              type="button"
              disabled={
                saving || Object.keys(answers).length < questions.length
              }
              onClick={handleSubmit}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {saving ? 'Submitting...' : 'Submit Daily Quiz'}
            </button>
          </>
        )}
      </section>

      {/* Recent Attempts */}
      {dailyAttempts.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-bold text-slate-900 mb-3">
            Recent Daily Quiz Scores
          </h3>
          <div className="divide-y divide-slate-100">
            {dailyAttempts.slice(0, 5).map((attempt) => (
              <div
                key={attempt.attemptId}
                className="py-2.5 flex items-center justify-between text-xs"
              >
                <span className="text-slate-700 font-medium">
                  {attempt.quizTitle}
                </span>
                <span className="text-slate-500 font-mono-tabular">
                  {attempt.dateKey} · {attempt.score}/{attempt.totalQuestions}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
