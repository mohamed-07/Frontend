import React from 'react';
import { Globe } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Card, CardContent } from '@/components/ui/card';

const getProficiencyMeta = (level = '') => {
  const norm = level.trim().toLowerCase();
  if (norm === 'native') return { segments: 6, label: 'Native Proficiency' };
  if (norm.startsWith('c2')) return { segments: 6, label: 'Proficient (C2)' };
  if (norm.startsWith('c1')) return { segments: 5, label: 'Advanced (C1)' };
  if (norm.startsWith('b2')) return { segments: 4, label: 'Upper Intermediate (B2)' };
  if (norm.startsWith('b1')) return { segments: 3, label: 'Intermediate (B1)' };
  if (norm.startsWith('a2')) return { segments: 2, label: 'Elementary (A2)' };
  if (norm.startsWith('a1')) return { segments: 1, label: 'Beginner (A1)' };
  return { segments: 3, label: level };
};

const Languages = ({ languages = [] }) => {
  return (
    <section id="languages" className="py-20 sm:py-24 bg-muted/35 border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="05"
          label="Communication"
          title="Languages"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
          {languages.map((lang) => {
            const { segments, label } = getProficiencyMeta(lang.level);
            return (
              <Card key={lang.language} className="transition-colors hover:border-primary/40">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
                        <Globe className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-bold text-foreground">
                        {lang.language}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-primary bg-accent px-2 py-0.5 rounded">
                      {lang.level}
                    </span>
                  </div>

                  <div>
                    <div
                      className="grid grid-cols-6 gap-1.5"
                      role="img"
                      aria-label={`${lang.language}: ${label}`}
                    >
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 rounded-full ${
                            idx < segments ? 'bg-primary' : 'bg-border'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">{label}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Languages;
