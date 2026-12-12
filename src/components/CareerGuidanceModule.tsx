import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Briefcase, GraduationCap, Layers, RotateCcw, Search } from 'lucide-react';
import { CareerField, CareerItem, CourseItem } from '../types/educonnect';

interface CareerGuidanceModuleProps {
  careers: CareerItem[];
  courses: CourseItem[];
  initialFieldFilter?: 'all' | CareerField;
  onViewSyllabus: (courseId: string) => void;
  onExploreSkills?: (careerId: string) => void;
}

const FIELDS: ('all' | CareerField)[] = [
  'all',
  'Science',
  'Commerce',
  'Arts',
  'Engineering',
  'Medical',
  'Law',
  'Business',
  'Design',
  'Agriculture',
];

export const CareerGuidanceModule: React.FC<CareerGuidanceModuleProps> = ({
  careers,
  courses,
  initialFieldFilter = 'all',
  onViewSyllabus,
  onExploreSkills,
}) => {
  const [search, setSearch] = useState('');
  const [fieldFilter, setFieldFilter] = useState<'all' | CareerField>(initialFieldFilter);

  useEffect(() => {
    setFieldFilter(initialFieldFilter);
  }, [initialFieldFilter]);

  const filteredCareers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return careers.filter((career) => {
      if (fieldFilter !== 'all' && career.field !== fieldFilter) return false;
      if (q) {
        const hay = [
          career.title,
          career.field,
          career.description,
          ...career.technicalSkills,
          ...career.professionalSkills,
          ...career.higherEducationOptions,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [careers, search, fieldFilter]);

  const handleReset = () => {
    setSearch('');
    setFieldFilter('all');
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Career &amp; Job Guidance
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Understand real job roles after each degree, required technical &amp; professional skills, and higher education options.
        </p>

        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job roles or skills (e.g. Advocate, Python, CAD)..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {FIELDS.map((field) => (
              <button
                key={field}
                type="button"
                onClick={() => setFieldFilter(field)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  fieldFilter === field
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {field === 'all' ? 'All Fields' : field}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filteredCareers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">
            No career roles match your current filters
          </p>
          <p className="text-xs text-slate-600">
            Clear your search keyword or switch back to &ldquo;All Fields&rdquo;.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredCareers.map((career) => {
            const linkedCourses = courses.filter((c) =>
              career.relatedCourseIds.includes(c.id)
            );

            return (
              <article
                key={career.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-blue-700">
                      {career.field} · {career.workEnvironments.join(' · ')}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-slate-900">
                      {career.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {career.description}
                    </p>
                  </div>

                  {onExploreSkills && (
                    <button
                      type="button"
                      onClick={() => onExploreSkills(career.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Recommended Skills &amp; Courses
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                      Required Qualifications
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {career.requiredQualifications}
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-800">
                      Technical &amp; Professional Skills
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                      {career.technicalSkills.map((skill) => (
                        <li key={skill}>• {skill}</li>
                      ))}
                      {career.professionalSkills.map((skill) => (
                        <li key={skill} className="text-slate-500">
                          • {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4">
                    <p className="text-xs font-semibold text-blue-900 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                      Higher Education Options
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                      {career.higherEducationOptions.map((opt) => (
                        <li key={opt}>• {opt}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {linkedCourses.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <span className="text-xs font-medium text-slate-500 mr-1">
                      Related Degrees:
                    </span>
                    {linkedCourses.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => onViewSyllabus(course.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {course.shortCode}
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
