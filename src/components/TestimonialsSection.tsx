import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { Star, ShieldCheck, Quote, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials-section" className="py-24 relative overflow-hidden bg-[#0a0c13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            CLIENT VERIFIED REPUTATION
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-black text-white leading-tight">
            What Clients <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Say.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Real outcomes from ambitious businesses that upgraded to a modern, conversion-engineered digital flagship.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-3xl bg-[#10131d]/90 border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between space-y-6 relative group"
            >
              <div className="space-y-4">
                {/* Rating Stars & Verified badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium px-2.5 py-0.5 rounded-full bg-emerald-950/50 border border-emerald-800/40">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Project</span>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.clientName}
                    className="w-11 h-11 rounded-full object-cover border border-white/[0.1]"
                  />
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">
                      {testimonial.clientName}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {testimonial.role}, <span className="text-cyan-300">{testimonial.company}</span>
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block text-right">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Delivered</span>
                  <span className="text-xs font-mono text-slate-300">{testimonial.projectType}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small trust note */}
        <div className="text-center">
          <p className="text-xs text-slate-500 font-mono">
            * All client testimonials and case study data are maintained to high standards of transparency.
          </p>
        </div>
      </div>
    </section>
  );
};
