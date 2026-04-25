import React from 'react';

const formatDate = (dateStr) => {
  if (!dateStr) return 'Present';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const ExperienceCard = ({ exp, index }) => (
  <div className={`fade-in-up delay-${(index + 1) * 100} relative pl-8 pb-10 last:pb-0`}>
    {/* Timeline line */}
    <div className="absolute left-0 top-0 bottom-0 w-px bg-indigo-200 dark:bg-indigo-800" />
    {/* Timeline dot */}
    <div className="absolute left-[-6px] top-1.5 w-3 h-3 rounded-full bg-indigo-600 dark:bg-indigo-400 ring-4 ring-white dark:ring-slate-900" />

    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow duration-300 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.position}</h3>
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm">{exp.company}</p>
          <p className="text-slate-400 dark:text-slate-500 text-xs mt-0.5">📍 {exp.location}</p>
        </div>
        <span className="inline-flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800 rounded-full px-3 py-1 whitespace-nowrap">
          {formatDate(exp.start_date)} – {formatDate(exp.end_date)}
        </span>
      </div>

      {exp.responsibilities?.length > 0 && (
        <ul className="space-y-2 mt-4">
          {exp.responsibilities.map((r, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
              {r}
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

export default ExperienceCard;
