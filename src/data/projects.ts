import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'lumiere-studios',
    title: 'Lumière Visual Studio',
    clientName: 'Lumière Editorial & Portrait Photography',
    industry: 'Photography',
    tagline: 'High-end visual showcase engineered for commercial client bookings',
    shortDescription: 'An immersive editorial photography portfolio crafted with fluid kinetic transitions, dynamic full-bleed galleries, and a high-converting client booking funnel.',
    fullDescription: 'Lumière Studios required a digital transformation to shift from casual Instagram inquiries to high-ticket commercial bookings. We designed a moody, minimalist showcase emphasizing visual hierarchy, ultra-fast image delivery via modern formats, and an interactive inquiry flow.',
    challenge: 'Their existing website was sluggish, cluttered, and failing to convert luxury brand art directors who needed to review portfolios rapidly on both desktop and mobile.',
    solution: 'Designed an editorial-grade web experience with dark luxury aesthetics, masonry grid transitions, high-contrast typography, and a frictionless booking scheduler.',
    results: [
      { label: 'Booking Inquiries', value: '+142%' },
      { label: 'Avg. Session Duration', value: '3m 48s' },
      { label: 'Mobile PageSpeed Score', value: '98/100' }
    ],
    servicesProvided: ['Website Design', 'UI/UX Strategy', 'Mobile Optimization', 'Interactive Portfolio Gallery'],
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    featured: true,
    year: '2025',
    accentColor: '#38bdf8',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Cloudinary CDN']
  },
  {
    id: 'apex-detailing-co',
    title: 'Apex Hyper-Detailing Co.',
    clientName: 'Apex Precision Automotive & Ceramic Coating',
    industry: 'Automotive & Detailing',
    tagline: 'Precision booking engine for exotic and luxury vehicle protection',
    shortDescription: 'A stealth, high-impact web presence featuring interactive package builders, ceramic protection visualizers, and instant quote calculation for exotic car owners.',
    fullDescription: 'Apex Detailing needed a digital presence matching the craftsmanship of $300k+ supercar detailing. We crafted a high-octane dark interface with custom interactive package calculators and real-time scheduling.',
    challenge: 'Customers were confused by complex detailing jargon and multi-tiered paint correction packages, resulting in abandoned booking forms.',
    solution: 'Created an intuitive 3-step interactive service selector that transparently explains protection coatings and allows users to book customized packages in under 2 minutes.',
    results: [
      { label: 'Direct Online Bookings', value: '+185%' },
      { label: 'Average Order Value', value: '+$420' },
      { label: 'Form Completion Rate', value: '64%' }
    ],
    servicesProvided: ['Website Redesign', 'Custom Interactive Calculator', 'Conversion Rate Optimization', 'SEO Architecture'],
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    featured: true,
    year: '2025',
    accentColor: '#f59e0b',
    techStack: ['Vite', 'React', 'Tailwind CSS', 'Stripe Integration']
  },
  {
    id: 'pureclean-pro',
    title: 'PureSpace Commercial & Home Care',
    clientName: 'PureSpace Elite Eco-Cleaning',
    industry: 'Cleaning Services',
    tagline: 'Instant square-footage pricing and recurring subscription cleaning platform',
    shortDescription: 'A clean, trustworthy digital platform with an automated estimate generator, recurring service onboarding, and streamlined trust badges for residential & commercial clients.',
    fullDescription: 'PureSpace needed to modernize from manual phone quotations to an automated 24/7 quote engine that quotes accurately based on property type, room count, and cleaning frequency.',
    challenge: 'Losing 70% of potential evening leads due to manual phone-only quotes and an outdated legacy website.',
    solution: 'Engineered a modern, responsive website with instant pricing calculator, live booking calendar, and client review verification integration.',
    results: [
      { label: 'Lead Conversion Rate', value: '+210%' },
      { label: 'Recurring Subscriptions', value: '48% of leads' },
      { label: 'Quote Turnaround Time', value: 'Instant' }
    ],
    servicesProvided: ['Website Design', 'Instant Quote Engine', 'Mobile Responsive Design', 'Local SEO'],
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80',
    featured: true,
    year: '2024',
    accentColor: '#10b981',
    techStack: ['Next.js', 'Tailwind CSS', 'Zapier Automation']
  },
  {
    id: 'elysian-aesthetics',
    title: 'Elysian Skin & Aesthetics Clinic',
    clientName: 'Elysian Medical Spa & Wellness',
    industry: 'Beauty & Wellness',
    tagline: 'Serene luxury aesthetic platform designed to sell high-ticket treatment programs',
    shortDescription: 'A warm, sophisticated digital spa experience blending editorial typography, virtual consultation intake, and treatment outcome galleries.',
    fullDescription: 'Elysian needed an elevated web experience that positioned their clinic as the premier medical spa in their metropolitan area, commanding premium treatment prices.',
    challenge: 'Their previous DIY website felt generic and failed to convey clinical expertise or medical spa luxury.',
    solution: 'Designed a warm luxury aesthetic with gold accents, before-and-after interactive slider widgets, practitioner bio cards, and a VIP consultation funnel.',
    results: [
      { label: 'VIP Consultation Requests', value: '+165%' },
      { label: 'Mobile Engagement', value: '+88%' },
      { label: 'Local Search Rankings', value: '#1 in 4 categories' }
    ],
    servicesProvided: ['Website Design', 'UI/UX Design', 'Before/After Interactive Sliders', 'Mobile Optimization'],
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=600&q=80',
    featured: true,
    year: '2025',
    accentColor: '#ec4899',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 'omakase-culinary',
    title: 'Aura Artisan Dining & Lounge',
    clientName: 'Aura Contemporary Gastronomy',
    industry: 'Food & Hospitality',
    tagline: 'Sensory gastronomic storytelling paired with seamless table reservations',
    shortDescription: 'A moody, cinematic restaurant experience featuring interactive seasonal menus, wine pairings, and a seamless OpenTable reservation integration.',
    fullDescription: 'Aura Gastronomy required an evocative digital portal that builds anticipation for their dining experience and fills high-demand weekend tables weeks in advance.',
    challenge: 'A static PDF menu on a slow website caused 50% mobile bounce rate and countless calls asking about allergies and dietary options.',
    solution: 'Created an interactive visual menu system with dietary filter tags, chef storytelling, sommelier notes, and one-tap reservation booking.',
    results: [
      { label: 'Weekend Table Bookings', value: '100% Filled' },
      { label: 'Mobile Bounce Rate', value: 'Reduced by 62%' },
      { label: 'Private Event Inquiries', value: '+95%' }
    ],
    servicesProvided: ['Website Redesign', 'Interactive Menu System', 'Reservation Integration', 'Performance Tuning'],
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80',
    featured: false,
    year: '2024',
    accentColor: '#8b5cf6',
    techStack: ['React', 'Tailwind CSS', 'OpenTable API']
  },
  {
    id: 'vanguard-capital',
    title: 'Vanguard Growth Advisory',
    clientName: 'Vanguard Strategic M&A Advisory',
    industry: 'Professional Services',
    tagline: 'High-authority digital presence for enterprise advisory and consulting firms',
    shortDescription: 'A sleek, authority-building corporate website with case study breakdowns, deal tombstone repositories, and executive discovery call funnels.',
    fullDescription: 'Vanguard Advisory needed to establish undeniable credibility when pitching $10M–$50M acquisition mandates to institutional investors and business founders.',
    challenge: 'The firm looked like a 1-person boutique online despite managing multi-million dollar corporate transactions.',
    solution: 'Designed an authoritative, architectural web identity featuring interactive deal history, interactive client pitch calculators, and multi-tier contact pathways.',
    results: [
      { label: 'Inbound Mandate Inquiries', value: '+120%' },
      { label: 'Client Trust Rating', value: '99%' },
      { label: 'Average Deal Size', value: '$18.5M' }
    ],
    servicesProvided: ['Website Design', 'Brand Strategy', 'Enterprise UI/UX', 'SEO & Speed Architecture'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    mobileImageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
    featured: false,
    year: '2025',
    accentColor: '#06b6d4',
    techStack: ['Next.js', 'Tailwind CSS', 'HubSpot CRM Integration']
  }
];
