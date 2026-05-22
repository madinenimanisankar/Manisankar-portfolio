import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-12 bg-obsidian-darker border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <div className="flex items-center space-x-2 text-sm font-bold text-white tracking-wider">
            <span>MANISANKAR</span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
          </div>
          <span className="text-[10px] text-zinc-500 font-light tracking-wide">
            Computer Science Student | Software Developer
          </span>
        </div>

        {/* Footnote */}
        <p className="text-[10px] text-zinc-500 font-light tracking-wide text-center">
          © {new Date().getFullYear()} Madineni Manisankar. Built with React, Tailwind CSS, & Framer Motion.
        </p>

        {/* Scroll back to top */}
        <button
          onClick={handleScrollToTop}
          className="p-2.5 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-zinc-400 hover:text-white transition-colors group"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} className="transform group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
