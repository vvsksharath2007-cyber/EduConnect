import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AcademicStream,
  CareerField,
  CourseCategory,
  CourseItem,
} from '../types/educonnect';

interface CareerExplorationModuleProps {
  courses: CourseItem[];
  savedCourseIds: Set<string>;
  onToggleSaveCourse: (course: CourseItem) => void;
  onViewSyllabus: (courseId: string) => void;
  onViewCareers: (field: CareerField) => void;
}

const CATEGORY_FILTERS: { value: 'all' | CourseCategory; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'after-10th', label: 'After 10th' },
  { value: 'after-12th', label: 'After 12th' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'postgraduate', label: 'Postgraduate' },
];

const CATEGORY_SECTIONS: { key: CourseCategory; title: string; subtitle: string }[] = [
  {
    key: 'after-10th',
    title: 'After 10th Standard',
    subtitle: 'Higher secondary streams (Science, Commerce, Arts) and vocational pathways right after class 10.',
  },
  {
    key: 'diploma',
    title: 'Diploma Programs',
    subtitle: 'Hands-on polytechnic and technical diplomas with job readiness and B.Tech lateral entry.',
  },
  {
    key: 'after-12th',
    title: 'After 12th Standard Pathways',
    subtitle: 'Direct entry professional tracks including Medical, Integrated Law, and Management.',
  },
  {
    key: 'undergraduate',
    title: 'Undergraduate Degrees',
    subtitle: 'Bachelor programs across Engineering, Science, Commerce, Arts, Design, and Agriculture.',
  },
  {
    key: 'postgraduate',
    title: 'Postgraduate Degrees',
    subtitle: 'Advanced master-level specializations for college graduates.',
  },
];

const STREAM_FILTERS: ('all' | AcademicStream)[] = [
  'all',
  'Science',
  'Commerce',
  'Arts',
  'Vocational',
  'All Streams',
];

const FIELD_FILTERS: ('all' | CareerField)[] = [
  'all',
  'Science',
  'Commerce',
  'Arts',
  'Medical',
  'Engineering',
  'Law',
  'Business',
  'Design',
  'Agriculture',
  'Diploma & Vocational',
];

