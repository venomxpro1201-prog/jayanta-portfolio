import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { scrollToElement } from '@/src/lib/smoothScroll';

export const Footer: React.FC = () => {
  const handleScrollTop = () => {
    scrollToElement('#hero', 0);
  };

  return (
    <footer className="relative bg-[#07070A] border-t border-[#1F1F2B] pt-16 pb-12 overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-purple-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#1F1F2B]">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-2xl font-heading font-bold text-[#F5F5F7]">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-indigo-500/20">
                JM
              </span>
              <span>Jayanta Mahato</span>
            </div>
            <p className="text-[#8B8B96] text-sm max-w-sm leading-relaxed">
              {PORTFOLIO_DATA.personal.tagline}. Focused on crafting high-performance, scalable web applications and intuitive digital experiences.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#12121A] border border-[#1F1F2B] flex items-center justify-center text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 hover:bg-[#1A1A26] transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#12121A] border border-[#1F1F2B] flex items-center justify-center text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 hover:bg-[#1A1A26] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-[#8B8B96] tracking-wider font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#8B8B96]">
              <li>
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToElement('#about'); }} className="hover:text-[#F5F5F7] transition-colors">About</a>
              </li>
              <li>
                <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToElement('#skills'); }} className="hover:text-[#F5F5F7] transition-colors">Skills</a>
              </li>
              <li>
                <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToElement('#experience'); }} className="hover:text-[#F5F5F7] transition-colors">Experience</a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToElement('#projects'); }} className="hover:text-[#F5F5F7] transition-colors">Projects</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToElement('#contact'); }} className="hover:text-[#F5F5F7] transition-colors">Contact</a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_DATA.personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 font-medium transition-colors inline-flex items-center gap-1"
                >
                  <span>Download Resume PDF</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-[#8B8B96] tracking-wider font-semibold">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[#8B8B96]">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="hover:text-[#F5F5F7] transition-colors truncate">
                  {PORTFOLIO_DATA.personal.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                <a href={`tel:${PORTFOLIO_DATA.personal.phone}`} className="hover:text-[#F5F5F7] transition-colors">
                  {PORTFOLIO_DATA.personal.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Jamshedpur / Jharkhand, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B8B96]">
          <p>© {new Date().getFullYear()} Jayanta Mahato. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Designed & Built with</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500/20" />
            <span>using React, Three.js & Tailwind CSS</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12121A] border border-[#1F1F2B] text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 transition-all"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-purple-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
