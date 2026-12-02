import React from 'react';
import {
  Compass,
  Layers,
  FileSpreadsheet,
  FileText,
  Presentation,
  Wrench,
  Briefcase,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const getSkillMeta = (skillName) => {
  const normalized = skillName.toLowerCase();
  if (normalized.includes('autocad')) {
    return { icon: Compass, role: '2D/3D Drafting & Plans' };
  }
  if (normalized.includes('etabs')) {
    return { icon: Layers, role: 'Building Analysis & Design' };
  }
  if (normalized.includes('sap2000')) {
    return { icon: Layers, role: 'Structural Modeling' };
  }
  if (normalized.includes('excel')) {
    return { icon: FileSpreadsheet, role: 'Quantity Takeoffs & Data' };
  }
  if (normalized.includes('word')) {
    return { icon: FileText, role: 'Technical Reporting' };
  }
  if (normalized.includes('powerpoint')) {
    return { icon: Presentation, role: 'Project Presentations' };
  }
  return { icon: Wrench, role: 'Technical Tool' };
};

const SkillGroup = ({ title, icon, items, code }) => (
  <Card className="overflow-hidden">
    <CardHeader className="border-b border-border bg-muted/40 py-4 px-5 flex-row items-center justify-between space-y-0">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
          {React.createElement(icon, { className: 'h-4 w-4', 'aria-hidden': 'true' })}
        </div>
        <CardTitle className="text-base font-bold">{title}</CardTitle>
      </div>
      <span className="font-mono text-[11px] font-medium text-muted-foreground">
        {code}
      </span>
    </CardHeader>
    <CardContent className="p-0 divide-y divide-border">
      {items.map((skill) => {
        const meta = getSkillMeta(skill);
        return (
          <div
            key={skill}
            className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              {React.createElement(meta.icon, { className: 'h-4 w-4 text-primary shrink-0', 'aria-hidden': 'true' })}
              <span className="text-sm font-semibold text-foreground truncate">
                {skill}
              </span>
            </div>
            <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
              {meta.role}
            </span>
          </div>
        );
      })}
    </CardContent>
  </Card>
);

const Skills = ({ skills }) => {
  const engineeringSkills = skills?.engineering_software || [];
  const officeSkills = skills?.office_tools || [];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="05"
          label="Technical Toolkit"
          title="Skills & Software"
          description="CAD drafting, structural analysis software, and project documentation tools."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <SkillGroup
            title="Engineering Software"
            icon={Compass}
            items={engineeringSkills}
            code={`${engineeringSkills.length} TOOLS`}
          />
          <SkillGroup
            title="Office & Documentation"
            icon={Briefcase}
            items={officeSkills}
            code={`${officeSkills.length} TOOLS`}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
