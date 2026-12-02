import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowRight,
  Download,
  MapPin,
  Building2,
  Ruler,
  ShieldCheck,
  Move3d,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import StructuralFallback from './three/StructuralFallback';
import profilePhoto from '../assets/profileImage.png';

const StructuralBuildingCanvas = lazy(() =>
  import('./three/StructuralBuildingCanvas')
);

const toTitleCase = (str) =>
  str ? str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : '';

const highlights = [
  {
    icon: Building2,
    label: 'Specialization',
    value: 'Structures & R+7 Concrete',
  },
  {
    icon: ShieldCheck,
    label: 'Focus',
    value: 'Site Supervision & QA/QC',
  },
  {
    icon: Ruler,
    label: 'Core Tools',
    value: 'AutoCAD · ETABS · SAP2000',
  },
];

const viewModes = [
  { id: 'auto', label: 'Cycle' },
  { id: 'wireframe', label: 'Wireframe' },
  { id: 'hybrid', label: 'Hybrid' },
  { id: 'solid', label: 'Finished' },
];

const Hero = ({ name, title, profile, location, dark = false }) => {
  const [viewMode, setViewMode] = useState('auto');
  const displayName = toTitleCase(name);
  const shortLocation = location
    ? location.split(',').slice(-2).join(',').trim()
    : 'Chlef, Algeria';

  return (
    <section className="relative border-b border-border blueprint-grid overflow-hidden">
      {/* Subtle radial vignette so grid fades cleanly at edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Primary editorial column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="fade-in-up inline-flex flex-wrap items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider text-foreground font-semibold">
                {title}
              </span>
              <span className="text-border" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {shortLocation}
              </span>
            </div>

            <h1 className="fade-in-up delay-100 text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
              {displayName}
            </h1>

            <p className="fade-in-up delay-200 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              {profile}
            </p>

            <div className="fade-in-up delay-300 flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="gap-2">
                <a href="#contact">
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#projects">Explore 3D Projects</a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="gap-2 text-muted-foreground hover:text-foreground"
              >
                <a
                  href="/cv.pdf"
                  download="Bouabdallah_Ouchene_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </Button>
            </div>

            {/* Engineering specification strip */}
            <dl className="fade-in-up delay-400 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    {React.createElement(item.icon, {
                      className: 'h-3.5 w-3.5',
                      'aria-hidden': 'true',
                    })}
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-semibold text-foreground mt-0.5">
                      {item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Interactive 3D Structural Model Viewport */}
          <div className="lg:col-span-6 fade-in-up delay-200">
            <div className="rounded-lg border border-border bg-card/95 shadow-sm overflow-hidden">
              {/* Viewport header bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Move3d className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                    R+7 Mixed System · 3D Model
                  </span>
                </div>

                {/* Wireframe / Finished transition controls */}
                <div
                  className="inline-flex items-center rounded-md border border-border bg-background p-0.5"
                  role="group"
                  aria-label="3D structure visualization mode"
                >
                  {viewModes.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setViewMode(m.id)}
                      aria-pressed={viewMode === m.id}
                      className={`px-2 py-1 rounded text-[11px] font-mono font-medium transition-colors ${
                        viewMode === m.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Canvas */}
              <div className="relative h-[320px] sm:h-[380px] w-full bg-gradient-to-b from-muted/20 to-muted/50">
                <Suspense fallback={<StructuralFallback />}>
                  <StructuralBuildingCanvas mode={viewMode} isDark={dark} />
                </Suspense>

                <span className="pointer-events-none absolute bottom-3 left-3 rounded border border-border bg-background/85 px-2 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-sm">
                  Drag to orbit · Shear walls + frame
                </span>
              </div>

              {/* Engineer identity footer strip */}
              <div className="border-t border-border bg-card px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={profilePhoto}
                    alt={`Portrait of ${displayName}`}
                    className="h-10 w-10 rounded-md object-cover object-top border border-border shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">
                      {displayName}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground truncate">
                      M.Sc. Civil Engineering — Structures
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-semibold text-primary bg-accent px-2.5 py-1 rounded shrink-0">
                  ENG-DZ
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
