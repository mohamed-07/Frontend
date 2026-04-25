import React from 'react';
import { SectionTitle } from './About';
import ExperienceCard from './ExperienceCard';

const Experience = ({ experience = [] }) => {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Career Path" title="Work Experience" />
        
        <div className="max-w-3xl ml-4 sm:ml-8 mt-12">
          {experience.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
