import React, { Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Mail, FileText, ExternalLink, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { scrollToElement } from '@/src/lib/smoothScroll';
import { EXPO_OUT_EASE } from '@/src/lib/motionVariants';

// Lazy load 3D scene to ensure fast initial bundle & smooth rendering
const Scene3D = lazy(() => import('./Scene3D'));

export const Hero: React.FC = () => {
  const nameWords = PORTFOLIO_DATA.personal.name.split(' ');

  const handleDownloadResume = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allows default download behavior while ensuring analytics or log hook if needed
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-glow"
    >
      {/* 3D Background Canvas */}
      <Suspense fallback={<div className="absolute inset-0 bg-transparent" />}>
        <Scene3D />
      </Suspense>

      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl w-full mx-auto text-left py-12">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EXPO_OUT_EASE, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12121A]/80 border border-emerald-500/30 text-xs font-mono text-emerald-400 mb-6 backdrop-blur-md shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="w-2 h-2 rounded-full bg-emerald-400 -ml-4" />
          <span>Available for Full-Stack / SDE Opportunities</span>
        </motion.div>

        {/* Name Word Stagger Reveal */}
        <div className="overflow-hidden mb-3">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight text-[#F5F5F7] leading-[1.05]">
            {nameWords.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: EXPO_OUT_EASE,
                  delay: 0.2 + idx * 0.12,
                }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Subtitle / Role */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EXPO_OUT_EASE, delay: 0.45 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-[2px] w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-semibold text-gradient">
            {PORTFOLIO_DATA.personal.title}
          </h2>
        </motion.div>

        {/* Tagline / Bio summary */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EXPO_OUT_EASE, delay: 0.55 }}
          className="text-base sm:text-xl text-[#8B8B96] max-w-2xl font-normal leading-relaxed mb-10"
        >
          {PORTFOLIO_DATA.personal.tagline}. Specialized in building modern, high-performance web applications and scalable API architectures.
        </motion.p>

        {/* Action Buttons & Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EXPO_OUT_EASE, delay: 0.65 }}
          className="flex flex-wrap items-center gap-4 mb-12"
        >
          {/* Primary CTA */}
          <button
            onClick={() => scrollToElement('#projects', -80)}
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-heading font-medium text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 active:scale-95"
          >
            <span>View Projects</span>
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          </button>

          {/* Secondary Outline CTA - Download Resume */}
          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDownloadResume}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-heading font-medium text-sm text-[#F5F5F7] bg-[#12121A]/80 hover:bg-[#1A1A26] border border-[#1F1F2B] hover:border-purple-500/40 backdrop-blur-md transition-all duration-300 active:scale-95 shadow-sm"
          >
            <FileText className="w-4 h-4 text-purple-400" />
            <span>Download Resume</span>
          </a>

          {/* Quick Social Buttons */}
          <div className="flex items-center gap-2 pl-2 border-l border-[#1F1F2B]">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3 rounded-xl bg-[#12121A] border border-[#1F1F2B] text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 rounded-xl bg-[#12121A] border border-[#1F1F2B] text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              aria-label="Email Jayanta"
              className="p-3 rounded-xl bg-[#12121A] border border-[#1F1F2B] text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/50 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Mini stats highlight */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-[#1F1F2B]/60 max-w-2xl"
        >
          <div>
            <div className="text-2xl font-heading font-bold text-[#F5F5F7]">B.Tech CSE</div>
            <div className="text-xs text-[#8B8B96]">Roorkee Institute of Tech</div>
          </div>
          <div>
            <div className="text-2xl font-heading font-bold text-gradient">2 Internship</div>
            <div className="text-xs text-[#8B8B96]">SDE & Web Design</div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="text-2xl font-heading font-bold text-[#F5F5F7]">4+ Featured</div>
            <div className="text-xs text-[#8B8B96]">Full-Stack Projects</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => scrollToElement('#about', -80)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 rounded-full bg-[#12121A]/80 border border-[#1F1F2B] text-[#8B8B96] hover:text-[#F5F5F7] hover:border-purple-500/40 transition-colors"
        aria-label="Scroll to About section"
      >
        <ArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
};
