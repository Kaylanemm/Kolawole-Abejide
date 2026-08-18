import React from 'react';
import { Service } from '../types';
import { 
  Layout, 
  Sparkles, 
  Target, 
  ShoppingBag, 
  Smartphone, 
  Gauge, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { motion } from 'motion/react';

interface ServiceCardProps {
  service: Service;
  onSelectService: (service: Service) => void;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelectService, index }) => {
  const getIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-cyan-400' };
    switch (name) {
      case 'Layout':
        return <Layout {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Target':
        return <Target {...props} />;
      case 'ShoppingBag':
        return <ShoppingBag {...props} />;
      case 'Smartphone':
        return <Smartphone {...props} />;
      case 'Gauge':
        return <Gauge {...props} />;
      default:
        return <Layout {...props} />;
    }
  };

  return (
    <motion.div
      id={`service-card-${service.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between ${
        service.popular
          ? 'bg-gradient-to-b from-[#141828]/90 to-[#0e101a]/95 border-2 border-cyan-500/40 shadow-2xl shadow-cyan-950/30'
          : 'bg-[#10121b]/80 border border-white/[0.08] hover:border-cyan-500/30'
      } hover:shadow-[0_15px_50px_-10px_rgba(56,189,248,0.12)]`}
    >
      {/* Popular badge */}
      {service.popular && (
        <div className="absolute -top-3.5 left-8 px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-[#07090e] text-[10px] font-extrabold uppercase tracking-widest shadow-md shadow-cyan-500/30">
          Flagship Service
        </div>
      )}

      {/* Top Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-700/40 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
            {getIcon(service.iconName)}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs text-slate-400 font-mono">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>{service.timeline}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-cyan-300/80 font-medium">
            {service.tagline}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          {service.shortDescription}
        </p>

        {/* Core Value Deliverables */}
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
            Key Outcomes & Deliverables:
          </span>
          <ul className="space-y-2">
            {service.benefits.slice(0, 3).map((benefit, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <div className="text-[11px] text-slate-400 truncate">
          Ideal for: <span className="text-slate-300 font-medium">{service.idealClient.split(',')[0]}</span>
        </div>

        <button
          id={`select-service-btn-${service.id}`}
          onClick={() => onSelectService(service)}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-gradient-to-r hover:from-cyan-400 hover:to-sky-500 hover:text-[#07090e] border border-white/[0.08] hover:border-transparent text-slate-200 text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 shadow-sm"
        >
          <span>Select</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
};
