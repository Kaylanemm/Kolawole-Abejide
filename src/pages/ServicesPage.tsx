import React, { useState } from 'react';
import { PageId, Service } from '../types';
import { SERVICES } from '../data/services';
import { 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Users, 
  HelpCircle, 
  Layers, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceForContact
}) => {
  const [activeTab, setActiveTab] = useState<string>(SERVICES[0].id);

  const currentService = SERVICES.find((s) => s.id === activeTab) || SERVICES[0];

  return (
    <div id="services-page-root" className="min-h-screen pt-32 pb-24 space-y-24">
      {/* =========================================================================
          PAGE HEADER
      ========================================================================= */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-cyan-900/10 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            BESPOKE WEB DESIGN & STRATEGY
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-black text-white leading-tight max-w-4xl mx-auto">
            Engineered for Prestige, Speed, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">High Conversion.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Every business has unique revenue goals and audience objections. We provide specialized web design solutions designed to solve your specific conversion bottlenecks.
          </p>
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE SERVICE EXPLORER
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Services Navigation Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SERVICES.map((svc) => (
            <button
              key={svc.id}
              id={`service-tab-btn-${svc.id}`}
              onClick={() => setActiveTab(svc.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                activeTab === svc.id
                  ? 'bg-cyan-500/20 border-cyan-500/50 text-white shadow-lg shadow-cyan-950/30'
                  : 'bg-[#10121b]/80 border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              <div className="font-display font-bold text-xs sm:text-sm text-white">
                {svc.title}
              </div>
              <div className="text-[10px] font-mono text-cyan-400 mt-2">
                {svc.timeline}
              </div>
            </button>
          ))}
        </div>

        {/* Detailed Service Deep-Dive Card */}
        <motion.div
          key={currentService.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl bg-[#0f111a] border border-white/[0.1] p-6 sm:p-10 shadow-2xl space-y-10"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/[0.08]">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold uppercase px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-700/50 text-cyan-300">
                  {currentService.popular ? 'Flagship Service' : 'Specialized Service'}
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  Typical Horizon: {currentService.timeline}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
                {currentService.title}
              </h2>

              <p className="text-base text-cyan-300/90 font-medium">
                {currentService.tagline}
              </p>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {currentService.longDescription}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-3 md:min-w-[260px]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400">
                <Users className="w-4 h-4 text-cyan-400" />
                <span>Ideal Client Profile</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {currentService.idealClient}
              </p>

              <button
                id={`request-quote-for-${currentService.id}`}
                onClick={() => {
                  onSelectServiceForContact(currentService.title);
                  onNavigate('contact');
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-[#07090e] font-display font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 hover:scale-[1.02] transition-transform"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Deliverables & Strategic Benefits */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Measurable Benefits */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Strategic Benefits to Your Business
              </h3>
              <ul className="space-y-3">
                {currentService.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: What's Included */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-4">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                What is Included in Every Delivery
              </h3>
              <ul className="space-y-2.5">
                {currentService.whatsIncluded.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================================================
          FREE STRATEGY & WEBSITE AUDIT CALLOUT
      ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#121626] via-[#0d101a] to-[#121626] border border-cyan-500/40 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-mono uppercase text-cyan-400 font-semibold">
              COMPLIMENTARY CONSULTATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              Not sure which service fits your goals?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Send your current website URL or brand brief for a complimentary 15-minute conversion and speed teardown with Kolawole.
            </p>
          </div>

          <button
            id="services-audit-cta"
            onClick={() => onNavigate('contact')}
            className="shrink-0 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-sky-400 text-[#07090e] font-display font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 hover:scale-[1.02] transition-transform"
          >
            <span>Request Free Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
