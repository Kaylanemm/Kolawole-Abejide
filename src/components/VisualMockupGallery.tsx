import React, { useState } from 'react';
import { Monitor, Smartphone, Layers, ArrowUpRight, Sparkles, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/projects';
import { Project } from '../types';

interface VisualMockupGalleryProps {
  onSelectProject: (project: Project) => void;
}

export const VisualMockupGallery: React.FC<VisualMockupGalleryProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'desktop' | 'mobile'>('all');

  const categories = ['All', 'Photography', 'Automotive & Detailing', 'Cleaning Services', 'Beauty & Wellness', 'Food & Hospitality', 'Professional Services'];

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.industry === activeCategory;
  });

  return (
    <section id="mockup-gallery-section" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-sky-900/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
              <Layers className="w-3.5 h-3.5" />
              INTERACTIVE DEVICE LAB & GALLERY
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
              Design Systems in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300">Action.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Explore how our web design architecture translates across high-resolution desktop displays, tablets, and mobile screens.
            </p>
          </div>

          {/* Device Filter Controls */}
          <div className="flex items-center gap-1.5 bg-white/[0.04] p-1.5 rounded-2xl border border-white/[0.08] text-xs self-start md:self-auto">
            <button
              id="gallery-filter-all"
              onClick={() => setDeviceFilter('all')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                deviceFilter === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Unified View
            </button>
            <button
              id="gallery-filter-desktop"
              onClick={() => setDeviceFilter('desktop')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                deviceFilter === 'desktop'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              id="gallery-filter-mobile"
              onClick={() => setDeviceFilter('mobile')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                deviceFilter === 'mobile'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        {/* Industry Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`category-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-white/[0.03] text-slate-400 border border-white/[0.06] hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl bg-[#0f111a] border border-white/[0.08] hover:border-cyan-500/40 p-3 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/20 flex flex-col justify-between"
              >
                {/* Mockup Frame based on Device Filter */}
                <div className="relative rounded-2xl overflow-hidden bg-[#07080d] aspect-[16/11] flex items-center justify-center p-2">
                  {deviceFilter === 'mobile' ? (
                    /* Mobile Frame Mockup */
                    <div className="w-44 rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-950 shadow-2xl relative">
                      <div className="h-3 bg-slate-800 flex items-center justify-center">
                        <div className="w-8 h-1.5 bg-black rounded-full" />
                      </div>
                      <img
                        src={project.mobileImageUrl || project.imageUrl}
                        alt={`${project.title} mobile frame`}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  ) : (
                    /* Desktop Browser Frame Mockup */
                    <div className="w-full h-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0c0e16] flex flex-col">
                      <div className="px-2.5 py-1.5 bg-[#141724] border-b border-white/[0.06] flex items-center justify-between text-[10px] text-slate-400">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="font-mono truncate max-w-[120px]">
                          {project.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.com
                        </span>
                        <span className="text-cyan-400">● 4K</span>
                      </div>
                      <div className="relative flex-1 overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} desktop preview`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />
                      </div>
                    </div>
                  )}

                  {/* Hover Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-xs flex items-center justify-center p-4">
                    <button
                      id={`gallery-view-btn-${project.id}`}
                      onClick={() => onSelectProject(project)}
                      className="px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 text-[#07090e] font-display font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transform scale-95 group-hover:scale-100 transition-transform"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Mockup</span>
                    </button>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="p-3 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h4>
                    <span className="text-[11px] font-mono text-slate-400">
                      {project.industry}
                    </span>
                  </div>

                  <button
                    id={`gallery-card-arrow-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    className="p-2 rounded-xl bg-white/[0.04] group-hover:bg-cyan-500/20 text-slate-400 group-hover:text-cyan-300 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
