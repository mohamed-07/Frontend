import React from 'react';
import SectionHeader from './SectionHeader';
import EducationCard from './EducationCard';

const Education = ({ education = [] }) => {
  return (
    <section id="education" className="py-20 sm:py-24 bg-muted/35 border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="04"
          label="Academic Background"
          title="Education"
          description="Structural engineering foundation and academic research in reinforced concrete systems."
        />

        {education.length === 0 ? (
          <p className="text-sm text-muted-foreground">No education records available.</p>
        ) : (
          <div className="max-w-4xl space-y-4">
            {education.map((edu) => (
              <EducationCard key={`${edu.degree}-${edu.start_date}`} edu={edu} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;
