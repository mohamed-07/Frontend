import React, { useState } from 'react';
import { Compass, Download, Menu, X, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#languages', label: 'Languages' },
  { href: '#contact', label: 'Contact' },
];

const Header = ({ onToggleDark, dark }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex h-16 items-center justify-between gap-4">
        {/* Brand mark */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Compass className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-foreground">
              B. Ouchene
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Civil Engineer
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5">
            <a href="/cv.pdf" download="Bouabdallah_Ouchene_CV.pdf" target="_blank" rel="noopener noreferrer">
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleDark}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 text-muted-foreground hover:text-foreground"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="md:hidden h-9 w-9 text-muted-foreground hover:text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-background px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-1 border-t border-border">
            <Button asChild variant="outline" size="sm" className="w-full gap-1.5">
              <a
                href="/cv.pdf"
                download="Bouabdallah_Ouchene_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
