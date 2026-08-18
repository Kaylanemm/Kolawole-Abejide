import React, { useState } from 'react';
import { Project } from '../types';
import { 
  X, 
  ArrowUpRight, 
  TrendingUp, 
  CheckCircle2, 
  Monitor, 
  Smartphone, 
  Sparkles, 
  Layers,
  Code,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onStartProject: (projectContext?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartProject
}) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        id="project-modal-backdrop"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          id="project-modal-content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c0e16] border border-white/[0.12] shadow-2xl shadow-cyan-950/40 p-5 sm:p-8 space-y-6 text-slate-200"
        >
          {/* Close button */}
          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/[0.1] text-slate-300 hover:text-white transition-all z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="space-y-3 pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-semibold uppercase px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-700/50 text-cyan-300">
                {project.industry}
              </span>
              <span className="text-xs font-mono text-slate-400 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
                Delivered in {project.year}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-display font-black text-white leading-tight">
              {project.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-medium max-w-2xl">
              {project.tagline}
            </p>
          </div>

          {/* Interactive Mockup Viewport */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-300">Interactive Preview Frame</span>
              </div>

              {/* Desktop vs Mobile switcher */}
              <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-xl border border-white/[0.08] text-xs">
                <button
                  id="modal-view-desktop-btn"
                  onClick={() => setViewMode('desktop')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                    viewMode === 'desktop'
                      ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop View</span>
                </button>
                <button
                  id="modal-view-mobile-btn"
                  onClick={() => setViewMode('mobile')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                    viewMode === 'mobile'
                      ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile View</span>
                </button>
              </div>
            </div>

            {/* Display Screen */}
            <div className="relative rounded-2xl bg-[#08090e] border border-white/[0.1] overflow-hidden p-2 sm:p-4 flex items-center justify-center min-h-[300px] sm:min-h-[380px]">
              {viewMode === 'desktop' ? (
                <div className="w-full rounded-xl overflow-hidden border border-white/[0.1] bg-[#0d0f17] shadow-xl">
                  {/* Browser Bar */}
                  <div className="px-3 py-2 bg-[#141724] border-b border-white/[0.08] flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="font-mono text-slate-300">
                      https://{project.id}.com
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono">SSL Encrypted</span>
                  </div>
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} Desktop Viewport`}
                    className="w-full max-h-[380px] object-cover"
                  />
                </div>
              ) : (
                <div className="w-64 sm:w-72 rounded-3xl overflow-hidden border-4 border-slate-700 bg-slate-900 shadow-2xl">
                  <div className="h-4 bg-slate-800 flex items-center justify-center">
                    <div className="w-12 h-2.5 bg-black rounded-full" />
                  </div>
                  <img
                    src={project.mobileImageUrl || project.imageUrl}
                    alt={`${project.title} Mobile Viewport`}
                    className="w-full max-h-[340px] object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Results Metric Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.results.map((result, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-col justify-center text-center space-y-1"
              >
                <div className="text-2xl sm:text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                  {result.value}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {result.label}
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Strategic Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
              <span className="text-xs font-mono uppercase text-rose-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                The Core Challenge
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
              <span className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Kolawole's Strategic Solution
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Services & Tech Stack */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Services Delivered & Architecture
            </div>
            <div className="flex flex-wrap gap-2">
              {project.servicesProvided.map((service, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-800/40 text-cyan-300 font-medium"
                >
                  ✓ {service}
                </span>
              ))}
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Want a high-converting website engineered with this level of detail?
            </div>

            <button
              id={`modal-hire-cta-${project.id}`}
              onClick={() => {
                onClose();
                onStartProject(`Project inspired by ${project.title} (${project.industry})`);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            >
              <span>Build a Similar Website</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
