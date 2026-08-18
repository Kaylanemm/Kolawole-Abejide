import React from 'react';
import { Project } from '../types';
import { ArrowUpRight, Sparkles, TrendingUp, Layers, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index }) => {
  return (
    <motion.div
      id={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-3xl bg-[#10121b]/80 border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-500 overflow-hidden flex flex-col justify-between hover:shadow-[0_20px_60px_-15px_rgba(56,189,248,0.15)]"
    >
      {/* Top Media Showcase Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#090b11]">
        {/* Subtle Gradient Glow */}
        <div 
          className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at 50% 20%, ${project.accentColor}, transparent 70%)` }}
        />

        <img
          src={project.imageUrl}
          alt={`${project.title} - ${project.industry} Website Designed by Kolawole`}
          loading="lazy"
          className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Browser Top Floating Bar on image */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-full bg-[#08090d]/80 backdrop-blur-md border border-white/[0.1] text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            <span className="font-mono text-slate-400 ml-1 truncate max-w-[130px] sm:max-w-[200px]">
              {project.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.com
            </span>
          </div>

          <span className="text-[10px] font-semibold text-cyan-300 px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-800/40">
            {project.year}
          </span>
        </div>

        {/* Results Tag Floating in Card */}
        {project.results && project.results.length > 0 && (
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <div className="px-3 py-1 rounded-full bg-[#08090d]/90 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow-lg">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>{project.results[0].value} {project.results[0].label}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 font-mono">
              {project.industry}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">
              Verified Client
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </div>

        {/* Services tags */}
        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-1.5">
            {project.servicesProvided.map((service, i) => (
              <span
                key={i}
                className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-slate-300 font-medium"
              >
                {service}
              </span>
            ))}
          </div>

          <button
            id={`view-project-btn-${project.id}`}
            onClick={() => onSelect(project)}
            className="w-full py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-sky-500/20 border border-white/[0.08] hover:border-cyan-500/40 text-slate-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-md"
          >
            <span>View Case Study & Live Mockup</span>
            <ArrowUpRight className="w-4 h-4 text-cyan-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
