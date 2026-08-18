import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  Layers, 
  Zap, 
  Clock, 
  CheckCircle2, 
  Calculator,
  RotateCcw
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectQuoteCalculatorProps {
  onApplyScopeToContact: (scopeSummary: {
    projectType: string;
    pages: string;
    features: string[];
    timeline: string;
    summaryText: string;
  }) => void;
}

export const ProjectQuoteCalculator: React.FC<ProjectQuoteCalculatorProps> = ({
  onApplyScopeToContact
}) => {
  const [projectType, setProjectType] = useState<string>('Full Custom Website');
  const [pageCount, setPageCount] = useState<string>('4 - 7 Strategic Pages');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'High-Converting Booking Funnel',
    'Core SEO & Schema Markup'
  ]);
  const [timeline, setTimeline] = useState<string>('Standard (2-3 Weeks)');

  const projectTypes = [
    { id: 'Full Custom Website', label: 'Full Brand Website', desc: 'Bespoke design for established businesses & brands' },
    { id: 'Website Redesign', label: 'Website Redesign', desc: 'Transform outdated site into a modern conversion engine' },
    { id: 'Landing Page', label: 'High-Converting Landing Page', desc: 'Single-page conversion funnel for ads or launches' },
    { id: 'E-commerce Store', label: 'E-commerce Storefront', desc: 'Online store with checkout & inventory flow' }
  ];

  const pageOptions = [
    { id: '1 - 3 Core Pages', label: '1 - 3 Pages', desc: 'Single landing or compact showcase' },
    { id: '4 - 7 Strategic Pages', label: '4 - 7 Pages', desc: 'Standard business flagship layout' },
    { id: '8 - 15+ Pages', label: '8 - 15+ Pages', desc: 'Comprehensive multi-service portal' }
  ];

  const featureOptions = [
    { id: 'High-Converting Booking Funnel', label: 'Booking & Scheduling Funnel' },
    { id: 'Custom Interactive Calculator', label: 'Interactive Quote/Price Calculator' },
    { id: 'Sub-1.2s PageSpeed & 3D Polish', label: '3D Kinetic Motion & Sub-1.2s Speed' },
    { id: 'Core SEO & Schema Markup', label: 'Core SEO & JSON-LD Schema' },
    { id: 'Persuasive Copywriting Support', label: 'Persuasive Copywriting Framework' },
    { id: 'CMS Self-Management Portal', label: 'Easy Self-Update CMS Training' }
  ];

  const timelineOptions = [
    { id: 'Fast-Track (7-14 Days)', label: 'Fast-Track (7 - 14 Days)', badge: 'Urgent' },
    { id: 'Standard (2-3 Weeks)', label: 'Standard (2 - 3 Weeks)', badge: 'Recommended' },
    { id: 'Flexible (1-2 Months)', label: 'Flexible (1 - 2 Months)', badge: 'Standard' }
  ];

  const toggleFeature = (featureId: string) => {
    if (selectedFeatures.includes(featureId)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== featureId));
    } else {
      setSelectedFeatures([...selectedFeatures, featureId]);
    }
  };

  const handleTransferToContact = () => {
    const summaryText = `[Project Brief Estimate]\n- Type: ${projectType}\n- Pages: ${pageCount}\n- Timeline: ${timeline}\n- Key Features: ${selectedFeatures.join(', ')}`;
    onApplyScopeToContact({
      projectType,
      pages: pageCount,
      features: selectedFeatures,
      timeline,
      summaryText
    });
  };

  return (
    <section id="project-calculator-section" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-cyan-900/15 via-indigo-900/15 to-purple-900/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            <Calculator className="w-3.5 h-3.5" />
            INTERACTIVE SCOPE ESTIMATOR
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
            Estimate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Website Scope.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400">
            Select your requirements to configure your project scope, review the recommended roadmap, and transfer the brief straight into our inquiry form.
          </p>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Configuration Controls */}
          <div className="lg:col-span-7 space-y-8 bg-[#0e101a] border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-xl">
            {/* Step 1: Project Type */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-cyan-400 font-semibold tracking-wider block">
                01. What type of project are you building?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projectTypes.map((type) => (
                  <button
                    key={type.id}
                    id={`calc-type-${type.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    onClick={() => setProjectType(type.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      projectType === type.id
                        ? 'bg-cyan-500/15 border-cyan-500/50 text-white shadow-md'
                        : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="font-display font-bold text-sm text-white">
                      {type.label}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {type.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Page Count */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block">
                02. How many pages or sections?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {pageOptions.map((opt) => (
                  <button
                    key={opt.id}
                    id={`calc-pages-${opt.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    onClick={() => setPageCount(opt.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      pageCount === opt.id
                        ? 'bg-sky-500/15 border-sky-500/50 text-white shadow-md'
                        : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="font-display font-bold text-xs text-white">
                      {opt.label}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {opt.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Interactive Features */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-indigo-400 font-semibold tracking-wider block">
                03. Key Features & Strategic Modules (Select all that apply)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      id={`calc-feat-${feat.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                        isChecked
                          ? 'bg-indigo-500/15 border-indigo-500/50 text-slate-200'
                          : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>{feat.label}</span>
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ml-2 border ${
                          isChecked
                            ? 'bg-cyan-400 border-cyan-400 text-slate-950'
                            : 'border-white/[0.2] bg-transparent'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Timeline */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-emerald-400 font-semibold tracking-wider block">
                04. Desired Launch Horizon
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {timelineOptions.map((tl) => (
                  <button
                    key={tl.id}
                    id={`calc-timeline-${tl.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    onClick={() => setTimeline(tl.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      timeline === tl.id
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                        : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="font-display font-bold text-xs text-white">
                      {tl.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Scope Breakdown Card */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#131728] to-[#0c0e18] border border-cyan-500/40 p-6 sm:p-8 space-y-6 shadow-2xl shadow-cyan-950/50 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  Estimated Scope Brief
                </h3>
              </div>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                Custom Roadmap
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between py-2 border-b border-white/[0.06]">
                <span className="text-slate-400">Project Type:</span>
                <span className="font-semibold text-white text-right">{projectType}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-white/[0.06]">
                <span className="text-slate-400">Architecture Scale:</span>
                <span className="font-semibold text-white text-right">{pageCount}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-white/[0.06]">
                <span className="text-slate-400">Estimated Delivery:</span>
                <span className="font-semibold text-cyan-400 text-right">{timeline}</span>
              </div>

              <div className="space-y-2 pt-1">
                <span className="text-slate-400 block font-medium">Included Strategy & Modules:</span>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Mobile-First Responsive Engineering</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Sub-1.2s Core Web Vitals Guarantee</span>
                  </div>
                  {selectedFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-800/30 text-xs text-slate-300 leading-snug">
              Every project is individually quoted with transparent milestone deliverables and zero hidden fees.
            </div>

            <button
              id="calc-transfer-scope-btn"
              onClick={handleTransferToContact}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            >
              <span>Transfer Scope to Contact Form</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
