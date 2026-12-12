import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  Link2,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  CareerItem,
  CourseItem,
  VerifiedSourceNote,
} from '../types/educonnect';

interface DegreeSyllabusModuleProps {
  courses: CourseItem[];
  careers?: CareerItem[];
  selectedCourseId: string;
  onSelectCourse: (courseId: string) => void;
  savedCourseIds: Set<string>;
  onToggleSaveCourse: (course: CourseItem) => void;
  sourceNotes: VerifiedSourceNote[];
  onAddSourceNote: (note: Omit<VerifiedSourceNote, 'noteId'>) => Promise<void>;
  onDeleteSourceNote: (noteId: string) => Promise<void>;
  onOpenCareerSkills?: (careerId: string) => void;
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const DegreeSyllabusModule: React.FC<DegreeSyllabusModuleProps> = ({
  courses,
  careers = [],
  selectedCourseId,
  onSelectCourse,
  savedCourseIds,
  onToggleSaveCourse,
  sourceNotes,
  onAddSourceNote,
  onDeleteSourceNote,
  onOpenCareerSkills,
}) => {
  const activeCourse =
    courses.find((c) => c.id === selectedCourseId) || courses[0];

  const [activeSemester, setActiveSemester] = useState<number>(
    activeCourse.semesters[0]?.semester || 1
  );
  const [sourceTitle, setSourceTitle] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [noteText, setNoteText] = useState('');
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [submittingSource, setSubmittingSource] = useState(false);
  const [deletingNoteId, setDeletingNoteId] = useState<string | null>(null);

  useEffect(() => {
    setActiveSemester(activeCourse.semesters[0]?.semester || 1);
    setSourceError(null);
  }, [activeCourse.id]);

  const currentSemesterPlan =
    activeCourse.semesters.find((s) => s.semester === activeSemester) ||
    activeCourse.semesters[0];

  const courseSourceNotes = useMemo(
    () => sourceNotes.filter((n) => n.courseId === activeCourse.id),
    [sourceNotes, activeCourse.id]
  );

  const matchingCareers = useMemo(
    () =>
      careers.filter((career) =>
        career.relatedCourseIds.includes(activeCourse.id)
      ),
    [careers, activeCourse.id]
  );

  const isSaved = savedCourseIds.has(activeCourse.id);

  const handleSourceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSourceError(null);

    const cleanTitle = sourceTitle.trim();
    const cleanUrl = sourceUrl.trim();

    if (!cleanTitle) {
      setSourceError('Please provide a source title (e.g. Official University Handbook).');
      return;
    }
    if (!isSafeHttpUrl(cleanUrl)) {
      setSourceError('Please enter a valid URL starting with https:// or http://.');
      return;
    }
    if (cleanUrl.length > 300) {
      setSourceError('Source URL must be 300 characters or fewer.');
      return;
    }

    setSubmittingSource(true);
    try {
      await onAddSourceNote({
        courseId: activeCourse.id,
        sourceTitle: cleanTitle,
        sourceUrl: cleanUrl,
        noteText: noteText.trim(),
      });
      setSourceTitle('');
      setSourceUrl('');
      setNoteText('');
    } catch (err) {
      setSourceError(
        err instanceof Error
          ? err.message
          : 'Unable to save source link right now.'
      );
    } finally {
      setSubmittingSource(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    setSourceError(null);
    setDeletingNoteId(noteId);
    try {
      await onDeleteSourceNote(noteId);
    } catch (err) {
      setSourceError(
        err instanceof Error
          ? err.message
          : 'Unable to remove source note right now.'
      );
    } finally {
      setDeletingNoteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Course Selector Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Degree &amp; Semester Syllabus
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Detailed curriculum overview covering duration, eligibility, admission process, semester subjects, job opportunities, required skills, higher education, and official syllabus portals.
            </p>
          </div>
          <div className="w-full lg:w-80">
            <label
              htmlFor="syllabus-course-select"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Select Degree / Program
            </label>
            <select
              id="syllabus-course-select"
              value={activeCourse.id}
              onChange={(e) => onSelectCourse(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.shortCode} — {course.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Unverified Sample Data Notice */}
        {activeCourse.isSampleData && (
          <div className="mt-4 flex items-start gap-2.5 bg-amber-50/70 border border-amber-200 rounded-lg p-3.5 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Unverified Sample Data:</span>{' '}
              {activeCourse.sampleNote} Subject titles, credits, eligibility, and admission steps below are illustrative examples only—always verify official requirements using the university/board links below.
            </div>
          </div>
        )}
      </section>

      {/* Degree Overview, Institutional Info, Eligibility & Admission */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-700">
              {activeCourse.field} · {activeCourse.stream} · After{' '}
              {activeCourse.afterLevel.join(' / ')}
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              {activeCourse.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {activeCourse.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleSaveCourse(activeCourse)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              isSaved
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {isSaved ? 'Saved Course' : 'Save Course'}
          </button>
        </div>

        {/* Institutional Reference Metadata Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
          <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100">
            <p className="text-xs font-semibold text-blue-900 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              University / Board Reference
            </p>
            <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
              {activeCourse.universityName}
            </p>
          </div>

          <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100">
            <p className="text-xs font-semibold text-blue-900 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Academic Year &amp; Status
            </p>
            <p className="mt-1.5 text-xs text-slate-700 font-mono-tabular">
              {activeCourse.academicYear}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-amber-800">
              {activeCourse.isSampleData
                ? 'Status: Unverified Sample Reference'
                : 'Status: Verified Record'}
            </p>
          </div>

          <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100">
            <p className="text-xs font-semibold text-blue-900">
              Course Duration
            </p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900 font-mono-tabular">
              {activeCourse.duration}
            </p>
          </div>
        </div>

        {/* Sample Eligibility & Sample Admission Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-semibold text-slate-900">
              Eligibility (Unverified Sample)
            </p>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              {activeCourse.sampleEligibility}
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-semibold text-slate-900">
              Admission Process (Unverified Sample)
            </p>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              {activeCourse.sampleAdmissionInfo}
            </p>
          </div>
        </div>

        {/* Semester-wise Syllabus Tabs */}
        <div className="pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Semester-Wise Subjects (Sample Curriculum)
              </h3>
              <p className="text-xs text-slate-500">
                Switch semesters to inspect representative core subjects and explanations.
              </p>
            </div>
            <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {activeCourse.semesters.map((sem) => (
                <button
                  key={sem.semester}
                  type="button"
                  onClick={() => setActiveSemester(sem.semester)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    activeSemester === sem.semester
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sem {sem.semester}
                </button>
              ))}
            </div>
          </div>

          {currentSemesterPlan && (
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">
                  {currentSemesterPlan.title}
                </p>
                <p className="text-xs text-slate-500 font-mono-tabular">
                  {currentSemesterPlan.subjects.length} subjects
                </p>
              </div>
              <div className="divide-y divide-slate-100">
                {currentSemesterPlan.subjects.map((subj) => (
                  <div key={subj.code} className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">
                        {subj.name}
                      </h4>
                      <span className="text-xs text-blue-700 font-mono-tabular">
                        {subj.code} · {subj.credits} Credits
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {subj.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Job Opportunities, Required Skills & Higher Education Options */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Job Opportunities, Required Skills &amp; Higher Education
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Career pathways, key competencies to build during this program, and next academic steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Job Opportunities */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
            <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-600" />
              Job Opportunities
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {activeCourse.careerOutcomes.map((role) => (
                <li key={role} className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Required Skills */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
            <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              Required Core Skills
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {activeCourse.requiredSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Higher Education Options */}
          <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-lg space-y-2.5">
            <p className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              Higher Education Options
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {activeCourse.higherEducationOptions.map((opt) => (
                <li key={opt} className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{opt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Linked Career Profiles -> Direct Bridge to Career Skill Recommender */}
        {matchingCareers.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-700 mb-3">
              Explore Detailed Career Tracks &amp; Online Skill Courses for {activeCourse.shortCode}:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {matchingCareers.map((career) => (
                <div
                  key={career.id}
                  className="p-4 border border-slate-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-700">
                      {career.field}
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {career.title}
                    </p>
                  </div>
                  {onOpenCareerSkills && (
                    <button
                      type="button"
                      onClick={() => onOpenCareerSkills(career.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Skill Courses
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Official Syllabus Sources & Student-Saved Links */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link2 className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-900">
              Official Source Links &amp; Personal Syllabus Bookmarks
            </h3>
          </div>
          <p className="text-sm text-slate-600">
            Check official regulatory or board portals below for authoritative {activeCourse.shortCode} syllabi, and save your own university handbook links.
          </p>
        </div>

        {/* Official Reference Links */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-slate-800">
            Official Board / Regulatory Reference Portals
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeCourse.officialSourceLinks.map((link) =>
              isSafeHttpUrl(link.url) ? (
                <a
                  key={`${link.authority}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 border border-slate-200 rounded-lg bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-blue-700">
                      {link.authority}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {link.title}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-blue-600 shrink-0" />
                </a>
              ) : null
            )}
          </div>
        </div>

        {/* Add Verified Source Form */}
        <div className="pt-5 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-800 mb-3">
            Add Your University / College Official Syllabus Link
          </p>
          <form
            onSubmit={handleSourceSubmit}
            className="grid grid-cols-1 md:grid-cols-12 gap-3"
          >
            <div className="md:col-span-4">
              <input
                type="text"
                value={sourceTitle}
                onChange={(e) => setSourceTitle(e.target.value)}
                placeholder="Source title (e.g. Official University Handbook)"
                maxLength={160}
                required
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="md:col-span-4">
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://official-university.edu/syllabus"
                maxLength={300}
                required
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="md:col-span-3">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Optional note (e.g. 2025–26 PDF)"
                maxLength={500}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="md:col-span-1">
              <button
                type="submit"
                disabled={submittingSource}
                className="w-full h-full min-h-[38px] inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </form>

          {sourceError && (
            <p className="mt-2.5 flex items-center gap-1.5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {sourceError}
            </p>
          )}

          <div className="mt-4">
            {courseSourceNotes.length === 0 ? (
              <p className="text-xs text-slate-500">
                No personal verified links saved for {activeCourse.shortCode} yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {courseSourceNotes.map((note) => {
                  const safeLink = isSafeHttpUrl(note.sourceUrl);
                  return (
                    <div
                      key={note.noteId}
                      className="py-3 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        {safeLink ? (
                          <a
                            href={note.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
                          >
                            {note.sourceTitle}
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-sm font-semibold text-slate-800">
                            {note.sourceTitle} (Invalid URL skipped)
                          </span>
                        )}
                        {note.noteText && (
                          <p className="text-xs text-slate-600 mt-0.5">
                            {note.noteText}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={deletingNoteId === note.noteId}
                        onClick={() => handleDeleteNote(note.noteId)}
                        aria-label="Remove source note"
                        className="p-1.5 text-slate-400 hover:text-red-600 disabled:opacity-40 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
