import React from 'react';

const SectionTitle = ({ label, title }) => (
  <div className="mb-10 fade-in-up">
    <p className="text-xs font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">{label}</p>
    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">{title}</h2>
    <div className="mt-3 w-12 h-1 rounded-full bg-indigo-600 dark:bg-indigo-400" />
  </div>
);

const formatDate = dateStr => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const About = ({ profile, personalInfo }) => (
  <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row gap-16">

        <div className="md:w-1/2">
          <SectionTitle label="Who I Am" title="About Me" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base fade-in-up delay-100">
            {profile}
          </p>
        </div>

        <div className="md:w-1/2 fade-in-up delay-200">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Personal Information</h3>
          <div className="space-y-4">
            {personalInfo?.date_of_birth && (
              <div className="flex items-start gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <span className="text-2xl">🎂</span>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Date of Birth</p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium mt-0.5">{formatDate(personalInfo.date_of_birth)}</p>
                </div>
              </div>
            )}
            {personalInfo?.nationality && (
              <div className="flex items-start gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <span className="text-2xl">🌍</span>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Nationality</p>
                  <p className="text-slate-800 dark:text-slate-200 font-medium mt-0.5">{personalInfo.nationality}</p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  </section>
);

export { SectionTitle };
export default About;
