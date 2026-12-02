import React from 'react';
import SectionHeader from './SectionHeader';
import ExperienceCard from './ExperienceCard';

const Experience = ({ experience = [] }) => {
  return (
    <section id="experience" className="py-20 sm:py-24 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="02"
          label="Career History"
          title="Work Experience"
          description="On-site supervision, structural execution, and quality assurance across residential and commercial construction."
        />

        {experience.length === 0 ? (
          <p className="text-sm text-muted-foreground">No work experience entries available.</p>
        ) : (
          <div className="max-w-4xl">
            {experience.map((exp, index) => (
              <ExperienceCard
                key={`${exp.company}-${exp.start_date}`}
                exp={exp}
                isLast={index === experience.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
