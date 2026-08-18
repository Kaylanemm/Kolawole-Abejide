import React, { useState, useEffect } from 'react';
import { PageId, Project } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS } from './data/projects';
import { ProjectCard } from './components/ProjectCard';
import { ArrowUpRight, Sparkles, Layers, MessageSquare, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Pre-filled contact form state transferred from scope estimator or services
  const [contactInitialService, setContactInitialService] = useState<string>('Custom Website Design');
  const [contactInitialDetails, setContactInitialDetails] = useState<string>('');
  const [contactInitialTimeline, setContactInitialTimeline] = useState<string>('Within 2-4 Weeks');

  // Handle navigation and smooth scroll
  const handleNavigate = (page: PageId, sectionId?: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleApplyScopeToContact = (scope: {
    projectType: string;
    pages: string;
    features: string[];
    timeline: string;
    summaryText: string;
  }) => {
    setContactInitialService(scope.projectType);
    setContactInitialDetails(scope.summaryText);
    setContactInitialTimeline(scope.timeline);
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSimilarProject = (projectContext?: string) => {
    if (projectContext) {
      setContactInitialDetails(`Inquiry regarding: ${projectContext}`);
    }
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Schema.org Structured Data
  useEffect(() => {
    const scriptId = 'kolawole-schema-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': 'https://kolawole.studio/#service',
          name: 'Kolawole | High-Converting Website Designer',
          url: 'https://www.instagram.com/kolawole.le/',
          email: 'Kolawole.le@gmail.com',
          description: 'High-converting, modern websites designed to turn attention into trust, and visitors into customers for businesses and personal brands.',
          priceRange: '$$',
          sameAs: [
            'https://www.instagram.com/kolawole.le/'
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Website Design Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Custom Website Design'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Website Redesign & Modernization'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'High-Converting Landing Pages'
                }
              }
            ]
          }
        },
        {
          '@type': 'Person',
          '@id': 'https://kolawole.studio/#person',
          name: 'Kolawole',
          jobTitle: 'Website Designer & Digital Strategist',
          email: 'Kolawole.le@gmail.com',
          sameAs: 'https://www.instagram.com/kolawole.le/'
        }
      ]
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#08090d] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 flex flex-col justify-between">
      {/* Sticky Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuoteCalculator={() => {
          if (currentPage !== 'home') {
            setCurrentPage('home');
            setTimeout(() => {
              const el = document.getElementById('project-calculator-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }, 150);
          } else {
            const el = document.getElementById('project-calculator-section');
            el?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

      {/* Main Content Pages */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <HomePage
                onNavigate={handleNavigate}
                onOpenProjectModal={(proj) => setActiveProject(proj)}
                onApplyScopeToContact={handleApplyScopeToContact}
              />
            </motion.div>
          )}

          {currentPage === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AboutPage onNavigate={handleNavigate} />
            </motion.div>
          )}

          {currentPage === 'services' && (
            <motion.div
              key="services-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ServicesPage
                onNavigate={handleNavigate}
                onSelectServiceForContact={(svcTitle) => {
                  setContactInitialService(svcTitle);
                }}
              />
            </motion.div>
          )}

          {currentPage === 'work' && (
            <motion.div
              key="work-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="min-h-screen pt-32 pb-24 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <div className="text-center space-y-4 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-xs font-mono text-cyan-300">
                  <Layers className="w-3.5 h-3.5" />
                  CLIENT SHOWCASE ARCHIVE
                </div>
                <h1 className="text-4xl sm:text-6xl font-display font-black text-white leading-tight">
                  Websites Designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">Market Leaders.</span>
                </h1>
                <p className="text-sm sm:text-base text-slate-400">
                  Browse our portfolio of custom websites engineered for Photography, Detailing, Cleaning, Aesthetics, Dining, and Professional Services.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {PROJECTS.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onSelect={(p) => setActiveProject(p)}
                  />
                ))}
              </div>

              {/* Bottom CTA on Work page */}
              <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#131728] to-[#0c0e18] border border-cyan-500/40 text-center space-y-6 max-w-3xl mx-auto shadow-2xl">
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Want your business featured among our success stories?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Let's engineer a digital experience that sets you apart from every competitor in your area.
                </p>
                <button
                  id="work-archive-cta"
                  onClick={() => handleNavigate('contact')}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-[#07090e] font-display font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center gap-2 mx-auto hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ContactPage
                initialService={contactInitialService}
                initialDetails={contactInitialDetails}
                initialTimeline={contactInitialTimeline}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Case Study Modal Viewer */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartProject={handleStartSimilarProject}
      />

      {/* Sticky Quick-Inquiry Floating Button on Mobile */}
      <div className="fixed bottom-4 right-4 z-40 md:hidden">
        <button
          id="sticky-mobile-contact-trigger"
          onClick={() => handleNavigate('contact')}
          className="px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 text-[#07090e] font-display font-bold text-xs uppercase tracking-wider shadow-2xl shadow-cyan-500/50 flex items-center gap-2 border border-cyan-300/40"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Hire Kolawole</span>
        </button>
      </div>

      {/* Reusable Global Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
