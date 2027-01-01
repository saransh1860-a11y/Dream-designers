import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Sparkles } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface PortfolioProps {
  onRequestSimilar: (designStyle: string) => void;
}

export function Portfolio({ onRequestSimilar }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.categories.includes(activeCategory));

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-[#FAF8F5] text-[#161513]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E5DDD0]"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7D43] font-semibold">
              Selected Works &amp; Design Directions
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[#161513] text-balance">
              Curated Spatial Concepts.
            </h2>
          </div>

          {/* Animated Category Filter Tabs with layoutId */}
          <div
            className="flex flex-wrap items-center gap-1.5 bg-[#F2EDE4] border border-[#E5DDD0] p-1.5"
            role="tablist"
            aria-label="Filter portfolio works by style"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969] ${
                    isActive ? 'text-[#FAF8F5]' : 'text-[#4A453E] hover:text-[#161513]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-active-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#161513]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Editorial Masonry Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              // Create editorial rhythm across 12 columns on desktop
              const colSpanClass =
                index === 0 || index === 3
                  ? 'lg:col-span-7'
                  : index === 1 || index === 2
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} group`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left block bg-[#F2EDE4] border border-[#E5DDD0] hover:border-[#C6A969] transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
                  >
                    <div className={`w-full overflow-hidden ${project.aspectClass}`}>
                      <ArchitecturalImage
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full"
                        imgClassName={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                          project.imagePosition || 'object-center'
                        }`}
                      />
                    </div>

                    <div className="p-6 md:p-7">
                      <div className="flex items-center justify-between gap-4 text-xs text-[#6E675C]">
                        <span>{project.showcaseLabel}</span>
                        <span className="tabular-nums shrink-0">{project.area}</span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <h3 className="font-serif text-2xl md:text-[1.7rem] leading-snug font-medium text-[#161513] group-hover:text-[#9A7D43] transition-colors">
                          {project.title}
                        </h3>
                        <span className="mt-1 inline-flex items-center justify-center w-9 h-9 shrink-0 border border-[#E5DDD0] group-hover:border-[#C6A969] group-hover:bg-[#161513] group-hover:text-[#FAF8F5] transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm text-[#4A453E] leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#161513]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#161513] border border-[#E5DDD0] overflow-hidden my-auto"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-20 w-11 h-11 bg-[#161513] text-[#FAF8F5] hover:bg-[#C6A969] hover:text-[#161513] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Visual preview */}
                <div className="lg:col-span-7 bg-[#EAE2D3] min-h-[280px] sm:min-h-[380px] lg:min-h-[540px]">
                  <ArchitecturalImage
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full"
                    imgClassName={selectedProject.imagePosition || 'object-center'}
                    loading="eager"
                  />
                </div>

                {/* Editorial Notes & Materials Palette */}
                <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between bg-[#FAF8F5]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A7D43] font-medium tracking-wide">
                      <span>{selectedProject.showcaseLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{selectedProject.area}</span>
                    </div>

                    <h3
                      id="lightbox-title"
                      className="mt-3 font-serif text-3xl leading-tight font-medium text-[#161513]"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-[#6E675C]">
                      Concept Location: {selectedProject.location}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#E5DDD0]">
                      <p className="text-xs tracking-[0.16em] uppercase text-[#6E675C] font-semibold">
                        Design Direction Notes
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#433E38]">
                        {selectedProject.designNotes}
                      </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#E5DDD0]">
                      <p className="text-xs tracking-[0.16em] uppercase text-[#6E675C] font-semibold">
                        Curated Materials Palette
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#161513]">
                        {selectedProject.materials.map((mat) => (
                          <div
                            key={mat}
                            className="py-1.5 border-b border-[#E5DDD0]/80 flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 bg-[#C6A969] shrink-0" aria-hidden="true" />
                            <span>{mat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E5DDD0]">
                    <button
                      type="button"
                      onClick={() => {
                        const style = selectedProject.designStyleOption;
                        setSelectedProject(null);
                        onRequestSimilar(style);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#161513] text-[#FAF8F5] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#C6A969] hover:text-[#161513] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Request a Similar Design</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
