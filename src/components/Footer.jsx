import React from 'react';
import { Compass } from 'lucide-react';

const toTitleCase = (str) =>
  str ? str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : '';

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Footer = ({ name, title }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground leading-none">
              {toTitleCase(name)}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground mt-1">
              {title || 'Civil Engineer'}
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-muted-foreground">
          &copy; {currentYear} {toTitleCase(name)}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
