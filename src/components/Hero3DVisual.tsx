import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  Sparkles, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  Layers, 
  Smartphone, 
  Monitor, 
  CheckCircle2, 
  ArrowUpRight,
  Code2
} from 'lucide-react';

export const Hero3DVisual: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'metrics' | 'wireframe'>('preview');

  // Mouse tilt animation setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      id="hero-3d-visual-container"
      className="relative w-full max-w-2xl mx-auto perspective-1000 py-6 select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background glow halos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-gradient-to-tr from-cyan-500/25 via-indigo-500/20 to-pink-500/10 rounded-full blur-[90px] pointer-events-none -z-10" />
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-cyan-400/20 rounded-full blur-[70px] pointer-events-none -z-10 animate-pulse" />

      {/* Main 3D Card Stage */}
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative rounded-2xl bg-[#0e1018]/90 border border-white/[0.12] p-4 sm:p-6 shadow-2xl shadow-black/80 backdrop-blur-2xl transition-shadow duration-300 hover:border-cyan-500/40 hover:shadow-[0_20px_70px_-10px_rgba(56,189,248,0.25)]"
      >
        {/* Browser Top Window Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-400/40" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-400/40" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-400/40" />
            <span className="ml-2 text-[11px] font-mono text-slate-400 hidden sm:inline-block">
              https://kolawole.studio/conversion-engine
            </span>
          </div>

          {/* Mode switch pills */}
          <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/[0.06] text-xs">
            <button
              id="hero-tab-preview"
              onClick={() => setActiveTab('preview')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                activeTab === 'preview'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live UI</span>
            </button>
            <button
              id="hero-tab-metrics"
              onClick={() => setActiveTab('metrics')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                activeTab === 'metrics'
                  ? 'bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Metrics</span>
            </button>
            <button
              id="hero-tab-wireframe"
              onClick={() => setActiveTab('wireframe')}
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                activeTab === 'wireframe'
                  ? 'bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Stack</span>
            </button>
          </div>
        </div>

        {/* Viewport Content */}
        <div className="relative rounded-xl overflow-hidden bg-[#090b11] border border-white/[0.06] min-h-[300px] sm:min-h-[340px] flex flex-col justify-between p-4 sm:p-5">
          {activeTab === 'preview' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Mock website header preview */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-[10px] font-bold text-cyan-300 font-mono">
                    ✦
                  </div>
                  <span className="text-xs font-semibold text-white tracking-wide">
                    NEXT-GEN FLAGSHIP
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Converting 4.8x Avg.
                </span>
              </div>

              {/* Mock Hero Headline inside visual */}
              <div className="space-y-2 py-2">
                <div className="inline-block text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-0.5 rounded-full">
                  ENGINEERED FOR HIGH-TICKET CLIENTS
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-tight">
                  Elegance That Drives <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300">Predictable Revenue.</span>
                </h3>
                <p className="text-xs text-slate-400 max-w-md line-clamp-2">
                  Combining cinematic luxury aesthetics with behavioral consumer psychology and 99/100 Core Web Vitals performance.
                </p>
              </div>

              {/* Mock CTA Buttons inside visual */}
              <div className="flex items-center gap-2.5 pt-1">
                <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-sky-500 text-[#07090e] text-xs font-bold flex items-center gap-1.5 shadow-md shadow-cyan-500/20">
                  Book VIP Consultation
                  <ArrowUpRight className="w-3 h-3" />
                </div>
                <div className="px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs text-slate-300 font-medium">
                  Explore Case Studies
                </div>
              </div>

              {/* Micro feature pills */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06]">
                <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-center">
                  <div className="text-xs font-bold text-white font-mono">0.8s</div>
                  <div className="text-[10px] text-slate-400">First Contentful Paint</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-center">
                  <div className="text-xs font-bold text-emerald-400 font-mono">+185%</div>
                  <div className="text-[10px] text-slate-400">Lead Conversion</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-center">
                  <div className="text-xs font-bold text-cyan-400 font-mono">100%</div>
                  <div className="text-[10px] text-slate-400">Mobile Responsive</div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'metrics' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.05]">
                <span className="text-xs font-semibold text-slate-200">
                  Performance & Conversion Benchmarks
                </span>
                <span className="text-[11px] font-mono text-cyan-400">Kolawole Standard</span>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Google PageSpeed Score</span>
                    <span className="font-mono text-emerald-400 font-bold">99 / 100</span>
                  </div>
                  <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-300 h-full rounded-full w-[99%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Client Booking Rate Lift</span>
                    <span className="font-mono text-cyan-400 font-bold">+185% Avg</span>
                  </div>
                  <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-500 to-sky-400 h-full rounded-full w-[88%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Mobile Usability Score</span>
                    <span className="font-mono text-indigo-400 font-bold">100% Native Feel</span>
                  </div>
                  <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-400 h-full rounded-full w-[98%]" />
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/30 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
                <p className="text-[11px] text-slate-300 leading-snug">
                  Engineered with zero template bloat, clean semantic structure, and conversion-first heuristics.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'wireframe' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="text-xs font-semibold text-slate-200 pb-2 border-b border-white/[0.05]">
                Modern Architectural Arsenal
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-1">
                  <span className="text-[10px] text-cyan-400 font-mono font-medium">DESIGN & PROTOTYPE</span>
                  <p className="font-semibold text-white">Figma • Framer</p>
                  <p className="text-[10px] text-slate-400">Design systems, token hierarchies & micro-prototypes</p>
                </div>

                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-1">
                  <span className="text-[10px] text-sky-400 font-mono font-medium">CORE CODESTACK</span>
                  <p className="font-semibold text-white">React • Next.js • Vite</p>
                  <p className="text-[10px] text-slate-400">High-velocity component pipelines & clean code</p>
                </div>

                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-1">
                  <span className="text-[10px] text-indigo-400 font-mono font-medium">ANIMATION ENGINE</span>
                  <p className="font-semibold text-white">Motion • 3D Canvas</p>
                  <p className="text-[10px] text-slate-400">Subtle 60fps kinetic physics & scroll choreography</p>
                </div>

                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-1">
                  <span className="text-[10px] text-emerald-400 font-mono font-medium">CONVERSION STACK</span>
                  <p className="font-semibold text-white">CRO • SEO • Analytics</p>
                  <p className="text-[10px] text-slate-400">Schema markup, event tracking & lead funnels</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Floating Layer 1: Floating Social Proof Pill */}
        <motion.div
          style={{ transform: 'translateZ(45px)' }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-4 -right-2 sm:-right-5 bg-[#121624]/95 border border-cyan-500/40 rounded-2xl p-3 shadow-xl shadow-cyan-950/60 backdrop-blur-xl flex items-center gap-2.5 z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-sky-400 flex items-center justify-center text-slate-950 font-bold">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1">
              99/100 Speed
              <CheckCircle2 className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="text-[10px] text-slate-400">Instant First Load</div>
          </div>
        </motion.div>

        {/* Floating Layer 2: Floating Conversion Badge */}
        <motion.div
          style={{ transform: 'translateZ(60px)' }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-5 -left-2 sm:-left-6 bg-[#121624]/95 border border-emerald-500/40 rounded-2xl p-3 shadow-xl shadow-emerald-950/60 backdrop-blur-xl flex items-center gap-2.5 z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-bold">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1">
              +185% Inquiries
              <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono">AVG</span>
            </div>
            <div className="text-[10px] text-slate-400">Client Revenue Lift</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
