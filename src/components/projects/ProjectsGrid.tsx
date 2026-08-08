import React, { useState } from 'react';
import { SectionWrapper } from '@/src/components/shared/SectionWrapper';
import { PORTFOLIO_DATA, ProjectItem } from '@/src/data/portfolioData';
import { StackingProjectCard } from './StackingProjectCard';
import { ProjectDetailsModal } from './ProjectDetailsModal';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORIES = ['All', 'AI & Full Stack', 'Full Stack', 'Web App'];

export const ProjectsGrid: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Full Project Detail Modal state
  const [selectedDetailProject, setSelectedDetailProject] = useState<ProjectItem | null>(null);

  // Lightbox Modal state
  const [activeGallery, setActiveGallery] = useState<{
    project: ProjectItem;
    imageIndex: number;
  } | null>(null);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  const handleOpenGallery = (project: ProjectItem, imageIndex: number) => {
    setActiveGallery({ project, imageIndex });
  };

  const handleCloseGallery = () => {
    setActiveGallery(null);
  };

  const getGalleryImages = (project: ProjectItem) => {
    if (project.images && project.images.length > 0) {
      return project.images;
    }
    const fallbackList: { url: string; title: string }[] = [];
    if (project.rightTallImage) fallbackList.push({ url: project.rightTallImage, title: 'Main Project Preview' });
    if (project.leftTopImage) fallbackList.push({ url: project.leftTopImage, title: 'Feature Overview' });
    if (project.leftBottomImage) fallbackList.push({ url: project.leftBottomImage, title: 'Interface Detail' });
    if (project.imageUrl) fallbackList.push({ url: project.imageUrl, title: project.title });
    return fallbackList;
  };

  const currentGalleryImages = activeGallery ? getGalleryImages(activeGallery.project) : [];
  const currentImgObj = activeGallery ? currentGalleryImages[activeGallery.imageIndex] || currentGalleryImages[0] : null;

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!activeGallery) return;
    const total = currentGalleryImages.length;
    setActiveGallery({
      ...activeGallery,
      imageIndex: (activeGallery.imageIndex + 1) % total,
    });
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!activeGallery) return;
    const total = currentGalleryImages.length;
    setActiveGallery({
      ...activeGallery,
      imageIndex: (activeGallery.imageIndex - 1 + total) % total,
    });
  };

  return (
    <SectionWrapper
      id="projects"
      badge="Selected Works"
      sectionNumber="04"
      title="Featured Projects"
      subtitle="Interactive applications engineered with modern frontend, backend, and computer vision technologies."
    >
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-12 sm:mb-16">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-[#D7E2EA] text-[#0C0C0C] font-bold shadow-lg shadow-white/10 scale-105'
                : 'bg-[#12121A] text-[#8B8B96] hover:text-[#F5F5F7] border border-[#1F1F2B] hover:border-[#D7E2EA]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sticky Stacking Cards Container */}
      <div className="relative w-full space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full relative"
          >
            {filteredProjects.map((project, index) => (
              <StackingProjectCard
                key={project.id}
                project={project}
                index={index}
                totalCards={filteredProjects.length}
                onOpenGallery={handleOpenGallery}
                onSelectProject={setSelectedDetailProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full Project Details Modal */}
      <AnimatePresence>
        {selectedDetailProject && (
          <ProjectDetailsModal
            project={selectedDetailProject}
            onClose={() => setSelectedDetailProject(null)}
            onOpenGallery={handleOpenGallery}
          />
        )}
      </AnimatePresence>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {activeGallery && currentImgObj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseGallery}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl p-3 sm:p-6 flex flex-col items-center justify-center cursor-zoom-out"
          >
            <div
              className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bar inside Modal */}
              <div className="w-full flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <div>
                  <h3 className="text-lg font-heading font-bold text-white flex items-center gap-2">
                    <span>{activeGallery.project.title}</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {activeGallery.imageIndex + 1} / {currentGalleryImages.length}
                    </span>
                  </h3>
                  <p className="text-xs text-purple-300 font-mono mt-0.5">
                    {currentImgObj.title || activeGallery.project.subtitle}
                  </p>
                </div>

                <button
                  onClick={handleCloseGallery}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Close Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Modal Image Container with Navigation Arrows */}
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-black flex items-center justify-center min-h-[300px]">
                {currentGalleryImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 z-20 p-3 rounded-full bg-black/70 hover:bg-purple-600/90 text-white border border-white/20 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                      title="Previous Image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 z-20 p-3 rounded-full bg-black/70 hover:bg-purple-600/90 text-white border border-white/20 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                      title="Next Image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                <img
                  src={currentImgObj.url}
                  alt={currentImgObj.title || activeGallery.project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              </div>

              {/* Bottom Thumbnail Bar in Modal */}
              {currentGalleryImages.length > 1 && (
                <div className="flex items-center gap-2 mt-4 overflow-x-auto p-1 max-w-full scrollbar-none">
                  {currentGalleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveGallery({ ...activeGallery, imageIndex: idx })}
                      className={`relative rounded-lg overflow-hidden border transition-all h-12 w-20 shrink-0 cursor-pointer ${
                        activeGallery.imageIndex === idx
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
    </SectionWrapper>
  );
};
