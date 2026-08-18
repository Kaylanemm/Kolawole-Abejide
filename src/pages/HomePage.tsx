import React, { useState } from 'react';
import { PageId, Project, Service } from '../types';
import { Hero3DVisual } from '../components/Hero3DVisual';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { ServiceCard } from '../components/ServiceCard';
import { WhyWorkWithMe } from '../components/WhyWorkWithMe';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { VisualMockupGallery } from '../components/VisualMockupGallery';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectQuoteCalculator } from '../components/ProjectQuoteCalculator';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { 
  ArrowUpRight, 
  Sparkles, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  ArrowRight,
  CheckCircle2,
  Layers,
  ChevronRight,
  Flame,
  Award,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenProjectModal: (project: Project) => void;
  onApplyScopeToContact: (scopeSummary: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenProjectModal,
  onApplyScopeToContact
}) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div id="home-page-root" className="min-h-screen space-y-0">
      {/* =========================================================================
          HERO SECTION (High-Impact 3D Kinetic Canvas)
      ========================================================================= */}
      <section id="hero-section" className="relative pt-32 sm:pt-40 pb-20 md:pb-28 overflow-hidden">
        {/* Background Gradients & Noise Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-10" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-cyan-600/15 via-sky-500/10 to-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Status Pill */}
          <div className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121626]/90 border border-cyan-500/30 text-xs text-slate-300 shadow-lg shadow-cyan-950/40 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono text-cyan-300 font-medium">Kolawole Studio</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">Accepting Q1 & Q2 Design Projects</span>
            </motion.div>
          </div>

          {/* Main Headline & Supporting Copy */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-white leading-[1.1] tracking-tight"
            >
              Websites That Make Your Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400">Impossible to Ignore.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
            >
              High-converting, modern websites designed to turn attention into trust, and visitors into customers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <button
                id="hero-primary-cta"
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={() => {
                  const element = document.getElementById('featured-projects-section');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] text-slate-200 hover:text-white font-display font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <span>View My Work</span>
                <Layers className="w-4 h-4 text-cyan-400" />
              </button>
            </motion.div>

            {/* Small trust statement */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2 text-xs font-mono text-slate-400 tracking-wider uppercase flex items-center justify-center gap-3"
            >
              <span>Web Design</span>
              <span>•</span>
              <span>UI/UX</span>
              <span>•</span>
              <span className="text-cyan-400 font-semibold">Conversion-Focused Design</span>
            </motion.div>
          </div>

          {/* Interactive 3D Mockup Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="pt-4"
          >
            <Hero3DVisual />
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SOCIAL PROOF / TRUST SECTION
      ========================================================================= */}
      <section id="trust-indicators-section" className="py-14 border-y border-white/[0.08] bg-[#090b12] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-2xl sm:text-4xl font-display font-black text-white">99/100</span>
                <Zap className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="text-xs text-slate-400 uppercase font-mono">Google PageSpeed Score</div>
            </div>

            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-2xl sm:text-4xl font-display font-black text-emerald-400">+185%</span>
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-xs text-slate-400 uppercase font-mono">Average Inbound Lead Lift</div>
            </div>

            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-2xl sm:text-4xl font-display font-black text-white">100%</span>
                <Smartphone className="w-5 h-5 text-sky-400" />
              </div>
              <div className="text-xs text-slate-400 uppercase font-mono">Mobile-First Optimization</div>
            </div>

            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-2xl sm:text-4xl font-display font-black text-white">&lt; 12h</span>
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="text-xs text-slate-400 uppercase font-mono">Client Support Response</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURED PROJECTS SHOWCASE
      ========================================================================= */}
      <section id="featured-projects-section" className="py-24 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                PORTFOLIO & CASE STUDIES
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
                Websites I've <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-300">Designed.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Every project is designed around one goal: creating an experience that looks exceptional and helps the business grow.
              </p>
            </div>

            <button
              id="view-all-projects-btn"
              onClick={() => onNavigate('work')}
              className="self-start md:self-auto px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>

          {/* Projects 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={onOpenProjectModal}
              />
            ))}
          </div>

          {/* Project replacement guide callout */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center text-xs text-slate-500 max-w-2xl mx-auto">
            * Realistic placeholder case studies representing Photography, Cleaning Services, Beauty, Automotive, Food, and Professional Services. Easily replaceable with your direct live projects.
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICES SECTION
      ========================================================================= */}
      <section id="services-section" className="py-24 relative overflow-hidden bg-[#090a10]">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
              HIGH-IMPACT CAPABILITIES
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
              Everything Your Website Needs to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Win Online.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
              We specialize in custom web design engineered around your brand identity, target buyers, and revenue conversion funnels.
            </p>
          </div>

          {/* Services 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                onSelectService={(svc) => {
                  onNavigate('contact');
                }}
              />
            ))}
          </div>

          {/* CTA beneath services */}
          <div className="text-center pt-6">
            <button
              id="services-cta-button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
            >
              <span>Let's Build Your Website</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY WORK WITH ME SECTION
      ========================================================================= */}
      <WhyWorkWithMe onStartProject={() => onNavigate('contact')} />

      {/* =========================================================================
          INTERACTIVE SCOPE & QUOTE ESTIMATOR
      ========================================================================= */}
      <ProjectQuoteCalculator onApplyScopeToContact={onApplyScopeToContact} />

      {/* =========================================================================
          PROCESS SECTION (4-Step Timeline)
      ========================================================================= */}
      <ProcessTimeline onStartProject={() => onNavigate('contact')} />

      {/* =========================================================================
          TESTIMONIALS SECTION
      ========================================================================= */}
      <TestimonialsSection />

      {/* =========================================================================
          VISUAL MOCKUP GALLERY
      ========================================================================= */}
      <VisualMockupGallery onSelectProject={onOpenProjectModal} />

      {/* =========================================================================
          FAQ SECTION
      ========================================================================= */}
      <FaqAccordion onAskQuestion={() => onNavigate('contact')} />

      {/* =========================================================================
          FINAL HIGH-CONVERTING HERO CTA
      ========================================================================= */}
      <section id="final-cta-section" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#08090e] via-[#0f1424] to-[#08090e]">
        {/* Kinetic 3D Glow Canvas */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/20 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            LET'S MAKE AN IMPACT
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-tight">
            Ready for a Website That <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Actually Works for Your Business?</span>
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Let's turn your idea into a website that looks incredible, builds trust and converts visitors into customers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              id="final-cta-primary-btn"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-sm uppercase tracking-wider shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              id="final-cta-secondary-btn"
              onClick={() => {
                const el = document.getElementById('project-calculator-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white font-display font-semibold text-sm transition-all"
            >
              Get a Quote Estimate
            </button>
          </div>

          <div className="pt-4 text-xs font-mono text-slate-400 flex items-center justify-center gap-4">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Direct Communication
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              100% Bespoke Code
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Zero Bloatware
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
