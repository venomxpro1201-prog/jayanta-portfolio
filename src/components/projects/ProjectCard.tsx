import React, { useRef, useState } from 'react';
import { ProjectItem } from '@/src/data/portfolioData';
import { Github, ExternalLink, Sparkles, Layers, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const imagesList = project.images && project.images.length > 0
    ? project.images
    : project.imageUrl
    ? [{ url: project.imageUrl, title: project.title }]
    : [];

  const currentImg = imagesList[activeImageIndex] || imagesList[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = (mouseX / width - 0.5) * 2;
    const yPct = (mouseY / height - 0.5) * 2;

    setRotateX(-yPct * 8);
    setRotateY(xPct * 8);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % imagesList.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + imagesList.length) % imagesList.length);
  };

  return (
    <>
      <div style={{ perspective: '1000px' }} className="h-full">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          animate={{
            rotateX: rotateX,
            rotateY: rotateY,
            scale: isHovered ? 1.01 : 1,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={`glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-full border transition-all duration-300 relative overflow-hidden group ${
            isHovered
              ? 'border-purple-500/60 shadow-2xl shadow-purple-500/15 bg-[#12121A]'
              : 'border-[#1F1F2B]'
          }`}
        >
          {/* Animated Gradient Glow Border effect */}
          <div
            className={`absolute inset-0 bg-gradient-to-tr ${project.imagePlaceholderGradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}
          />

          {/* Card Header & Visual Placeholder */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-pink-400 bg-pink-500/10 border border-pink-500/20 font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </span>
              )}
            </div>

            {/* Title & Subtitle */}
            <div className="mb-3">
              <h4 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">
                {project.title}
              </h4>
              <p className="text-xs text-purple-300/90 font-mono mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* Project Image Banner */}
            <div className={`w-full aspect-[16/9] rounded-xl mb-4 bg-gradient-to-br ${project.imagePlaceholderGradient} p-0.5 overflow-hidden relative group/banner`}>
              {currentImg ? (
                <div 
                  onClick={() => setIsImageModalOpen(true)}
                  className="w-full h-full bg-[#0A0A0F] rounded-[10px] overflow-hidden relative cursor-pointer group/img"
                  title="Click image to view gallery"
                >
                  <img
                    src={currentImg.url}
                    alt={currentImg.title || project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top sm:object-contain bg-black group-hover/img:scale-105 transition-transform duration-500"
                  />
                  {/* Title overlay badge */}
                  <div className="absolute top-2 left-2 z-10 px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/80 text-purple-300 border border-purple-500/30 backdrop-blur-md">
                    {currentImg.title || project.title}
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-[#0A0A0F]/80 backdrop-blur-md rounded-[10px] p-5 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between text-white/60 text-xs font-mono">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-purple-400" />
                      {project.stack[0]}
                    </span>
                    <span>{project.stack.length} Technologies</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight">
                      {project.title}
                    </h4>
                    <p className="text-xs text-purple-200/80 font-mono">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Decorative accent glow circle */}
                  <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-purple-500/20 rounded-full blur-xl group-hover/banner:scale-150 transition-transform duration-500" />
                </div>
              )}
            </div>

            {/* Project Description / Bullets */}
            {project.bullets && project.bullets.length > 0 ? (
              <ul className="space-y-1.5 mb-4 text-xs text-slate-300">
                {project.bullets.slice(0, 5).map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs sm:text-sm text-[#8B8B96] leading-relaxed mb-4">
                {project.description}
              </p>
            )}

            {/* Highlight Metric Cards */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mb-4">
                {project.highlights.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-center">
                    <div className="text-sm">{item.icon}</div>
                    <div className="font-bold text-[11px] text-white truncate">{item.title}</div>
                    <div className="text-[9px] text-slate-400 truncate">{item.subtitle}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stack Tech Tags & Action Links */}
          <div className="pt-4 border-t border-[#1F1F2B] space-y-3">
            {/* Tech stack pills (max 6) */}
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Core Tech Stack</span>
              <div className="flex flex-wrap gap-1">
                {project.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#1A1A26] border border-[#1F1F2B] text-[#F5F5F7] hover:-translate-y-0.5 transition-transform"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Integrations */}
            {project.integrations && project.integrations.length > 0 && (
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Integrations</span>
                <div className="flex flex-wrap gap-1">
                  {project.integrations.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/10 text-slate-300 hover:-translate-y-0.5 transition-transform"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#8B8B96] hover:text-[#F5F5F7] transition-colors"
              >
                <Github className="w-4 h-4 text-purple-400" />
                <span>Source Code</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-md shadow-purple-500/20 relative overflow-hidden group/btn"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 pointer-events-none" />
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-screen Lightbox Modal for Full Image */}
      <AnimatePresence>
        {isImageModalOpen && currentImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsImageModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl p-3 sm:p-6 flex flex-col items-center justify-center cursor-zoom-out"
          >
            <div 
              className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bar inside Modal */}
              <div className="w-full flex items-center justify-between mb-3 text-white">
                <div>
                  <h3 className="text-lg font-heading font-bold text-white flex items-center gap-2">
                    <span>{project.title}</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {activeImageIndex + 1} / {imagesList.length}
                    </span>
                  </h3>
                  <p className="text-xs text-purple-300 font-mono mt-0.5">{currentImg.title || project.subtitle}</p>
                </div>
                <button
                  onClick={() => setIsImageModalOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Close Full Preview"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Main Modal Image Container with Navigation Arrows */}
              <div className="relative w-full overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-black flex items-center justify-center min-h-[300px]">
                {imagesList.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 z-20 p-2.5 rounded-full bg-black/70 hover:bg-purple-600/90 text-white border border-white/20 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                      title="Previous Image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 z-20 p-2.5 rounded-full bg-black/70 hover:bg-purple-600/90 text-white border border-white/20 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                      title="Next Image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                <img
                  src={currentImg.url}
                  alt={currentImg.title || project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              </div>

              {/* Bottom Thumbnail Bar in Modal */}
              {imagesList.length > 1 && (
                <div className="flex items-center gap-2 mt-4 overflow-x-auto p-1 max-w-full">
                  {imagesList.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative rounded-lg overflow-hidden border transition-all h-12 w-20 shrink-0 cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-purple-500 ring-2 ring-purple-500/50 scale-105'
                          : 'border-white/20 opacity-50 hover:opacity-100'
                      }`}
                      title={img.title}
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
