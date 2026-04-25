import React from 'react';

const formatYear = dateStr => dateStr ? new Date(dateStr).getFullYear() : '';

const EducationCard = ({ edu, index }) => (
  <div className={`fade-in-up delay-${(index + 1) * 100} flex flex-col sm:flex-row gap-5 p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow duration-300`}>

    {/* Year badge */}
    <div className="sm:w-28 flex-shrink-0">
      <span className="inline-flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800 rounded-lg px-3 py-2 text-center leading-tight">
        {formatYear(edu.start_date)}<br />–<br />{formatYear(edu.end_date)}
      </span>
    </div>

    {/* Details */}
    <div className="flex-1 space-y-1">
      <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">{edu.degree}</h3>
      <p className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold">{edu.institution}</p>
      <p className="text-slate-400 dark:text-slate-500 text-xs">📍 {edu.location}</p>
      {edu.final_grade && (
        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
          🎓 Grade: {edu.final_grade}
        </p>
      )}
      {edu.thesis && (
        <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-2 border-l-2 border-indigo-300 dark:border-indigo-700 pl-3 leading-relaxed">
          Thesis: {edu.thesis}
        </p>
      )}
    </div>

  </div>
);

export default EducationCard;
