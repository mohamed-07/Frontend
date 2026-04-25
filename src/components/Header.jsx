import React, { useState } from 'react';
import { Building2, Menu, X, Moon, Sun } from 'lucide-react';

const navLinks = [
  { href: '#about',      label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#education',  label: 'Education' },
  { href: '#skills',     label: 'Skills' },
  { href: '#languages',  label: 'Languages' },
  { href: '#contact',    label: 'Contact' },
];

const Header = ({ onToggleDark, dark }) => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex h-16 items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group cursor-pointer">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-700 to-indigo-500 text-white transition-transform duration-300 group-hover:scale-110">
            <Building2 size={18} strokeWidth={2.5} />
          </div>
          <span className="font-extrabold text-base tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-indigo-500 dark:from-indigo-400 dark:to-indigo-300 uppercase">
            Civil Engineering
          </span>
        </a>

        <div className="flex items-center gap-1">
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5 text-sm font-medium mr-2">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}
                className="px-3 py-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Dark mode toggle */}
          <button onClick={onToggleDark} aria-label="Toggle dark mode"
            className="p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Burger (mobile only) */}
          <button onClick={() => setOpen(o => !o)} aria-label="Toggle menu"
            className="md:hidden p-2 rounded-md text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 flex flex-col gap-1 transition-colors">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}
              className="px-3 py-2.5 rounded-md text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
