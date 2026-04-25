import React from 'react';
import profilePhoto from '../assets/profileImage.png';
// import spyder from '../assets/spyder.jpg';

const toTitleCase = str =>
  str ? str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) : '';

const Hero = ({ name, title, profile }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-16 right-8 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-8 left-4 w-96 h-96 bg-indigo-800/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full py-20 flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16 relative z-10">

        {/* Text content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="fade-in-up inline-flex items-center gap-2 text-indigo-300 text-xs font-bold tracking-widest uppercase bg-indigo-950/60 border border-indigo-700/40 rounded-full px-4 py-1.5">
            🏗️ {title}
          </div>
          <h1 className="fade-in-up delay-100 text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            {toTitleCase(name)}
          </h1>
          <p className="fade-in-up delay-200 text-base md:text-lg text-slate-300 max-w-xl leading-relaxed">
            {profile}
          </p>
          <div className="fade-in-up delay-300 flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#contact"
              className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-indigo-900/50">
              Get in Touch
            </a>
            <a href="#experience"
              className="px-6 py-3 rounded-lg border border-slate-600 hover:border-indigo-400 text-slate-300 hover:text-white font-semibold transition-all duration-200 hover:scale-105">
              View Experience
            </a>
            <a href="/cv.pdf" download="Bouabdallah_Ouchene_CV.pdf" target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-indigo-600/50 hover:border-indigo-400 text-indigo-300 hover:text-white font-semibold transition-all duration-200 hover:scale-105 flex items-center gap-2">
              ⬇ Download CV
            </a>
          </div>
        </div>

        {/* Animated profile image */}
        <div className="fade-in-up delay-200 flex-shrink-0">
          <div className="hero-float relative transition-transform duration-500 hover:scale-105 cursor-pointer rounded-full p-1.5 shadow-indigo-500/50 shadow-lg group" style={{ width: '17rem', height: '17rem' }}>
            {/* Spinning background ring */}
            <div className="spin-slow absolute inset-0 rounded-full"
              style={{ background: 'conic-gradient(from 0deg, #818cf8, #4f46e5, #06b6d4, #6366f1, #818cf8)' }} />
            
            {/* Inner image container */}
            <div className="relative w-full h-full bg-slate-900 rounded-full p-1.5 z-10">
              <img src={profilePhoto} alt={toTitleCase(name)} className="w-full h-full object-cover rounded-full shadow-2xl" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
