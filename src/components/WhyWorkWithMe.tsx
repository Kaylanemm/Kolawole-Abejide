import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  MousePointerClick, 
  PhoneCall, 
  Smartphone, 
  Search, 
  Award,
  XCircle,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface WhyWorkWithMeProps {
  onStartProject: () => void;
}

export const WhyWorkWithMe: React.FC<WhyWorkWithMeProps> = ({ onStartProject }) => {
  const pillars = [
    {
      icon: <Award className="w-5 h-5 text-cyan-400" />,
      title: 'Build Immediate Credibility',
      desc: 'Position your business as the premium market leader from the exact micro-second a prospective client lands.'
    },
    {
      icon: <Clock className="w-5 h-5 text-sky-400" />,
      title: 'Communicate Value in 3 Seconds',
      desc: 'Laser-sharp headlines and visual hierarchy ensure visitors instantly understand what you do and why they should choose you.'
    },
    {
      icon: <Sparkles className="w-5 h-5 text-indigo-400" />,
      title: 'Make Your Brand Memorable',
      desc: 'Distinctive custom typography, kinetic depth, and bespoke styling that sticks in a client’s memory over generic templates.'
    },
    {
      icon: <MousePointerClick className="w-5 h-5 text-purple-400" />,
      title: 'Guide Visitors Toward Action',
      desc: 'Psychologically structured visual paths and high-contrast CTA placements engineered to guide eye-movement.'
    },
    {
      icon: <PhoneCall className="w-5 h-5 text-emerald-400" />,
      title: 'Generate Predictable Enquiries',
      desc: 'Friction-free intake forms and instant quote tools that turn passive traffic into qualified sales opportunities.'
    },
    {
      icon: <Smartphone className="w-5 h-5 text-teal-400" />,
      title: 'Flawless Mobile Experience',
      desc: 'Over 70% of buyers browse on mobile. We design thumb-friendly, native app-grade interfaces for all screens.'
    },
    {
      icon: <Search className="w-5 h-5 text-amber-400" />,
      title: 'Engineered for Search Engines',
      desc: 'Semantic HTML5, lightning-fast Core Web Vitals, and JSON-LD schema so Google loves indexing your platform.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-rose-400" />,
      title: 'Flawless First Impression',
      desc: 'Never suffer the embarrassment of an outdated site. Command high-ticket pricing with pride.'
    }
  ];

  return (
    <section id="why-work-with-me" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            STRATEGIC POSITIONING
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
            Your Website Should Do More Than <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Look Good.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Most designers build pretty digital brochures. Kolawole combines high-end visual luxury, consumer behavior psychology, and conversion architecture to create a 24/7 revenue engine for your brand.
          </p>
        </div>

        {/* Comparison Section: Amateur Template vs Kolawole Engine */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Box 1: The Generic Template */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#12141d]/60 border border-rose-500/20 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">The Generic Template Trap</h3>
                <p className="text-xs text-slate-400">What amateur builders deliver</p>
              </div>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0 mt-0.5">✕</span>
                <span>Cookie-cutter designs that look identical to 50 other competitors.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0 mt-0.5">✕</span>
                <span>Bloated plugins causing slow 4+ second load times and high bounce rates.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0 mt-0.5">✕</span>
                <span>Confusing navigation with buried contact forms that lose prospective clients.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold shrink-0 mt-0.5">✕</span>
                <span>Broken mobile layouts that force users to pinch, zoom, and struggle.</span>
              </li>
            </ul>
          </div>

          {/* Box 2: Kolawole's Custom Conversion Engine */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#121727]/90 to-[#0e111d]/90 border border-cyan-500/40 space-y-5 shadow-xl shadow-cyan-950/40 relative">
            <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-bold text-[10px] uppercase tracking-wider">
              The Kolawole Standard
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">Custom Strategic Conversion Engine</h3>
                <p className="text-xs text-cyan-300">Engineered for prestige and ROI</p>
              </div>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-bold shrink-0 mt-0.5">✓</span>
                <span>Bespoke 3D & kinetic visual identity that positions you as the premium choice.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-bold shrink-0 mt-0.5">✓</span>
                <span>Sub-1.2s load speeds with 99/100 Core Web Vitals to maximize search ranking.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-bold shrink-0 mt-0.5">✓</span>
                <span>Frictionless, psychologically engineered booking funnels and quote calculators.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-bold shrink-0 mt-0.5">✓</span>
                <span>App-grade mobile responsiveness tailored for rapid thumb navigation.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 8 Core Strategic Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-5 rounded-2xl bg-[#10121b]/80 border border-white/[0.07] hover:border-cyan-500/30 transition-all duration-300 space-y-3 hover:translate-y-[-2px]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                {pillar.icon}
              </div>
              <h4 className="font-display font-bold text-sm sm:text-base text-white">
                {pillar.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mini CTA */}
        <div className="text-center pt-4">
          <button
            id="why-work-cta-btn"
            onClick={onStartProject}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-cyan-500/20 border border-white/[0.1] hover:border-cyan-500/40 text-slate-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
          >
            <span>Let's Discuss Your Project Goals</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        </div>
      </div>
    </section>
  );
};
