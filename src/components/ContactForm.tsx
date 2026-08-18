import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Instagram, 
  Mail, 
  Phone, 
  Clock, 
  ShieldCheck, 
  MessageSquare,
  ArrowUpRight,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactFormProps {
  initialService?: string;
  initialDetails?: string;
  initialTimeline?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialService = 'Custom Website Design',
  initialDetails = '',
  initialTimeline = 'Within 2-4 Weeks'
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    websiteUrl: '',
    serviceNeeded: initialService,
    budget: '$2,500 – $5,000',
    projectDetails: initialDetails,
    referralSource: 'Instagram (@kolawole.le)',
    timeline: initialTimeline
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const budgetOptions = [
    '$1,500 – $2,500',
    '$2,500 – $5,000',
    '$5,000 – $10,000',
    '$10,000+'
  ];

  const serviceOptions = [
    'Custom Website Design',
    'Website Redesign & Modernization',
    'High-Converting Landing Page',
    'E-commerce Storefront',
    'Mobile Responsive Optimization',
    'Website Speed & SEO Audit'
  ];

  const referralOptions = [
    'Instagram (@kolawole.le)',
    'Client Referral / Word of Mouth',
    'Google Search',
    'LinkedIn',
    'Twitter / X',
    'Other'
  ];

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.projectDetails.trim()) {
      newErrors.projectDetails = 'Please provide a brief overview of your business & project goals';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger high-satisfaction confetti
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#818cf8', '#34d399', '#f472b6']
        });
      } catch (err) {
        // graceful fallback
      }
    }, 600);
  };

  return (
    <div id="contact-form-wrapper" className="space-y-8">
      {submitted ? (
        <div
          id="contact-form-success-card"
          className="rounded-3xl bg-gradient-to-b from-[#121727] to-[#0c0e18] border border-cyan-500/40 p-8 sm:p-12 text-center space-y-6 shadow-2xl shadow-cyan-950/60"
        >
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 mx-auto flex items-center justify-center text-cyan-300">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              Project Inquiry Received!
            </h3>
            <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto">
              Thank you, <span className="text-cyan-300 font-bold">{formData.fullName}</span>. Kolawole has received your project brief and will review your specifications.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] max-w-lg mx-auto text-left space-y-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-mono font-semibold">
              <Clock className="w-4 h-4" />
              <span>Guaranteed Response within 12 Hours</span>
            </div>
            <p className="text-slate-400">
              You will receive an email at <span className="text-white font-mono">{formData.email}</span> with project availability, recommendations, and a direct link to book a discovery call.
            </p>
          </div>

          {/* Quick Instant Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              id="success-insta-link"
              href="https://www.instagram.com/kolawole.le/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-white flex items-center gap-2 transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Fast-Track on Instagram DM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              id="reset-form-btn"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  fullName: '',
                  email: '',
                  phone: '',
                  businessName: '',
                  websiteUrl: '',
                  serviceNeeded: 'Custom Website Design',
                  budget: '$2,500 – $5,000',
                  projectDetails: '',
                  referralSource: 'Instagram (@kolawole.le)',
                  timeline: 'Within 2-4 Weeks'
                });
              }}
              className="px-5 py-3 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold uppercase tracking-wider hover:bg-cyan-300 transition-colors"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form
          id="lead-generation-contact-form"
          onSubmit={handleSubmit}
          className="rounded-3xl bg-[#0f111a] border border-white/[0.08] p-6 sm:p-10 space-y-6 shadow-2xl"
          noValidate
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                Project Inquiry Brief
              </h3>
              <p className="text-xs text-slate-400">
                Complete the fields below to receive a personalized quote and strategy.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 font-mono px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Available for Projects
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="contact-fullname" className="text-xs font-mono uppercase text-slate-300 font-semibold flex items-center justify-between">
                <span>Full Name *</span>
                {errors.fullName && <span className="text-rose-400 font-normal">{errors.fullName}</span>}
              </label>
              <input
                id="contact-fullname"
                type="text"
                value={formData.fullName}
                onChange={(e) => {
                  setFormData({ ...formData, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                }}
                placeholder="e.g. Alex Morgan"
                className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                  errors.fullName ? 'border-rose-500 focus:border-rose-400' : 'border-white/[0.1] focus:border-cyan-400'
                }`}
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="text-xs font-mono uppercase text-slate-300 font-semibold flex items-center justify-between">
                <span>Email Address *</span>
                {errors.email && <span className="text-rose-400 font-normal">{errors.email}</span>}
              </label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                placeholder="alex@yourbusiness.com"
                className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                  errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-white/[0.1] focus:border-cyan-400'
                }`}
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label htmlFor="contact-phone" className="text-xs font-mono uppercase text-slate-300 font-semibold">
                Phone Number (Optional)
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            {/* Business Name */}
            <div className="space-y-1.5">
              <label htmlFor="contact-business" className="text-xs font-mono uppercase text-slate-300 font-semibold">
                Business / Brand Name
              </label>
              <input
                id="contact-business"
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Apex Studio"
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
          </div>

          {/* Website URL */}
          <div className="space-y-1.5">
            <label htmlFor="contact-website" className="text-xs font-mono uppercase text-slate-300 font-semibold">
              Current Website URL (if any)
            </label>
            <input
              id="contact-website"
              type="text"
              value={formData.websiteUrl}
              onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
              placeholder="https://yourcurrentwebsite.com"
              className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Service Needed & Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-service" className="text-xs font-mono uppercase text-slate-300 font-semibold">
                Service Needed
              </label>
              <select
                id="contact-service"
                value={formData.serviceNeeded}
                onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#141724] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#141724] text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-budget" className="text-xs font-mono uppercase text-slate-300 font-semibold">
                Approximate Budget Range
              </label>
              <select
                id="contact-budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#141724] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#141724] text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-1.5">
            <label htmlFor="contact-details" className="text-xs font-mono uppercase text-slate-300 font-semibold flex items-center justify-between">
              <span>Project Goals & Specific Requirements *</span>
              {errors.projectDetails && <span className="text-rose-400 font-normal">{errors.projectDetails}</span>}
            </label>
            <textarea
              id="contact-details"
              rows={4}
              value={formData.projectDetails}
              onChange={(e) => {
                setFormData({ ...formData, projectDetails: e.target.value });
                if (errors.projectDetails) setErrors({ ...errors, projectDetails: undefined });
              }}
              placeholder="Tell me about your business, target audience, what you love/hate about your current presence, and your revenue goals..."
              className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                errors.projectDetails ? 'border-rose-500 focus:border-rose-400' : 'border-white/[0.1] focus:border-cyan-400'
              }`}
            />
          </div>

          {/* How did you hear about me */}
          <div className="space-y-1.5">
            <label htmlFor="contact-referral" className="text-xs font-mono uppercase text-slate-300 font-semibold">
              How did you discover Kolawole?
            </label>
            <select
              id="contact-referral"
              value={formData.referralSource}
              onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-[#141724] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
            >
              {referralOptions.map((opt) => (
                <option key={opt} value={opt} className="bg-[#141724] text-white">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button
            id="send-project-request-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                Dispatching Brief...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Send Project Request
                <Send className="w-4 h-4" />
              </span>
            )}
          </button>

          {/* Trust notice */}
          <div className="flex items-center justify-center gap-2 text-center text-xs text-slate-400 pt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Privacy. Your details are never shared or spammed.</span>
          </div>
        </form>
      )}
    </div>
  );
};
