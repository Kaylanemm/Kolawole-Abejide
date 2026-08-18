import React from 'react';
import { ContactForm } from '../components/ContactForm';
import { 
  Instagram, 
  Mail, 
  Clock, 
  ShieldCheck, 
  MessageSquare, 
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface ContactPageProps {
  initialService?: string;
  initialDetails?: string;
  initialTimeline?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialService,
  initialDetails,
  initialTimeline
}) => {
  return (
    <div id="contact-page-root" className="min-h-screen pt-32 pb-24 space-y-16">
      {/* =========================================================================
          PAGE HEADER
      ========================================================================= */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-cyan-900/15 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            DIRECT INQUIRY & BOOKINGS
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-black text-white leading-tight">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Great.</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell me about your business, your goals and the website you're looking to create.
          </p>
        </div>
      </section>

      {/* =========================================================================
          MAIN CONTACT & INQUIRY GRID
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Context & Alternative Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0f111a] border border-white/[0.08] space-y-6 shadow-xl">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-cyan-400 font-semibold">
                  DIRECT ACCESS TO KOLAWOLE
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  Why Clients Prefer Working Directly
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  No junior account managers, no bureaucratic delays, and no inflated agency overhead. You work directly with Kolawole from the first discovery call to live launch.
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/[0.06] text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-white block">Response Guarantee</span>
                    <span className="text-slate-400">All inquiries answered within 12 hours.</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-white block">Transparent Milestones</span>
                    <span className="text-slate-400">Clear deliverables with fixed pricing and zero surprise invoices.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-slate-400 font-semibold block px-2">
                Fast-Track Direct Channels
              </span>

              {/* Instagram Card */}
              <a
                id="contact-page-insta-card"
                href="https://www.instagram.com/kolawole.le/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#11131e] border border-white/[0.08] hover:border-pink-500/40 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 group-hover:scale-105 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">Direct Instagram DM</span>
                    <span className="font-display font-bold text-white text-sm group-hover:text-pink-300 transition-colors">
                      @kolawole.le
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-pink-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Email Card */}
              <a
                id="contact-page-email-card"
                href="mailto:Kolawole.le@gmail.com"
                className="p-5 rounded-2xl bg-[#11131e] border border-white/[0.08] hover:border-cyan-500/40 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono block">Direct Email Inbox</span>
                    <span className="font-display font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">
                      Kolawole.le@gmail.com
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: High-Converting Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm
              initialService={initialService}
              initialDetails={initialDetails}
              initialTimeline={initialTimeline}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
