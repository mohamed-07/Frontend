import React from 'react';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const formatYear = (dateStr) => (dateStr ? new Date(dateStr).getFullYear() : '');

const EducationCard = ({ edu }) => (
  <Card className="transition-colors duration-200 hover:border-primary/40">
    <CardContent className="p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
        {/* Monospace academic period */}
        <div className="sm:w-32 shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs font-semibold text-foreground">
            {formatYear(edu.start_date)} – {formatYear(edu.end_date)}
          </span>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
              {edu.degree}
            </h3>
            {edu.final_grade && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Grade: {edu.final_grade}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              {edu.institution}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {edu.location}
            </span>
          </div>

          {edu.thesis && (
            <div className="mt-3 rounded-md border-l-2 border-primary bg-muted/50 px-3.5 py-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                Master Thesis
              </p>
              <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                {edu.thesis}
              </p>
            </div>
          )}
        </div>
      </div>
    </CardContent>
  </Card>
);

export default EducationCard;
