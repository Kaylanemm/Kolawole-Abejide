export type PageId = 'home' | 'about' | 'services' | 'work' | 'contact';

export interface Project {
  id: string;
  title: string;
  clientName: string;
  industry: 'Photography' | 'Cleaning Services' | 'Beauty & Wellness' | 'Automotive & Detailing' | 'Food & Hospitality' | 'Professional Services';
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
  }[];
  servicesProvided: string[];
  imageUrl: string;
  mobileImageUrl?: string;
  featured: boolean;
  year: string;
  liveUrlPlaceholder?: string;
  accentColor: string;
  techStack: string[];
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  whatsIncluded: string[];
  idealClient: string;
  timeline: string;
  iconName: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  industry: string;
  quote: string;
  rating: number;
  avatarUrl: string;
  projectType: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Pricing & Timelines' | 'Process & Deliverables' | 'Technical & Support';
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  websiteUrl: string;
  serviceNeeded: string;
  budget: string;
  projectDetails: string;
  referralSource: string;
  timeline: string;
}
