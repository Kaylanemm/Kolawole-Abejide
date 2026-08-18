import { Service } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'website-design',
    title: 'Custom Website Design',
    tagline: 'Tailor-made, conversion-focused websites designed to dominate your market',
    shortDescription: 'Modern, responsive websites designed uniquely around your brand story, audience psychology, and specific business revenue goals.',
    longDescription: 'A bespoke digital flagship that commands respect and converts casual browsers into loyal clients. Every layout, typography choice, interaction, and visual element is meticulously crafted to position your brand at the pinnacle of your industry.',
    benefits: [
      'Bespoke visual identity that makes competitors look dated and amateur',
      'Engineered conversion architecture that directs user eye-flow straight to CTAs',
      'Ultra-fast load times under 1.2s to prevent bounce rate and maximize Google rankings',
      'Flawless cross-device responsive layout across desktops, laptops, tablets, and smartphones',
      'Intuitive content hierarchy making complex business offerings crystal clear'
    ],
    whatsIncluded: [
      'Comprehensive Brand & Audience Discovery Workshop',
      'Full Custom UI/UX Design System in Figma',
      'Interactive Prototypes & Animation Choreography',
      'Mobile-First Responsive Code Implementation',
      'Core SEO Fundamentals & Metadata Architecture',
      'CRM & Contact Form Lead Integration',
      'Pre-Launch Quality & Speed Optimization Audit',
      '14-Day Post-Launch Hypercare Support'
    ],
    idealClient: 'Established businesses, high-ticket service providers, and modern founders ready to elevate their market presence and command higher prices.',
    timeline: '2 to 4 Weeks',
    iconName: 'Layout',
    popular: true
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign & Modernization',
    tagline: 'Transform outdated digital baggage into high-performing revenue assets',
    shortDescription: 'Transform outdated, slow, or low-converting websites into modern, professional, and conversion-focused digital experiences.',
    longDescription: 'If your current website feels like an embarrassing relic of 2018 that fails to generate consistent leads, our redesign service strips away the bloat, modernizes your visual language, and restructures your customer journey to maximize ROI.',
    benefits: [
      'Eliminate visual embarrassment and build immediate client trust upon landing',
      'Fix broken customer journeys and leaky conversion funnels',
      'Preserve and strengthen your existing organic search rankings (Zero SEO loss)',
      'Modernize typography, color palettes, micro-interactions, and visual storytelling',
      'Drastically reduce customer support inquiries with intuitive FAQs and self-serve navigation'
    ],
    whatsIncluded: [
      'Comprehensive Existing Website UX & Analytics Audit',
      'Information Architecture & Content Re-structuring',
      'Modern Visual Identity Overhaul & Modern 3D/Micro-interactions',
      'Technical SEO & URL Redirect Mapping',
      'Performance Optimization & Asset Compression',
      'Responsive Re-engineering for Mobile & Tablet Devices',
      'Conversion Rate Optimization (CRO) Implementation'
    ],
    idealClient: 'Brands with an existing customer base whose current website fails to reflect their true quality, scale, and pricing tier.',
    timeline: '2 to 3 Weeks',
    iconName: 'Sparkles',
    popular: false
  },
  {
    id: 'landing-pages',
    title: 'High-Converting Landing Pages',
    tagline: 'Laser-focused sales pages engineered to turn paid traffic into paid clients',
    shortDescription: 'High-converting landing pages designed specifically to generate leads, qualified enquiries, webinar signups, or product sales.',
    longDescription: 'When you are investing hard-earned capital into Google Ads, Meta Ads, or organic marketing campaigns, every percent in conversion rate directly impacts profitability. Our landing pages are designed with persuasive copywriting rhythms, psychological trigger points, and zero distractions.',
    benefits: [
      'Maximize Return on Ad Spend (ROAS) with single-minded conversion intent',
      'High-contrast value propositions that hook visitors in the first 3 seconds',
      'Strategic social proof placement that neutralizes customer objections before they arise',
      'Sub-second load times that minimize ad bounce rates and lower acquisition costs',
      'A/B test ready structures for rapid campaign scaling and optimization'
    ],
    whatsIncluded: [
      'Conversion Strategy & Offer Framing Session',
      'High-Impact Hero Section & Interactive Visual Elements',
      'Persuasive Visual Layouts for Testimonials & Case Evidence',
      'Interactive Pricing / Package Calculators',
      'Frictionless Multi-Step Lead Capture Form',
      'Pixel & Conversion Tracking Setup (Meta, Google, LinkedIn)',
      'A/B Testing Framework Setup'
    ],
    idealClient: 'Businesses running or preparing to run paid advertising campaigns, product launches, event promotions, or lead-gen magnets.',
    timeline: '1 to 2 Weeks',
    iconName: 'Target',
    popular: true
  },
  {
    id: 'ecommerce-websites',
    title: 'E-commerce & Storefront Design',
    tagline: 'Effortless shopping experiences built to maximize average order value',
    shortDescription: 'Professional online stores designed to make browsing, product discovery, checkout, and inventory management simple and profitable.',
    longDescription: 'Turn casual product browsers into repeat purchasers. We build frictionless e-commerce experiences with intuitive filtering, rich product storytelling, one-click checkout flows, and seamless payment gateway integrations.',
    benefits: [
      'Friction-free checkout experiences that reduce cart abandonment rates',
      'Elevated visual presentation for products that justifies premium price tags',
      'Mobile-optimized shopping flows designed for one-thumb purchasing',
      'Strategic cross-sells and upsells that boost Average Order Value (AOV)',
      'Effortless backend management for catalog updates and inventory tracking'
    ],
    whatsIncluded: [
      'Store Architecture & Catalog Hierarchy Planning',
      'Custom Product Page & Collection Page Layouts',
      'Sticky Add-to-Cart & Quick View Micro-interactions',
      'Secure Multi-Currency Payment Gateway Configuration',
      'Customer Review & Social Proof Integrations',
      'Transactional Email Templates & Order Confirmation Flow',
      'Inventory & Shipping Rule Configurations'
    ],
    idealClient: 'Direct-to-consumer (DTC) brands, boutique retailers, and creators looking to sell merchandise or physical products online.',
    timeline: '3 to 5 Weeks',
    iconName: 'ShoppingBag',
    popular: false
  },
  {
    id: 'mobile-responsive-design',
    title: 'Mobile-First Responsive Engineering',
    tagline: '70%+ of your visitors are on mobile. Make their experience unforgettable.',
    shortDescription: 'Ensure your website looks, feels, and performs like a native mobile app across phones, foldables, tablets, and oversized displays.',
    longDescription: 'Desktop-only thinking is dead. We design every interface from the mobile screen outward, ensuring touch targets are ergonomic, thumb-friendly navigation is seamless, text is effortlessly legible, and load speeds are blistering on cellular data networks.',
    benefits: [
      'App-like feel with smooth gesture navigation and responsive bottom sheets',
      'Zero awkward pinching, horizontal zooming, or clipped text elements',
      'Drastically reduced mobile bounce rates that drive immediate phone calls and form fills',
      'Compliance with Google’s Mobile-First Indexing algorithms for maximum organic search traffic',
      'Optimized asset weights that respect user mobile data bandwidth'
    ],
    whatsIncluded: [
      'Mobile-First Layout Prototyping & Breakpoint Calibration',
      'Ergonomic Touch-Target Sizing (48px+ minimum)',
      'Custom Collapsible Navigation & Bottom Sticky CTA bars',
      'Adaptive Asset & Image Serving (WebP / AVIF responsive sets)',
      'Cross-Device Testing on iOS & Android devices',
      'Gesture & Scroll Performance Optimization'
    ],
    idealClient: 'Local service businesses, restaurants, contractors, and busy executives whose target buyers predominantly browse on mobile.',
    timeline: 'Included in all web projects',
    iconName: 'Smartphone',
    popular: false
  },
  {
    id: 'website-optimization',
    title: 'Website Optimization & Technical SEO',
    tagline: 'Supercharge page speed, search visibility, and organic lead flow',
    shortDescription: 'Improve website structure, usability, core web vitals speed, SEO fundamentals, and conversion opportunities.',
    longDescription: 'A gorgeous website that no one finds or that takes 6 seconds to load is a liability. We optimize every layer of your digital stack—from code minification and asset compression to search schema markup and conversion rate optimization.',
    benefits: [
      'Score 90+ on Google PageSpeed Insights & Core Web Vitals audits',
      'Climb Google organic rankings for high-intent local and national keywords',
      'Reduce page load times from 5+ seconds down to under 1.2 seconds',
      'Fix technical SEO crawl errors, broken links, and missing canonical tags',
      'Uncover hidden conversion friction points with heatmap and funnel audits'
    ],
    whatsIncluded: [
      'Comprehensive Core Web Vitals & Performance Audit',
      'Code Minification, Lazy Loading & CDN Caching Setup',
      'Structured Data (JSON-LD) Schema Markup Implementation',
      'On-Page Semantic Tagging & Meta Architecture Overhaul',
      'Conversion Friction Identification & Quick-Fix Roadmap',
      'Before & After Performance Report Metrics'
    ],
    idealClient: 'Businesses with existing web platforms suffering from sluggish load times, declining search rankings, or high bounce rates.',
    timeline: '1 to 2 Weeks',
    iconName: 'Gauge',
    popular: false
  }
];
