import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const formatDate = (dateStr) => {
  if (!dateStr) return 'Present';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
};

const ExperienceCard = ({ exp, isLast }) => (
  <div className={`relative pl-8 sm:pl-10 ${isLast ? 'pb-0' : 'pb-8'}`}>
    {/* Vertical timeline rule */}
    {!isLast && (
      <div
        className="absolute left-[11px] top-6 bottom-0 w-px bg-border"
        aria-hidden="true"
      />
    )}

    {/* Timeline node */}
    <div
      className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 bg-background text-primary"
      aria-hidden="true"
    >
      <Briefcase className="h-3 w-3" />
    </div>

    <Card className="transition-colors duration-200 hover:border-primary/40">
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-foreground tracking-tight">
              {exp.position}
            </h3>
            <p className="text-sm font-semibold text-primary mt-0.5">
              {exp.company}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{exp.location}</span>
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs font-medium text-foreground whitespace-nowrap">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <span>
              {formatDate(exp.start_date)} – {formatDate(exp.end_date)}
            </span>
          </span>
        </div>

        {exp.responsibilities?.length > 0 && (
          <ul className="mt-4 pt-4 border-t border-border space-y-2.5">
            {exp.responsibilities.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  </div>
);

export default ExperienceCard;
