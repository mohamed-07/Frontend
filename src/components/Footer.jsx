import React from 'react';
import { Building2 } from 'lucide-react';

const Footer = ({ name }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-1 rounded-md bg-gradient-to-br from-indigo-700 to-indigo-500 text-white transition-transform duration-300 group-hover:scale-110">
            <Building2 size={16} strokeWidth={2.5} />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white uppercase">
            Civil Engineering
          </span>
        </div>

        <p className="text-sm text-slate-400 text-center md:text-left">
          &copy; {currentYear} {name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
          <span className="hover:text-indigo-400 transition-colors cursor-default">Structural Insights</span>
          <span>•</span>
          <span className="hover:text-indigo-400 transition-colors cursor-default">Excellence</span>
          <span>•</span>
          <span className="hover:text-indigo-400 transition-colors cursor-default">Innovation</span>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
