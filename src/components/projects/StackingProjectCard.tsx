import React, { useRef } from 'react';
import { ProjectItem } from '@/src/data/portfolioData';
import { ExternalLink, Github, Sparkles, CheckCircle2, Cpu, Maximize2, Layers } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

interface StackingProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onOpenGallery: (project: ProjectItem, imageIndex: number) => void;
  onSelectProject?: (project: ProjectItem) => void;
}

export const StackingProjectCard: React.FC<StackingProjectCardProps> = ({
  project,
  index,
  totalCards,
  onOpenGallery,
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Framer Motion scroll tracking for sticky card scaling effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const formattedNumber = String(index + 1).padStart(2, '0');

  // Images
  const leftTop = project.leftTopImage || project.imageUrl || project.images?.[1]?.url || project.images?.[0]?.url || '/images/jobhunter-scraper.jpg';
  const leftBottom = project.leftBottomImage || project.images?.[2]?.url || project.imageUrl || '/images/jobhunter-tailor.jpg';
  const rightTall = project.rightTallImage || project.imageUrl || project.images?.[0]?.url || '/images/jobhunter-dashboard.jpg';

  // Core stack (max 6)
  const coreStack = project.stack.slice(0, 6);
  // Integrations section
  const integrations = project.integrations || [];
  // Feature Bullets (max 5)
  const bullets = project.bullets && project.bullets.length > 0
    ? project.bullets.slice(0, 5)
    : [
        "Crawls real-time vacancies with verified application links.",
        "Uses AI to evaluate resume ATS compatibility score.",
        "Generates tailored resumes and personalized cover letters.",
        "Logs applications automatically into Google Sheets.",
        "Includes mock interview preparation & career assistant."
      ];

  // Highlight metric cards
  const highlights = project.highlights || [
    { icon: "🎯", title: "AI Powered", subtitle: "Real-time Job Matching" },
    { icon: "⚡", title: "ATS Optimized", subtitle: "Resume & Cover Letter Generation" },
    { icon: "🌐", title: "Live Search", subtitle: "Multiple Job Boards" }
  ];

  const handleCardClick = (e: React.MouseEvent) => {
    // If the user clicks an interactive link or photo expand, don't trigger full detail modal
    if ((e.target as HTMLElement).closest('a') || (e.target as HTMLElement).closest('.gallery-trigger')) {
      return;
    }
    if (onSelectProject) {
      onSelectProject(project);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[85vh] sm:min-h-[90vh] flex items-start justify-center mb-16 sm:mb-24 last:mb-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(75px + ${index * 68}px)`,
        }}
        onClick={handleCardClick}
        className="sticky w-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border-2 border-[#222232] hover:border-purple-500/50 bg-[#0A0A10] p-5 sm:p-7 md:p-8 shadow-2xl shadow-black/90 hover:shadow-[0_0_50px_rgba(168,85,247,0.15)] transition-all duration-300 group/card overflow-hidden cursor-pointer"
      >
        {/* Subtle ambient gradient backdrop inside card */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.imagePlaceholderGradient} opacity-[0.04] pointer-events-none rounded-[26px] sm:rounded-[34px] md:rounded-[42px]`} />

        {/* HEADER: Number, Category Tag, Title & Subtitle + View Details Action */}
        <div className="relative z-10 pb-4 border-b border-white/10 mb-5 sm:mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2.5">
              <span className="font-heading font-black text-xl sm:text-2xl text-purple-400 tracking-tight shrink-0 font-mono">
                #{formattedNumber}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 backdrop-blur-md">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-pink-300 bg-pink-500/10 border border-pink-500/20 font-semibold backdrop-blur-md">
                  <Sparkles className="w-3 h-3 text-pink-400" />
                  Featured Build
                </span>
              )}
            </div>

            {/* Quick Action Badge / Modal trigger hint */}
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject?.(project);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold text-purple-300 bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 transition-all"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full Details</span>
              </button>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-extrabold text-white tracking-tight group-hover/card:text-purple-200 transition-colors">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-purple-300/80 font-mono mt-0.5 tracking-wide">
                {project.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* MAIN TWO-COLUMN RECRUITER LAYOUT */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT SIDE: Recruiter Features, Highlights & Tech Badges */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            
            {/* FEATURE BULLETS (Max 5 concise 1-liners) */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                Core Capabilities
              </h4>
              <ul className="space-y-1.5">
                {bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-tight">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PROJECT HIGHLIGHT STATS CARDS */}
            <div>
              <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-purple-400 mb-2 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Project Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-purple-500/30 transition-all duration-300 group/metric backdrop-blur-md"
                  >
                    <div className="text-base mb-0.5">{item.icon}</div>
                    <div className="font-heading font-bold text-xs text-white group-hover/metric:text-purple-300 transition-colors">
                      {item.title}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5 leading-tight">
                      {item.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TECH STACK & INTEGRATIONS */}
            <div className="space-y-2.5 pt-1">
              <div>
                <span className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-wider block mb-1.5">
                  Core Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {coreStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-purple-950/40 border border-purple-500/30 text-purple-200 hover:border-purple-400 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {integrations.length > 0 && (
                <div>
                  <span className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-wider block mb-1.5">
                    Integrations
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {integrations.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] border border-white/10 text-slate-300 hover:border-white/30 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT SIDE: Large Screenshot Preview & Action Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-3.5">
            
            {/* LARGE SCREENSHOT PREVIEW */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                onOpenGallery(project, 0);
              }}
              className="gallery-trigger w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-white/10 hover:border-purple-500/60 transition-all duration-500 cursor-pointer relative group/img shadow-2xl bg-black/80"
              title="Click to expand high-resolution screenshots"
            >
              <img
                src={rightTall}
                alt={`${project.title} dashboard view`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top group-hover/img:scale-[1.03] transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover/img:opacity-90 transition-opacity" />

              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-xs font-mono text-white/90">
                <span className="px-2 py-0.5 rounded bg-black/70 border border-white/20 backdrop-blur-md text-[10px]">
                  📸 Interactive App Preview
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-600/80 hover:bg-purple-500 border border-purple-400/50 backdrop-blur-md text-[10px] font-bold text-white transition-colors">
                  Expand Gallery ↗
                </span>
              </div>
            </div>

            {/* COLLAGE THUMBNAILS ROW */}
            <div className="grid grid-cols-2 gap-2.5">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenGallery(project, 1);
                }}
                className="gallery-trigger h-18 sm:h-20 rounded-xl overflow-hidden border border-white/10 hover:border-purple-400/60 transition-all duration-300 cursor-pointer relative group/thumb bg-black"
              >
                <img
                  src={leftTop}
                  alt={`${project.title} thumbnail 1`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover/thumb:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] font-mono text-white bg-black/80 px-2 py-0.5 rounded border border-white/20">
                    View Feature
                  </span>
                </div>
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenGallery(project, 2);
                }}
                className="gallery-trigger h-18 sm:h-20 rounded-xl overflow-hidden border border-white/10 hover:border-purple-400/60 transition-all duration-300 cursor-pointer relative group/thumb bg-black"
              >
                <img
                  src={leftBottom}
                  alt={`${project.title} thumbnail 2`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover/thumb:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] font-mono text-white bg-black/80 px-2 py-0.5 rounded border border-white/20">
                    View Interface
                  </span>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 py-2.5 px-3 rounded-xl border border-white/20 hover:border-white/50 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs font-mono font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2 group/gh shadow-lg hover:-translate-y-0.5"
                title="View Source Code Repository"
              >
                <Github className="w-3.5 h-3.5 text-purple-400 group-hover/gh:rotate-12 transition-transform" />
                <span>Source Code</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center justify-center gap-2 group/demo shadow-xl shadow-purple-600/20 relative overflow-hidden hover:-translate-y-0.5"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover/demo:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/demo:translate-x-1 group-hover/demo:-translate-y-0.5" />
              </a>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
};
