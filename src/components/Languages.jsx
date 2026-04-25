import React from 'react';
import { SectionTitle } from './About';
import { Globe } from 'lucide-react';

const Languages = ({ languages = [] }) => {
  return (
    <section id="languages" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Communication" title="Languages" />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
          {languages.map((lang, idx) => (
            <div key={idx} className={`fade-in-up delay-${(idx + 1) * 100} bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4`}>
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                <Globe size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{lang.language}</h4>
                <p className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold mt-0.5">{lang.level}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
