import React from 'react';
import { ArrowRight, Download, MapPin, Building2, Ruler, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '../assets/profileImage.png';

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

const Hero = ({ name, title, profile, location }) => {
  const displayName = toTitleCase(name);
  const shortLocation = location ? location.split(',').slice(-2).join(',').trim() : 'Chlef, Algeria';

  return (
    <section className="relative border-b border-border blueprint-grid overflow-hidden">
      {/* Subtle radial vignette so grid fades cleanly at edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Primary editorial column */}
          <div className="lg:col-span-7 space-y-6">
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
                <a href="#experience">View Experience</a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="gap-2 text-muted-foreground hover:text-foreground">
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
                    {React.createElement(item.icon, { className: 'h-3.5 w-3.5', 'aria-hidden': 'true' })}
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

          {/* Framed portrait column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end fade-in-up delay-200">
            <div className="relative w-64 sm:w-72 md:w-80">
              {/* Architectural offset frame */}
              <div
                className="absolute -inset-3 rounded-xl border border-border bg-muted/40"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                <img
                  src={profilePhoto}
                  alt={`Portrait of ${displayName}, Civil Engineer`}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="border-t border-border bg-card/95 px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-foreground">{displayName}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      M.Sc. Structural Engineering
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-primary bg-accent px-2 py-0.5 rounded">
                    ENG-DZ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
