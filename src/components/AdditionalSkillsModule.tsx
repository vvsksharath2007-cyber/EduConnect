import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { CareerField, CareerItem, SkillCourseItem } from '../types/educonnect';

interface AdditionalSkillsModuleProps {
  careers: CareerItem[];
  skillCourses: SkillCourseItem[];
  selectedCareerId?: string;
  onSelectCareer?: (careerId: string) => void;
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const AdditionalSkillsModule: React.FC<AdditionalSkillsModuleProps> = ({
  careers,
  skillCourses,
  selectedCareerId: controlledCareerId,
  onSelectCareer,
}) => {
  const [internalCareerId, setInternalCareerId] = useState<string>(
    controlledCareerId || careers[0]?.id || 'all'
  );
  const [costFilter, setCostFilter] = useState<'all' | 'Free' | 'Paid'>('all');
  const [fieldFilter, setFieldFilter] = useState<'all' | CareerField>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (controlledCareerId) {
      setInternalCareerId(controlledCareerId);
      if (controlledCareerId !== 'all') {
        setFieldFilter('all');
      }
    }
  }, [controlledCareerId]);

  const activeCareerId = controlledCareerId ?? internalCareerId;

  const handleCareerChange = (careerId: string) => {
    setInternalCareerId(careerId);
    if (careerId !== 'all') {
      setFieldFilter('all');
    }
    onSelectCareer?.(careerId);
  };

  const selectedCareer = useMemo(
    () => careers.find((c) => c.id === activeCareerId) || null,
    [careers, activeCareerId]
  );

  const availableFields = useMemo(() => {
    return Array.from(new Set(skillCourses.map((s) => s.field)));
  }, [skillCourses]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return skillCourses.filter((item) => {
      if (selectedCareer && !item.relatedCareerIds.includes(selectedCareer.id)) {
        return false;
      }
      if (!selectedCareer && fieldFilter !== 'all' && item.field !== fieldFilter) {
        return false;
      }
      if (costFilter !== 'all' && item.costType !== costFilter) {
        return false;
      }
      if (q) {
        const hay = [
          item.title,
          item.provider,
          item.field,
          item.description,
          item.certificateInfo,
          ...item.skillsCovered,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [skillCourses, selectedCareer, fieldFilter, costFilter, search]);

  const pricingSummary = useMemo(() => {
    const freeCount = filteredCourses.filter((c) => c.costType === 'Free').length;
    const paidCount = filteredCourses.filter((c) => c.costType === 'Paid').length;
    return { freeCount, paidCount };
  }, [filteredCourses]);

  const handleResetFilters = () => {
    setSearch('');
    setCostFilter('all');
    setFieldFilter('all');
  };

  return (
    <div className="space-y-6">
      {/* Career Selector & Filter Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Career Skill Recommendations &amp; Online Courses
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl">
              Select a target career to view required technical and professional skills alongside curated free and paid online courses with duration, certificate details, and verified enrolment portals.
            </p>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <label
              htmlFor="skill-career-select"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Choose Target Career
            </label>
            <select
              id="skill-career-select"
              value={activeCareerId}
              onChange={(e) => handleCareerChange(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All Careers (Full Course Catalog)</option>
              {careers.map((career) => (
                <option key={career.id} value={career.id}>
                  {career.field} — {career.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Career Chips */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleCareerChange('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              activeCareerId === 'all'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            All Careers
          </button>
          {careers.map((career) => {
            const active = activeCareerId === career.id;
            return (
              <button
                key={career.id}
                type="button"
                onClick={() => handleCareerChange(career.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                }`}
              >
                {career.title}
              </button>
            );
          })}
        </div>

        {/* Search, Field (when browsing all), and Free / Paid Filter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-2 border-t border-slate-100">
          <div className={selectedCareer ? 'md:col-span-8 relative' : 'md:col-span-5 relative'}>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills, certificates, or providers (e.g. Python, NPTEL, Coursera)..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {!selectedCareer && (
            <div className="md:col-span-3">
              <select
                value={fieldFilter}
                onChange={(e) =>
                  setFieldFilter(e.target.value as 'all' | CareerField)
                }
                aria-label="Filter skill courses by field"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">All Fields</option>
                {availableFields.map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg">
              {(['all', 'Free', 'Paid'] as const).map((cost) => (
                <button
                  key={cost}
                  type="button"
                  onClick={() => setCostFilter(cost)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    costFilter === cost
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cost === 'all' ? 'All Options' : cost}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Skills Panel for the Selected Career */}
      {selectedCareer && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-blue-700">
                Recommended Skills Profile · {selectedCareer.field} ·{' '}
                {selectedCareer.workEnvironments.join(' · ')}
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Skills to Build for {selectedCareer.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {selectedCareer.description}
              </p>
            </div>
            <p className="text-xs text-slate-600 font-mono-tabular shrink-0 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
              {pricingSummary.freeCount} Free · {pricingSummary.paidCount} Paid courses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-lg space-y-2">
              <p className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Technical Skills
              </p>
              <ul className="space-y-1 text-xs text-slate-700">
                {selectedCareer.technicalSkills.map((skill) => (
                  <li key={skill}>• {skill}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-blue-600" />
                Professional Skills
              </p>
              <ul className="space-y-1 text-xs text-slate-700">
                {selectedCareer.professionalSkills.map((skill) => (
                  <li key={skill}>• {skill}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <p className="text-xs font-bold text-slate-900">
                Baseline Degree Qualification
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedCareer.requiredQualifications}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Course Cards */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">
            No online courses match your current search or pricing filter
          </p>
          <p className="text-xs text-slate-600">
            Try clearing your search keyword or switching back to &ldquo;All Options&rdquo;.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredCourses.map((item) => {
            const validLink = isSafeHttpUrl(item.url);

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">
                      {item.provider} · {item.field}
                    </span>
                    <span
                      className={`font-bold font-mono-tabular ${
                        item.costType === 'Free'
                          ? 'text-emerald-700'
                          : 'text-slate-700'
                      }`}
                    >
                      {item.costType} · {item.level}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <p className="text-slate-700 flex items-start gap-2">
                      <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <span className="font-semibold">Duration:</span>{' '}
                        <span className="font-mono-tabular">{item.duration}</span>
                      </span>
                    </p>

                    <p className="text-slate-700 flex items-start gap-2">
                      <Award className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <span className="font-semibold">Certificate:</span>{' '}
                        {item.certificateInfo}
                      </span>
                    </p>

                    <p className="text-slate-700">
                      <span className="font-semibold">Skills Covered:</span>{' '}
                      {item.skillsCovered.join(', ')}
                    </p>

                    <p className="text-slate-500">
                      <span className="font-semibold text-slate-700">
                        Pricing Details:
                      </span>{' '}
                      {item.priceNote}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    {item.enrolmentVerified
                      ? 'Verified Enrolment Portal'
                      : 'External Provider Link'}
                  </span>

                  {validLink && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Enrol on {item.provider}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