export const CareerExplorationModule: React.FC<CareerExplorationModuleProps> = ({
  courses,
  savedCourseIds,
  onToggleSaveCourse,
  onViewSyllabus,
  onViewCareers,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CourseCategory>('all');
  const [streamFilter, setStreamFilter] = useState<'all' | AcademicStream>('all');
  const [fieldFilter, setFieldFilter] = useState<'all' | CareerField>('all');
  const [expandedCourseIds, setExpandedCourseIds] = useState<Record<string, boolean>>({});

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      if (categoryFilter !== 'all' && !course.categories.includes(categoryFilter)) {
        return false;
      }
      if (streamFilter !== 'all' && course.stream !== streamFilter) {
        return false;
      }
      if (fieldFilter !== 'all' && course.field !== fieldFilter) {
        return false;
      }
      if (q) {
        const hay = [
          course.title,
          course.shortCode,
          course.field,
          course.stream,
          course.summary,
          course.sampleEligibility,
          ...course.relevantSubjects,
          ...course.careerOutcomes,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [courses, searchQuery, categoryFilter, streamFilter, fieldFilter]);

  const toggleDetails = (courseId: string) => {
    setExpandedCourseIds((prev) => ({
      ...prev,
      [courseId]: !prev[courseId],
    }));
  };

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setStreamFilter('all');
    setFieldFilter('all');
  };

  const renderCourseCard = (course: CourseItem) => {
    const isSaved = savedCourseIds.has(course.id);
    const isExpanded = Boolean(expandedCourseIds[course.id]);

    return (
      <article
        key={course.id}
        className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-medium text-blue-700">
              {course.field} · {course.stream} · {course.duration}
            </p>
            <button
              type="button"
              onClick={() => onToggleSaveCourse(course)}
              aria-label={isSaved ? `Remove ${course.title} from saved` : `Save ${course.title}`}
              className={`p-2 rounded-lg border transition-colors shrink-0 ${
                isSaved
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-500 border-slate-200 hover:text-blue-600 hover:border-blue-200'
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
          </div>

          <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug">
            {course.title}
          </h3>

          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {course.summary}
          </p>

          {/* Eligibility Block displayed directly on card */}
          <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <p className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Eligibility (Sample Reference)
            </p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {course.sampleEligibility}
            </p>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-700">
              Career Outcomes
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {course.careerOutcomes.join(' · ')}
            </p>
          </div>

          {/* Expandable Course Details */}
          {isExpanded && (
            <div className="mt-3 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <p>
                <span className="font-semibold text-slate-800">
                  Sample Admission Info:
                </span>{' '}
                {course.sampleAdmissionInfo}
              </p>
              <p>
                <span className="font-semibold text-slate-800">
                  Key Subjects:
                </span>{' '}
                {course.relevantSubjects.join(', ')}
              </p>
              <p className="text-slate-500">{course.sampleNote}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onViewSyllabus(course.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Degree &amp; Syllabus
            </button>
            <button
              type="button"
              onClick={() => onViewCareers(course.field)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Briefcase className="w-3.5 h-3.5" />
              Careers
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleDetails(course.id)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
          >
            {isExpanded ? (
              <>
                Hide details <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                More details <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Explore Courses &amp; Academic Pathways
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Browse sample programs organized into After 10th, After 12th, Diploma, Undergraduate, and Postgraduate categories across Science, Commerce, Arts, Medical, Engineering, Law, Business, Design, and Agriculture.
            </p>
          </div>
          <p className="text-xs text-slate-500 font-mono-tabular shrink-0">
            Showing {filteredCourses.length} of {courses.length} sample programs
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, eligibility, subjects, or careers (e.g. Law, Agriculture, B.Tech)..."
                aria-label="Search courses and pathways"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
              />
            </div>

            <div className="md:col-span-3">
              <div className="relative">
                <SlidersHorizontal className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={streamFilter}
                  onChange={(e) => setStreamFilter(e.target.value as 'all' | AcademicStream)}
                  aria-label="Filter by stream"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="all">All Streams</option>
                  {STREAM_FILTERS.filter((s) => s !== 'all').map((stream) => (
                    <option key={stream} value={stream}>
                      {stream}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="md:col-span-3">
              <select
                value={fieldFilter}
                onChange={(e) => setFieldFilter(e.target.value as 'all' | CareerField)}
                aria-label="Filter by field"
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">All 9+ Fields</option>
                {FIELD_FILTERS.filter((f) => f !== 'all').map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 5 Category Tabs + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {CATEGORY_FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setCategoryFilter(item.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === item.value
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {(searchQuery || categoryFilter !== 'all' || streamFilter !== 'all' || fieldFilter !== 'all') && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Quick Field Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {FIELD_FILTERS.filter((f) => f !== 'Diploma & Vocational').map((field) => {
              const active = fieldFilter === field;
              return (
                <button
                  key={field}
                  type="button"
                  onClick={() => setFieldFilter(field)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-700'
                  }`}
                >
                  {field === 'all' ? 'All Fields' : field}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Divided Category Sections or Filtered Grid */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No matching courses found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search query or adjusting the category, stream, or field filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Show all courses
          </button>
        </div>
      ) : categoryFilter === 'all' ? (
        <div className="space-y-8">
          {CATEGORY_SECTIONS.map((section, idx) => {
            const sectionCourses = filteredCourses.filter(
              (c) => c.primaryCategory === section.key
            );
            if (sectionCourses.length === 0) return null;

            return (
              <section key={section.key} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-2 border-b border-slate-200">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      0{idx + 1}. {section.title}
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {section.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter(section.key)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap self-start sm:self-auto"
                  >
                    Filter {section.title} ({courses.filter((c) => c.categories.includes(section.key)).length})
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {sectionCourses.map(renderCourseCard)}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between pb-2 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">
              {CATEGORY_FILTERS.find((f) => f.value === categoryFilter)?.label} Courses
            </h2>
            <p className="text-xs text-slate-500 font-mono-tabular">
              {filteredCourses.length} matching courses
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredCourses.map(renderCourseCard)}
          </div>
        </section>
      )}
    </div>
  );
};
