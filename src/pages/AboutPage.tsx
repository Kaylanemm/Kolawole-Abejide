import React from 'react';
import { PageId } from '../types';
import { 
  Sparkles, 
  ArrowUpRight, 
  Target, 
  Code2, 
  Smartphone, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  Layers, 
  Instagram, 
  Mail,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const milestones = [
    {
      year: '2021',
      title: 'Foundations & Visual Craft',
      description: 'Began building bespoke digital interfaces for local businesses, mastering typography pairing, color psychology, and grid mathematics.'
    },
    {
      year: '2022',
      title: 'Performance & Responsive Engineering',
      description: 'Obsessively focused on sub-second page loads, mobile-first design patterns, and eliminating WordPress bloatware in favor of modern architectures.'
    },
    {
      year: '2023',
      title: 'Kinetic UI & 3D Web Interactivity',
      description: 'Integrated fluid micro-interactions, 3D CSS perspectives, and interactive calculators that increased client on-site engagement times.'
    },
    {
      year: '2024',
      title: 'Conversion-Rate Optimization (CRO)',
      description: 'Fused visual luxury with behavioral consumer science, delivering measurable +150% to +200% lead lift for service businesses and personal brands.'
    },
    {
      year: '2025+',
      title: 'Next-Gen Digital Flagships',
      description: 'Engineering cutting-edge web presences for ambitious founders, high-ticket consultants, and luxury commercial brands.'
    }
  ];

  const tools = [
    { name: 'Figma', category: 'Design Systems & UI/UX', level: 'Advanced' },
    { name: 'Framer', category: 'Rapid Kinetic Prototyping', level: 'Advanced' },
    { name: 'React & Vite', category: 'High-Velocity Frontend', level: 'Expert' },
    { name: 'Tailwind CSS', category: 'Precision Utility Styling', level: 'Expert' },
    { name: 'Next.js', category: 'Full-Stack Performance & SEO', level: 'Advanced' },
    { name: 'Webflow & Shopify', category: 'E-commerce & CMS', level: 'Proficient' },
    { name: 'Core Web Vitals', category: 'Speed & PageSpeed 99/100', level: 'Mastery' },
    { name: 'Conversion Science', category: 'A/B Testing & Funnels', level: 'Advanced' }
  ];

  return (
    <div id="about-page-root" className="min-h-screen pt-32 pb-24 space-y-24">
      {/* =========================================================================
          HERO & PERSONAL BRAND STORY
      ========================================================================= */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-900/15 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                MEET KOLAWOLE
              </div>

              <h1 className="text-4xl sm:text-6xl font-display font-black text-white leading-tight">
                "Good design gets attention. <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Great design gets results."</span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p>
                  I'm Kolawole, a professional website designer and digital strategist focused on creating modern, strategic, and conversion-focused websites for businesses and personal brands.
                </p>
                <p>
                  In a digital world crowded with lazy cookie-cutter templates, your website is often the single most important asset determining whether a high-value customer trusts you or bounces to your competitor.
                </p>
                <p>
                  My approach bridges two worlds: <strong className="text-white">creative aesthetic excellence</strong> and <strong className="text-white">ruthless conversion engineering</strong>. Every color palette, kinetic transition, and headline is calculated to position your business at the pinnacle of your market while guiding visitors smoothly into your booking calendar or inquiry inbox.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="about-hire-cta"
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 hover:scale-[1.02] transition-transform flex items-center gap-2 cursor-pointer"
                >
                  <span>Let's Work Together</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  id="about-insta-link"
                  href="https://www.instagram.com/kolawole.le/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>Follow on Instagram (@kolawole.le)</span>
                </a>
              </div>
            </div>

            {/* Right Visual / Portrait Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl bg-gradient-to-b from-[#151929] to-[#0c0e18] border border-white/[0.12] p-4 sm:p-6 shadow-2xl space-y-4">
                {/* Visual Image Frame */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#090b12]">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                    alt="Kolawole - Website Designer Portrait"
                    className="w-full h-full object-cover object-center filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c14] via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#090b12]/90 backdrop-blur-md border border-white/[0.1] text-xs">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-display font-bold text-white text-sm">Kolawole</div>
                        <div className="text-slate-400 font-mono text-[11px]">Designer & Conversion Strategist</div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Micro Stats in Card */}
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="font-mono text-cyan-400 font-bold text-base">100%</div>
                    <div className="text-[10px] text-slate-400">Custom Built Code</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="font-mono text-emerald-400 font-bold text-base">&lt; 12h</div>
                    <div className="text-[10px] text-slate-400">Response Guarantee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DESIGN PHILOSOPHY & CORE PRINCIPLES
      ========================================================================= */}
      <section className="py-12 bg-[#090b12] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase text-cyan-400 font-semibold">
              GUIDING PRINCIPLES
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
              The Architecture Behind Every Site
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#111420] border border-white/[0.08] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white">Conversion-First Thinking</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Before choosing colors or animations, we map the mental model of your ideal client. Where are their hesitations? What proof do they need? Every section directly answers an objection.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#111420] border border-white/[0.08] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white">Mobile-First Ergonomics</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Most web designers design for wide monitors and treat mobile as an afterthought. We build from the thumb-zone outward, ensuring effortless mobile booking and reading.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#111420] border border-white/[0.08] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white">Zero-Bloat Speed</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                We craft clean, lightweight codebases that load in under 1.2 seconds. This prevents visitor bounce, lowers ad acquisition costs, and pleases Google algorithms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          JOURNEY TIMELINE
      ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono uppercase text-cyan-400 font-semibold">
            EVOLUTION & MASTERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
            The Journey to High-Converting Craft
          </h2>
        </div>

        <div className="space-y-6 relative border-l border-white/[0.1] ml-4 sm:ml-8 pl-6 sm:pl-10">
          {milestones.map((item, idx) => (
            <div key={idx} className="relative space-y-2">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#08090d] shadow-md shadow-cyan-400/50" />
              <div className="font-mono text-xs text-cyan-400 font-bold">{item.year}</div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          TECH STACK & TOOLS ARSENAL
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono uppercase text-cyan-400 font-semibold">
            CREATIVE ARSENAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white">
            Tools & Technologies
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
            Modern, industry-standard toolchains selected for uncompromised design fidelity, speed, and long-term scalability.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-[#10121b] border border-white/[0.08] space-y-2 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-white text-base">{tool.name}</span>
                <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40">
                  {tool.level}
                </span>
              </div>
              <p className="text-xs text-slate-400">{tool.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          LET'S WORK TOGETHER CTA
      ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#131728] to-[#0c0e18] border border-cyan-500/40 space-y-6 shadow-2xl">
          <h3 className="text-2xl sm:text-4xl font-display font-black text-white">
            Ready to elevate your brand's digital presence?
          </h3>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Let's build a website that commands respect, outshines competitors, and generates qualified client inquiries on autopilot.
          </p>
          <button
            id="about-bottom-cta"
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-cyan-500/30 hover:scale-[1.02] transition-transform"
          >
            Start Your Project With Kolawole
          </button>
        </div>
      </section>
    </div>
  );
};
