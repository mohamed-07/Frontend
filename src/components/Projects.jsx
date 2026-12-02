import React, { Suspense, lazy } from 'react';
import { Layers, Building2, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Card, CardContent } from '@/components/ui/card';
import StructuralFallback from './three/StructuralFallback';

const ProjectPreviewCanvas = lazy(() =>
  import('./three/ProjectPreviewCanvas')
);

const engineeringProjects = [
  {
    id: 'r7-mixed-system',
    variant: 'mixed-frame',
    category: 'Master Thesis · Structural Design',
    title: 'R+7 Reinforced Concrete Building',
    description:
      'Structural study of a 7-story residential and commercial building using a mixed lateral-resisting system combining reinforced concrete shear walls and moment frames.',
    specs: ['Mixed System (Shear Walls + Frames)', 'ETABS / SAP2000', 'Seismic Analysis'],
    icon: Layers,
  },
  {
    id: 'residential-execution',
    variant: 'residential-frame',
    category: 'Site Execution · ETB Dahmani Elhadj',
    title: 'Residential & Structural Site Works',
    description:
      'Daily on-site execution of multi-story residential structures, translating technical drawings into field layout while coordinating subcontractors and safety compliance.',
    specs: ['Plan Implementation', 'Safety Protocols', 'Subcontractor Workflow'],
    icon: Building2,
  },
  {
    id: 'foundation-qa',
    variant: 'foundation-slab',
    category: 'QA/QC Supervision · ETB Khiati Abdenour',
    title: 'Foundation & Concrete Quality Control',
    description:
      'Supervision of concrete pouring operations, reinforcement verification, and material quality inspections to ensure compliance with structural standards.',
    specs: ['Concrete Pouring QA', 'Material Inspection', 'Progress Reporting'],
    icon: ShieldCheck,
  },
];

const Projects = ({ dark = false }) => {
  return (
    <section id="projects" className="py-20 sm:py-24 bg-muted/35 border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="03"
          label="Structural Portfolio"
          title="Engineering Projects"
          description="Interactive 3D structural representations of academic research and on-site civil engineering execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {engineeringProjects.map((project) => (
            <Card
              key={project.id}
              className="overflow-hidden flex flex-col transition-colors duration-200 hover:border-primary/40"
            >
              {/* 3D Structural Preview */}
              <div className="relative h-52 w-full border-b border-border bg-gradient-to-b from-muted/30 to-muted/60">
                <Suspense fallback={<StructuralFallback label={project.title} />}>
                  <ProjectPreviewCanvas
                    variant={project.variant}
                    isDark={dark}
                    title={project.title}
                  />
                </Suspense>
                <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded border border-border bg-background/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
                  {React.createElement(project.icon, {
                    className: 'h-3 w-3 text-primary',
                    'aria-hidden': 'true',
                  })}
                  3D Preview
                </span>
              </div>

              <CardContent className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary mb-1.5">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-bold text-foreground tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                  {project.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
