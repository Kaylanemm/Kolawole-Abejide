import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { ArrowUpRight, Menu, X, Sparkles, Instagram, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenQuoteCalculator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenQuoteCalculator
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string; sectionId?: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work', sectionId: 'projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#08090d]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/40'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Monogram & Name */}
          <button
            id="nav-brand-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-lg shadow-sky-500/20">
              <div className="w-full h-full bg-[#0d0f17] rounded-[10px] flex items-center justify-center">
                <span className="font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-sky-300 text-lg tracking-wider">
                  K
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Kolawole
              </span>
              <span className="text-[11px] tracking-wider text-slate-400 uppercase font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Website Designer
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#12141d]/80 border border-white/[0.08] rounded-full p-1.5 backdrop-blur-lg shadow-inner">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id, item.sectionId)}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-sky-500/20 border border-cyan-500/30 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {onOpenQuoteCalculator && (
              <button
                id="nav-quote-calc-btn"
                onClick={onOpenQuoteCalculator}
                className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] rounded-full transition-all duration-200"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Estimate Scope
              </button>
            )}

            <button
              id="nav-start-project-btn"
              onClick={() => handleNavClick('contact')}
              className="relative group overflow-hidden px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-semibold text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_25px_rgba(56,189,248,0.45)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Start a Project
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#08090d]/98 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between md:hidden"
          >
            <div className="space-y-3">
              <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Navigation
              </div>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id, item.sectionId)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl text-lg font-display font-semibold transition-all flex items-center justify-between ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-white border border-cyan-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
            </div>

            <div className="space-y-4 pt-6 border-t border-white/[0.08]">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs text-slate-300 font-medium">Currently Available</span>
                </div>
                <span className="text-xs text-cyan-400 font-mono">12h response time</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  id="mobile-instagram-direct-link"
                  href="https://www.instagram.com/kolawole.le/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-200 hover:text-white"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  @kolawole.le
                </a>
                <a
                  id="mobile-email-direct-link"
                  href="mailto:Kolawole.le@gmail.com"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-200 hover:text-white"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  Email
                </a>
              </div>

              <button
                id="mobile-drawer-cta"
                onClick={() => handleNavClick('contact')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-bold text-sm uppercase tracking-wider shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2"
              >
                Start Your Project Today
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
