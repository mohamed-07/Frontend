import React from 'react';
import { SectionTitle } from './About';
import EducationCard from './EducationCard';

const Education = ({ education = [] }) => {
  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Academic Background" title="Education" />
        
        <div className="max-w-4xl mx-auto mt-12 space-y-6">
          {education.map((edu, index) => (
            <EducationCard key={index} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
