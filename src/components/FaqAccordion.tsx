import React, { useState } from 'react';
import { FAQS } from '../data/faq';
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqAccordionProps {
  onAskQuestion?: () => void;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ onAskQuestion }) => {
  const [openId, setOpenId] = useState<string | null>('faq-cost');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="py-24 relative overflow-hidden bg-[#080a10]">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] bg-cyan-900/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            <HelpCircle className="w-3.5 h-3.5" />
            CLEAR ANSWERS & EXPECTATIONS
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-300">Questions.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Everything you need to know about pricing, timelines, our design process, and ongoing support before getting started.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${idx}`}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#121522] border-cyan-500/40 shadow-lg shadow-cyan-950/30'
                    : 'bg-[#0f111a]/80 border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                <button
                  id={`faq-toggle-btn-${idx}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-cyan-500/20 text-cyan-300 rotate-180 border border-cyan-500/40'
                        : 'bg-white/[0.04] text-slate-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.04]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#121626] to-[#0e111d] border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-display font-bold text-white text-base">
              Have a specific question not covered here?
            </h4>
            <p className="text-xs text-slate-400">
              Send a direct message on Instagram or email for an immediate answer.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              id="faq-ask-insta-btn"
              href="https://www.instagram.com/kolawole.le/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-white flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-pink-400" />
              DM on Instagram
            </a>
            {onAskQuestion && (
              <button
                id="faq-contact-btn"
                onClick={onAskQuestion}
                className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Ask Kolawole
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
