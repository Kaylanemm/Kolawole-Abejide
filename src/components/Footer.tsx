import React, { useState } from 'react';
import { PageId } from '../types';
import { 
  Instagram, 
  Mail, 
  ArrowUpRight, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  FileText,
  X
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer id="main-footer" className="relative bg-[#06070b] border-t border-white/[0.08] pt-20 pb-12 overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Main Footer Upper Banner CTA */}
          <div className="rounded-3xl bg-gradient-to-r from-[#111422] via-[#0d101a] to-[#121626] border border-white/[0.08] p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-2 text-center lg:text-left max-w-xl">
              <span className="text-xs font-mono font-semibold uppercase text-cyan-400">
                START A CONVERSATION
              </span>
              <h3 className="text-2xl sm:text-4xl font-display font-black text-white">
                Have a project in mind? <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-300">Let's talk.</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Whether you need a full brand flagship, a high-converting redesign, or an instant quotation, we're ready.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                id="footer-instagram-btn"
                href="https://www.instagram.com/kolawole.le/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-xs font-semibold text-white flex items-center gap-2 transition-all hover:scale-[1.02]"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>@kolawole.le</span>
              </a>

              <button
                id="footer-start-project-btn"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center gap-2 hover:scale-[1.02] transition-transform"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 p-[1.5px] shadow-lg shadow-sky-500/20">
                  <div className="w-full h-full bg-[#0d0f17] rounded-[10px] flex items-center justify-center font-display font-black text-cyan-300 text-lg">
                    K
                  </div>
                </div>
                <div>
                  <span className="font-display font-bold text-lg text-white block">
                    Kolawole
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Website Designer & Digital Strategist
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Designing modern, high-converting websites engineered to turn attention into trust and visitors into paying clients for ambitious brands.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  id="footer-social-insta"
                  href="https://www.instagram.com/kolawole.le/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-pink-500/50 flex items-center justify-center text-slate-300 hover:text-pink-400 transition-colors"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  id="footer-social-email"
                  href="mailto:Kolawole.le@gmail.com"
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-cyan-500/50 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors"
                  aria-label="Email Kolawole"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation links */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-slate-300 font-bold tracking-wider block">
                Navigation
              </span>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <button
                    id="footer-nav-home"
                    onClick={() => onNavigate('home')}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    id="footer-nav-about"
                    onClick={() => onNavigate('about')}
                    className="hover:text-white transition-colors"
                  >
                    About Kolawole
                  </button>
                </li>
                <li>
                  <button
                    id="footer-nav-services"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors"
                  >
                    Services & Packages
                  </button>
                </li>
                <li>
                  <button
                    id="footer-nav-work"
                    onClick={() => onNavigate('work')}
                    className="hover:text-white transition-colors"
                  >
                    Featured Projects
                  </button>
                </li>
                <li>
                  <button
                    id="footer-nav-contact"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-white transition-colors"
                  >
                    Contact & Inquiries
                  </button>
                </li>
              </ul>
            </div>

            {/* Services links */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-slate-300 font-bold tracking-wider block">
                Core Services
              </span>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <button
                    id="footer-svc-custom"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Custom Website Design
                  </button>
                </li>
                <li>
                  <button
                    id="footer-svc-redesign"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Website Redesign
                  </button>
                </li>
                <li>
                  <button
                    id="footer-svc-landing"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors text-left"
                  >
                    High-Converting Landing Pages
                  </button>
                </li>
                <li>
                  <button
                    id="footer-svc-ecommerce"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors text-left"
                  >
                    E-Commerce Storefronts
                  </button>
                </li>
                <li>
                  <button
                    id="footer-svc-seo"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Website Speed & SEO Audit
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase text-slate-300 font-bold tracking-wider block">
                Direct Inquiries
              </span>
              <div className="space-y-2 text-xs text-slate-400">
                <p>
                  <span className="text-slate-500 block">Email:</span>
                  <a href="mailto:Kolawole.le@gmail.com" className="text-slate-200 hover:text-cyan-300 font-mono">
                    Kolawole.le@gmail.com
                  </a>
                </p>
                <p>
                  <span className="text-slate-500 block">Instagram DM:</span>
                  <a href="https://www.instagram.com/kolawole.le/" target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-cyan-300 font-mono">
                    @kolawole.le
                  </a>
                </p>
                <div className="pt-1 flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Response Time: &lt; 12 Hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              © {new Date().getFullYear()} Kolawole Studio. All rights reserved.
            </div>

            <div className="flex items-center gap-4">
              <button
                id="footer-privacy-btn"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-slate-300 transition-colors"
              >
                Privacy Policy
              </button>
              <span>•</span>
              <button
                id="footer-terms-btn"
                onClick={() => setLegalModal('terms')}
                className="hover:text-slate-300 transition-colors"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy / Terms Modal */}
      {legalModal && (
        <div
          id="legal-modal-backdrop"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            id="legal-modal-content"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#0f111a] border border-white/[0.1] p-6 sm:p-8 space-y-4 text-slate-300"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h3 className="font-display font-bold text-lg text-white">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                id="close-legal-modal-btn"
                onClick={() => setLegalModal(null)}
                className="p-1 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs leading-relaxed space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Kolawole Studio values your privacy. We strictly collect project information submitted through our website form solely for the purpose of communicating regarding web design proposals and client projects.
                  </p>
                  <p>
                    We never sell, rent, or distribute personal data, emails, or business information to third-party advertisers. All client communication and intellectual property remain confidential.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All website design proposals, milestone schedules, and scopes of work are governed by custom client agreements signed prior to project kickoff.
                  </p>
                  <p>
                    Full source code and intellectual property rights are completely transferred to the client upon final milestone delivery and payment settlement.
                  </p>
                </>
              )}
            </div>

            <div className="pt-2 text-right">
              <button
                id="close-legal-done-btn"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
