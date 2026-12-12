import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardList,
  HelpCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  PracticeQuiz,
  StudyNote,
  StudyTask,
} from '../types/educonnect';
import { getLocalDateKey } from '../utils/dateUtils';

interface LearningHubModuleProps {
  notes: StudyNote[];
  quizzes: PracticeQuiz[];
  tasks: StudyTask[];
  onAddTask: (task: Omit<StudyTask, 'taskId'>) => Promise<void>;
  onToggleTask: (taskId: string, completed: boolean) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onRecordPracticeQuiz: (quizTitle: string, score: number, total: number) => Promise<void>;
}

type HubTab = 'notes' | 'quizzes' | 'planner';

export const LearningHubModule: React.FC<LearningHubModuleProps> = ({
  notes,
  quizzes,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onRecordPracticeQuiz,
}) => {
  const [activeTab, setActiveTab] = useState<HubTab>('notes');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('all');
  const [imgError, setImgError] = useState(false);

  // Practice quiz state
  const [activeQuizId, setActiveQuizId] = useState(quizzes[0]?.id || '');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  // Study planner form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSubject, setTaskSubject] = useState('Mathematics');
  const [taskDueDate, setTaskDueDate] = useState(() =>
    getLocalDateKey(new Date(Date.now() + 3 * 86400000))
  );
  const [addingTask, setAddingTask] = useState(false);
  const [taskError, setTaskError] = useState<string | null>(null);

  const subjects = ['all', ...Array.from(new Set(notes.map((n) => n.subject)))];
  const filteredNotes = notes.filter(
    (n) => selectedSubjectFilter === 'all' || n.subject === selectedSubjectFilter
  );

  const activeQuiz = quizzes.find((q) => q.id === activeQuizId) || quizzes[0];

  const handleSelectQuiz = (id: string) => {
    setActiveQuizId(id);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizError(null);
  };

  const handleSubmitQuiz = async () => {
    if (!activeQuiz || submittingQuiz) return;
    let correct = 0;
    activeQuiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct += 1;
      }
    });
    setSubmittingQuiz(true);
    setQuizError(null);
    setQuizSubmitted(true);
    try {
      await onRecordPracticeQuiz(
        activeQuiz.title,
        correct,
        activeQuiz.questions.length
      );
    } catch (err) {
      setQuizError(
        err instanceof Error
          ? err.message
          : 'Score graded locally, but could not sync to Cloud Firestore.'
      );
    } finally {
      setSubmittingQuiz(false);
    }
  };

  const handleAddTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      setTaskError('Please enter a study goal title before adding.');
      return;
    }
    setAddingTask(true);
    setTaskError(null);
    try {
      await onAddTask({
        title: taskTitle.trim(),
        subject: taskSubject.trim() || 'General',
        dueDate: taskDueDate,
        completed: false,
      });
      setTaskTitle('');
    } catch (err) {
      setTaskError(
        err instanceof Error ? err.message : 'Unable to save study task right now.'
      );
    } finally {
      setAddingTask(false);
    }
  };

  const handleToggleTaskSafe = async (taskId: string, completed: boolean) => {
    setTaskError(null);
    try {
      await onToggleTask(taskId, completed);
    } catch (err) {
      setTaskError(
        err instanceof Error ? err.message : 'Unable to update task status right now.'
      );
    }
  };

  const handleDeleteTaskSafe = async (taskId: string) => {
    setTaskError(null);
    try {
      await onDeleteTask(taskId);
    } catch (err) {
      setTaskError(
        err instanceof Error ? err.message : 'Unable to remove study task right now.'
      );
    }
  };

  const quizScore = activeQuiz
    ? activeQuiz.questions.reduce(
        (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Student Learning Hub
              </h1>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Access concise subject-wise study notes, test your concepts with practice quizzes, and organize weekly goals in your study planner.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg self-start">
              <button
                type="button"
                onClick={() => setActiveTab('notes')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'notes'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Study Notes
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quizzes')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'quizzes'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Practice Quizzes
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('planner')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'planner'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ClipboardList className="w-3.5 h-3.5" />
                Study Planner ({tasks.filter((t) => !t.completed).length})
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-blue-50 min-h-[180px]">
            {!imgError ? (
              <img
                src="/src/assets/images/educonnect_learning_hub_1796746467366.jpg"
                alt="Study desk with organized textbooks, tablet syllabus, and study planner"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6">
                <BookOpen className="w-10 h-10 text-blue-600" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Tab 1: Subject-Wise Notes */}
      {activeTab === 'notes' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              Subject-Wise Study Materials
            </h2>
            <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {subjects.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setSelectedSubjectFilter(subj)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    selectedSubjectFilter === subj
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {subj === 'all' ? 'All Subjects' : subj}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredNotes.map((note) => (
              <article
                key={note.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <p className="text-xs font-medium text-blue-700">
                  {note.subject} · {note.level} level · {note.readTime}
                </p>
                <h3 className="text-lg font-bold text-slate-900">
                  {note.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {note.summary}
                </p>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-800 mb-1.5">
                    Key Concepts
                  </p>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {note.keyPoints.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-blue-50/60 border border-blue-100 rounded-lg p-3 text-xs text-slate-700">
                  <span className="font-semibold text-blue-900">
                    Worked Example:
                  </span>{' '}
                  {note.sampleExample}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tab 2: Practice Quizzes */}
      {activeTab === 'quizzes' && activeQuiz && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {activeQuiz.title}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeQuiz.subject} · {activeQuiz.level} level ·{' '}
                {activeQuiz.questions.length} questions
              </p>
            </div>
            <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {quizzes.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleSelectQuiz(q.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    q.id === activeQuiz.id
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {q.subject}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {activeQuiz.questions.map((q, idx) => {
              const chosen = selectedAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-xs font-medium text-blue-700">
                    Question {idx + 1} · {q.topic}
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = chosen === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let btnStyle =
                        'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        } else if (isChosen && !isCorrect) {
                          btnStyle =
                            'bg-red-50 border-red-400 text-red-900';
                        }
                      } else if (isChosen) {
                        btnStyle =
                          'bg-blue-50 border-blue-600 text-blue-900 font-semibold';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`text-left px-3.5 py-2.5 text-xs border rounded-lg transition-colors ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-200">
                      <span className="font-semibold text-slate-800">
                        Explanation:
                      </span>{' '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {quizError && (
            <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              {quizError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            {quizSubmitted ? (
              <div className="flex items-center gap-4">
                <p className="text-sm font-bold text-slate-900 font-mono-tabular">
                  Score: {quizScore} / {activeQuiz.questions.length}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectQuiz(activeQuiz.id)}
                  className="px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  Retry Quiz
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSubmitQuiz}
                disabled={
                  submittingQuiz ||
                  Object.keys(selectedAnswers).length < activeQuiz.questions.length
                }
                className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {submittingQuiz
                  ? 'Saving Score...'
                  : `Check Answers (${Object.keys(selectedAnswers).length}/${activeQuiz.questions.length})`}
              </button>
            )}
          </div>
        </section>
      )}

      {/* Tab 3: Study Planner */}
      {activeTab === 'planner' && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Study Planner</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Plan revision chapters, entrance prep, or assignment deadlines.
            </p>
          </div>

          <form
            onSubmit={handleAddTaskSubmit}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 pb-5 border-b border-slate-100"
          >
            <div className="md:col-span-5">
              <input
                type="text"
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Study goal (e.g. Complete Calculus derivatives worksheet)"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="md:col-span-3">
              <input
                type="text"
                required
                value={taskSubject}
                onChange={(e) => setTaskSubject(e.target.value)}
                placeholder="Subject"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="md:col-span-2">
              <input
                type="date"
                required
                value={taskDueDate}
                onChange={(e) => setTaskDueDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={addingTask}
                className="w-full h-full min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>
          </form>

          {taskError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {taskError}
            </p>
          )}

          {tasks.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-slate-200 rounded-lg bg-slate-50/50">
              <p className="text-sm font-medium text-slate-700">
                Your study planner is empty
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Add your first study task above to track your progress.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {tasks.map((task) => (
                <div
                  key={task.taskId}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleTaskSafe(task.taskId, !task.completed)}
                    className="flex items-center gap-3 text-left min-w-0 flex-1"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          task.completed
                            ? 'line-through text-slate-400'
                            : 'text-slate-900'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-500 font-mono-tabular">
                        {task.subject} · Due {task.dueDate}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTaskSafe(task.taskId)}
                    aria-label="Delete task"
                    className="p-1.5 text-slate-400 hover:text-red-600 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
