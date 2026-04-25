import React from 'react';
import { SectionTitle } from './About';
import { Card, CardContent } from './ui/card';
import { Laptop, PenTool, Database, FileText, Monitor, Briefcase } from 'lucide-react';

const getIcon = (skillName) => {
  const normalized = skillName.toLowerCase();
  if (normalized.includes('autocad')) return <PenTool className="text-indigo-600 dark:text-indigo-400" size={32} />;
  if (normalized.includes('etabs') || normalized.includes('sap2000')) return <Database className="text-indigo-600 dark:text-indigo-400" size={32} />;
  if (normalized.includes('excel')) return <FileText className="text-emerald-600 dark:text-emerald-400" size={32} />;
  if (normalized.includes('word')) return <FileText className="text-blue-600 dark:text-blue-400" size={32} />;
  if (normalized.includes('powerpoint')) return <Monitor className="text-orange-600 dark:text-orange-400" size={32} />;
  return <Laptop className="text-indigo-600 dark:text-indigo-400" size={32} />;
};

const Skills = ({ skills }) => {
  const engineeringSkills = skills?.engineering_software || [];
  const officeSkills = skills?.office_tools || [];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle label="My toolkit" title="Skills" />

        <div className="mt-12 space-y-16">
          {/* Engineering Software */}
          <div className="fade-in-up delay-100 flex flex-col items-center">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center justify-center gap-2">
              <PenTool size={24} className="text-indigo-500" />
              Engineering Software
            </h3>
            <div className="flex flex-wrap justify-center gap-6 w-full">
              {engineeringSkills.map((skill, idx) => (
                <div key={idx} className="w-[45%] sm:w-48 md:w-56 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="mx-auto w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                    {getIcon(skill)}
                  </div>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">{skill}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Office Tools */}
          <div className="fade-in-up delay-200 flex flex-col items-center mt-16">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center justify-center gap-2">
              <Briefcase size={24} className="text-indigo-500" />
              Office Tools
            </h3>
            <div className="flex flex-wrap justify-center gap-6 w-full">
              {officeSkills.map((skill, idx) => (
                <div key={idx} className="w-[45%] sm:w-48 md:w-56 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="mx-auto w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                    {getIcon(skill)}
                  </div>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
