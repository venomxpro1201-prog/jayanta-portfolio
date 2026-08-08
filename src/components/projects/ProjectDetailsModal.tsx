import React, { useState } from 'react';
import { ProjectItem } from '@/src/data/portfolioData';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectDetailsModalProps {
  project: ProjectItem;
  onClose: () => void;
  onOpenGallery: (project: ProjectItem, imageIndex: number) => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  project,
  onClose,
  onOpenGallery,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Images list
  const galleryImages = (project.images && project.images.length > 0)
    ? project.images
    : [
        { url: project.imageUrl || '/images/jobhunter-dashboard.jpg', title: 'Main Dashboard View' },
        { url: project.leftTopImage || '/images/jobhunter-scraper.jpg', title: 'Feature Module' },
        { url: project.leftBottomImage || '/images/jobhunter-tailor.jpg', title: 'Interface Detail' },
      ];

  const currentImg = galleryImages[selectedImageIndex] || galleryImages[0];

  const coreStack = project.stack.slice(0, 8);
  const integrations = project.integrations || [];
  const bullets = project.bullets && project.bullets.length > 0
    ? project.bullets
    : [
        "Crawls real-time vacancies with verified application links.",
        "Uses AI to evaluate resume ATS compatibility score.",
        "Generates tailored resumes and personalized cover letters.",
        "Logs applications automatically into Google Sheets.",
        "Includes mock interview preparation & career assistant."
      ];

  const highlights = project.highlights || [
    { icon: "🎯", title: "AI Powered", subtitle: "Real-time Job Matching" },
    { icon: "⚡", title: "ATS Optimized", subtitle: "Resume & Cover Letter Generation" },
    { icon: "🌐", title: "Live Search", subtitle: "Multiple Job Boards" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl p-3 sm:p-6 overflow-y-auto flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full bg-[#0D0D14] border-2 border-purple-500/30 rounded-[28px] sm:rounded-[36px] p-5 sm:p-8 shadow-2xl shadow-purple-950/40 my-auto overflow-hidden"
      >
        {/* Background ambient glow */}
        <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${project.imagePlaceholderGradient} opacity-10 blur-3xl pointer-events-none`} />

        {/* TOP BAR: Category, Status, Close Button */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-pink-300 bg-pink-500/15 border border-pink-500/30 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                Featured Project
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live & Verified
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-purple-600/30 hover:border-purple-500/50 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer shrink-0"
            title="Close Details Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TITLE & SUBTITLE */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-white tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-purple-300 font-mono mt-1">
            {project.subtitle}
          </p>
        </div>

        {/* TOP ACTION BUTTONS */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-purple-600/30 inline-flex items-center gap-2 group relative overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            <span>Launch Live Application</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl border border-white/20 hover:border-purple-400 bg-white/[0.05] hover:bg-white/[0.1] text-white font-mono font-semibold text-xs transition-all inline-flex items-center gap-2"
          >
            <Github className="w-4 h-4 text-purple-400" />
            <span>View GitHub Repository</span>
          </a>
        </div>

        {/* MAIN IMAGE DISPLAY WITH THUMBNAIL SELECTOR */}
        <div className="mb-8 space-y-3">
          <div
            onClick={() => onOpenGallery(project, selectedImageIndex)}
            className="w-full aspect-[16/9] rounded-2xl overflow-hidden border-2 border-white/10 hover:border-purple-500/60 transition-all duration-300 cursor-zoom-in relative group/mainImg bg-black"
          >
            <img
              src={currentImg.url}
              alt={currentImg.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top group-hover/mainImg:scale-[1.02] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
              <span className="px-3 py-1 rounded bg-black/70 border border-white/20 backdrop-blur-md">
                📸 {currentImg.title || 'App Preview'}
              </span>
              <span className="px-3 py-1 rounded bg-purple-600/80 border border-purple-400/50 backdrop-blur-md font-bold text-[11px]">
                Click for Fullscreen Zoom ↗
              </span>
            </div>
          </div>

          {/* THUMBNAILS SWITCHER */}
          {galleryImages.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto p-1">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all h-16 w-28 shrink-0 cursor-pointer ${
                    selectedImageIndex === idx
                      ? 'border-purple-500 ring-2 ring-purple-500/50 scale-105'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* HIGHLIGHT METRIC CARDS */}
        <div className="mb-8">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-purple-400 mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            Project Impact Highlights
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all"
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="font-heading font-bold text-sm text-white">{item.title}</div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">{item.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CORE CAPABILITIES & BULLETS */}
        <div className="mb-8 space-y-3">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            Core Capabilities
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-snug p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FULL DESCRIPTION PARAGRAPH */}
        <div className="mb-8">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-purple-400 mb-2">
            Project Summary & Architecture
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-2xl border border-white/5">
            {project.description}
          </p>
        </div>

        {/* TECH STACK & INTEGRATIONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/10">
          <div>
            <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Core Tech Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {coreStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-purple-950/60 border border-purple-500/40 text-purple-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {integrations.length > 0 && (
            <div>
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                APIs & Integrations
              </span>
              <div className="flex flex-wrap gap-1.5">
                {integrations.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.05] border border-white/10 text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

      </motion.div>
    </motion.div>
  );
};
