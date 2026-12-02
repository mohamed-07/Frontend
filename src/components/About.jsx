import React from 'react';
import { Calendar, Flag, MapPin, Award } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Card, CardContent } from '@/components/ui/card';

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const About = ({ profile, personalInfo, location }) => {
  const details = [
    personalInfo?.date_of_birth && {
      icon: Calendar,
      label: 'Date of Birth',
      value: formatDate(personalInfo.date_of_birth),
    },
    personalInfo?.nationality && {
      icon: Flag,
      label: 'Nationality',
      value: personalInfo.nationality,
    },
    location && {
      icon: MapPin,
      label: 'Base Location',
      value: location,
    },
    {
      icon: Award,
      label: 'Degree',
      value: 'Master in Civil Engineering — Structures',
    },
  ].filter(Boolean);

  return (
    <section id="about" className="py-20 sm:py-24 bg-muted/35 border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="01"
          label="Profile"
          title="About Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed">
              {profile}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              With hands-on field experience across residential and structural construction sites in Chlef, I bridge technical design plans with daily on-site execution—coordinating subcontractors, enforcing safety protocols, inspecting materials, and verifying concrete works.
            </p>
          </div>

          {/* Specification sheet card */}
          <div className="lg:col-span-5">
            <Card className="overflow-hidden">
              <div className="border-b border-border bg-muted/50 px-5 py-3 flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Personal Specifications
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground">REF-01</span>
              </div>
              <CardContent className="p-0 divide-y divide-border">
                {details.map((item) => (
                  <div key={item.label} className="flex items-start gap-3.5 px-5 py-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                      {React.createElement(item.icon, { className: 'h-4 w-4', 'aria-hidden': 'true' })}
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-foreground mt-0.5 break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
