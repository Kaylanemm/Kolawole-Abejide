import React, { useState } from 'react';
import { Search, PenTool, Code2, Rocket, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ProcessTimelineProps {
  onStartProject: () => void;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onStartProject }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      number: '01',
      title: 'Discover',
      tagline: 'Strategy, audience psychology, and business requirements',
      icon: <Search className="w-6 h-6 text-cyan-400" />,
      description: 'We dive deep into your business model, customer pain points, competitors, and revenue goals. We uncover exactly what makes your offer irresistible and architect a conversion funnel blueprint tailored to your audience.',
      deliverables: [
        'Client & Competitor Deep-Dive Discovery',
        'Customer Journey & Site Architecture Map',
        'Conversion Strategy & Content Blueprint',
        'Technical Requirements & Tech Stack Selection'
      ],
      timeline: 'Days 1 – 4'
    },
    {
      number: '02',
      title: 'Design',
      tagline: 'Visual luxury, wireframing, and interactive UI/UX prototyping',
      icon: <PenTool className="w-6 h-6 text-sky-400" />,
      description: 'We translate strategy into bespoke, high-fidelity visual interfaces. You get an interactive Figma prototype complete with kinetic typography, custom 3D accents, and conversion triggers before a single line of code is written.',
      deliverables: [
        'High-Fidelity Wireframes & Style Guide',
        'Interactive Figma Clickable Prototype',
        'Micro-Interaction & Motion Choreography',
        'Collaborative Review & Revision Rounds'
      ],
      timeline: 'Days 5 – 12'
    },
    {
      number: '03',
      title: 'Build',
      tagline: 'Clean responsive code, custom interactions, and speed optimization',
      icon: <Code2 className="w-6 h-6 text-indigo-400" />,
      description: 'We turn approved designs into blistering fast, responsive code. Zero bloated plugins, zero clumsy layout shifts. Every breakpoint is tested across iPhones, iPads, Androids, and 4K displays.',
      deliverables: [
        'Mobile-First Component Implementation',
        'Custom Interactive Tools & Lead Capture Funnels',
        'Sub-1.2s Core Web Vitals Optimization',
        'Technical SEO & Structured Schema Data'
      ],
      timeline: 'Days 13 – 20'
    },
    {
      number: '04',
      title: 'Launch',
      tagline: 'Quality assurance, analytics tracking, and go-live deployment',
      icon: <Rocket className="w-6 h-6 text-emerald-400" />,
      description: 'We conduct rigorous cross-browser testing, configure SSL certificates, hook up lead-tracking pixels and CRM notifications, and deploy your site with zero downtime. Plus, 14 days of dedicated post-launch support.',
      deliverables: [
        'Domain DNS & SSL Certificate Setup',
        'Analytics, Google Search Console & Meta Pixel Setup',
        'Personalized Video CMS Walkthrough Tutorial',
        '14-Day Post-Launch Hypercare Support'
      ],
      timeline: 'Days 21 – 24'
    }
  ];

  return (
    <section id="process-section" className="py-24 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            PROVEN 4-STEP METHODOLOGY
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
            How We Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Digital Flagship.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            A seamless, transparent process designed to eliminate guesswork, deliver on time, and build a website that consistently generates results.
          </p>
        </div>

        {/* Interactive Step Switcher Tabs (Desktop / Mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {steps.map((step, idx) => (
            <button
              key={step.number}
              id={`process-tab-${idx}`}
              onClick={() => setActiveStep(idx)}
              className={`p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                activeStep === idx
                  ? 'bg-gradient-to-b from-[#141828] to-[#0e101a] border-cyan-500/50 shadow-xl shadow-cyan-950/30'
                  : 'bg-[#10121b]/60 border-white/[0.06] hover:border-white/[0.15] opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-3">
                <span className="font-mono text-2xl font-black text-slate-500 group-hover:text-cyan-400">
                  {step.number}
                </span>
                <div className={`p-2 rounded-xl ${activeStep === idx ? 'bg-cyan-500/20 text-cyan-300' : 'bg-white/[0.04] text-slate-400'}`}>
                  {step.icon}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  {step.title}
                </h3>
                <span className="text-xs font-mono text-cyan-400">
                  {step.timeline}
                </span>
              </div>

              {activeStep === idx && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500" />
              )}
            </button>
          ))}
        </div>

        {/* Active Step Detailed Card */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl bg-[#0f111a] border border-white/[0.1] p-6 sm:p-10 shadow-2xl space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-cyan-400 font-bold px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40">
                  PHASE {steps[activeStep].number}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Estimated Timing: {steps[activeStep].timeline}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                {steps[activeStep].title} — <span className="text-slate-400 text-lg sm:text-2xl font-normal">{steps[activeStep].tagline}</span>
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                What Happens in this Stage:
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {steps[activeStep].description}
              </p>
            </div>

            <div className="lg:col-span-5 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3">
              <h4 className="text-xs font-mono uppercase text-cyan-300 font-bold tracking-wider">
                Concrete Deliverables:
              </h4>
              <ul className="space-y-2.5">
                {steps[activeStep].deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Trigger */}
          <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              Ready to embark on Phase 01 for your brand?
            </div>
            <button
              id="process-start-cta"
              onClick={onStartProject}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-[#07090e] font-display font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            >
              <span>Kick Off Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
