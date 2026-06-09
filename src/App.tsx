import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { 
  Layers, 
  Mail, 
  MapPin, 
  Clock,
  ArrowUp
} from 'lucide-react';

import { PageRoute } from './types';
import { CinematicNavbar } from './components/CinematicNavbar';
import { HomeView } from './views/HomeView';
import { SolutionsView } from './views/SolutionsView';
import { ProductsView } from './views/ProductsView';
import { CaseStudiesView } from './views/CaseStudiesView';
import { CorporateView } from './views/CorporateView';
import { PartnershipsView } from './views/PartnershipsView';
import { AboutUsView } from './views/AboutUsView';
import { NetworkMeshBackground } from './components/NetworkMeshBackground';
import { MagneticFooter } from './components/MagneticFooter';
import { VoiceController } from './components/VoiceController';
import Grainient from './components/Aurora';
import { ThemeProvider, useTheme } from './ThemeContext';
import { CinematicContactStepper } from './components/CinematicContactStepper';

const GLOBAL_DATA = {
  brand: "Sentra",
  brandSubtitle: "A Clove Technologies Platform",
  contact: {
    email: "sentra@clovetech.com",
    address: "IT SEZ, Hill no.2, Rushikonda, Visakhapatnam, Andhra Pradesh 530045",
    copyright: "© 2026 Clove Technologies Pvt. Ltd. All Rights Reserved."
  }
};

const BACKGROUND_IMAGES: Record<string, string> = {
  home: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=2000',
  solutions: 'https://images.unsplash.com/photo-1508847154043-be12a728cfda?auto=format&fit=crop&q=80&w=2000',
  products: 'https://images.unsplash.com/photo-1513828583848-c250901dbdf2?auto=format&fit=crop&q=80&w=2000',
  caseStudies: 'https://images.unsplash.com/photo-1473163928189-364b2c4e1135?auto=format&fit=crop&q=80&w=2000',
  about: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000',
  contact: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=2000'
};

const getBackgroundForRoute = (route: PageRoute): string => {
  if (route === 'home') return BACKGROUND_IMAGES.home;
  if (route.startsWith('solutions/')) return BACKGROUND_IMAGES.solutions;
  if (route === 'products') return BACKGROUND_IMAGES.products;
  if (route.startsWith('case-studies')) return BACKGROUND_IMAGES.caseStudies;
  if (route === 'about') return BACKGROUND_IMAGES.about;
  if (route === 'contact') return BACKGROUND_IMAGES.contact;
  return BACKGROUND_IMAGES.home;
};

const AmbientBackground = ({ currentPage }: { currentPage: PageRoute }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgImage = getBackgroundForRoute(currentPage);
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  // Track mouse coordinates for the interactive spotlight HUD element
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const x = e.clientX;
        const y = e.clientY;
        containerRef.current.style.setProperty('--mouse-x', `${x}px`);
        containerRef.current.style.setProperty('--mouse-y', `${y}px`);
      }
    };
    
    // Initialize centered mouse values before mouse starts moving to prevent layout jumps
    if (containerRef.current) {
      containerRef.current.style.setProperty('--mouse-x', `${window.innerWidth / 2}px`);
      containerRef.current.style.setProperty('--mouse-y', `${window.innerHeight / 2}px`);
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className={`fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-500 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      
      {/* 1. Epic Photographic Backdrop with Continuous Slow-Motion Breeding Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bgImage}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            scale: [1.02, 1.07, 1.02]
          }}
          exit={{ opacity: 0 }}
          transition={{ 
            opacity: { duration: 1.2, ease: "easeInOut" },
            scale: { duration: 25, repeat: Infinity, ease: "linear" }
          }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-referrer transition-all duration-700"
          style={{ 
            backgroundImage: `url("${bgImage}")`,
            filter: isDark 
              ? 'brightness(0.18) contrast(1.15) saturate(0.65) blur(1.5px)' 
              : 'brightness(0.9) contrast(0.95) saturate(0.92)'
          }}
        />
      </AnimatePresence>

      {/* 2. Global Color Grade: Heavy gradient from top and bottom to create cinematic contrast */}
      <div className={`absolute inset-0 transition-all duration-500 z-1 ${
        isDark 
          ? 'bg-gradient-to-b from-slate-950/95 via-slate-950/65 to-slate-950/95 mix-blend-multiply' 
          : 'bg-gradient-to-b from-slate-50/90 via-slate-100/50 to-slate-200/80 mix-blend-multiply'
      }`} />
      
      <div className={`absolute inset-0 transition-all duration-500 z-1 ${
        isDark 
          ? 'bg-gradient-to-tr from-amber-500/[0.015] via-transparent to-cyan-500/[0.015]' 
          : 'bg-gradient-to-tr from-amber-500/[0.005] via-transparent to-cyan-500/[0.005]'
      }`} />

      {/* 3. Subtle Vignette Shadow Border Frame */}
      <div className={`absolute inset-0 pointer-events-none z-1 transition-all duration-500 ${
        isDark 
          ? 'shadow-[inset_0_0_150px_rgba(0,0,0,0.95)]' 
          : 'shadow-[inset_0_0_120px_rgba(255,255,255,0.7)]'
      }`} />

      {/* 4. Fine Cyber Guidelines Grids Overlay */}
      <div className={`absolute inset-0 cyber-grid z-1 transition-all duration-500 ${isDark ? 'opacity-[0.025]' : 'opacity-[0.01]'}`} />
      <div className={`absolute inset-0 cyber-grid-fine z-1 transition-all duration-500 ${isDark ? 'opacity-[0.012]' : 'opacity-[0.004]'}`} />
      
      {/* 5. Interactive Cursor Spotlight */}
      <div className="absolute inset-0 spotlight z-1" />
    </div>
  );
};

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
};

function isValidRoute(hash: string): boolean {
  const valid: string[] = [
    'home',
    'solutions/shm',
    'solutions/ndt',
    'solutions/bridge-inspection',
    'solutions/asset-monitoring',
    'solutions/geotechnical',
    'solutions/fatigue-assessment',
    'solutions/digital-engineering',
    'products',
    'case-studies',
    'case-studies/bridgepulse',
    'about',
    'contact',
    'partnerships'
  ];
  return valid.includes(hash);
}

function AppContent() {
  const { theme } = useTheme();
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [currentTime, setCurrentTime] = useState('');
  const [isContactStepperOpen, setIsContactStepperOpen] = useState(false);

  // Handle Synchronized UTC Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.getUTCFullYear() + '-' + 
        String(now.getUTCMonth()+1).padStart(2, '0') + '-' + 
        String(now.getUTCDate()).padStart(2, '0') + ' ' + 
        String(now.getUTCHours()).padStart(2, '0') + ':' + 
        String(now.getUTCMinutes()).padStart(2, '0') + ':' + 
        String(now.getUTCSeconds()).padStart(2, '0') + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Hash router synchronization
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (isValidRoute(hash)) {
        setCurrentPage(hash as PageRoute);
        if (hash === 'contact') {
          setIsContactStepperOpen(true);
        }
      } else if (hash === '') {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // trigger initial load check
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll level to trigger Scroll to Top button visibility & scroll-based glass glow hue shifts
  useEffect(() => {
    const handleScrollEffects = () => {
      // Toggle button visibility
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Compute scroll percentage precisely
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;
      
      // Interpolate hue from 24 (Brand Orange Theme) to 180 (Aesthetic Midnight Teal) as the user scrolls
      const hue = Math.round(24 + scrollPercent * 156);
      
      document.documentElement.style.setProperty('--scroll-hue', `${hue}`);
      document.documentElement.style.setProperty('--scroll-percent', `${scrollPercent.toFixed(4)}`);
    };

    // Run once on load to initialize correct styles instantly
    handleScrollEffects();

    window.addEventListener('scroll', handleScrollEffects, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollEffects);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'contact') {
      setIsContactStepperOpen(true);
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`relative min-h-screen overflow-x-clip selection:bg-amber-500/30 selection:text-black transition-colors duration-500 ${
      isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-50 text-slate-800'
    }`}>
      <NetworkMeshBackground />
      <AmbientBackground currentPage={currentPage} />
      
      {/* Floating Glass HUD Navigation */}
      <CinematicNavbar currentPage={currentPage} onNavigate={handleNavigate} />
      
      {/* Primary Page Layout Body */}
      <main className={`relative z-10 ${currentPage === 'home' ? 'pt-0 pb-0 px-0' : 'pt-36 pb-12 px-4 md:px-8'}`}>
        <AnimatePresence mode="wait">
          
          {currentPage === 'home' && (
            <PageTransition key="home-view">
              <HomeView onNavigate={handleNavigate} />
            </PageTransition>
          )}

          {currentPage.startsWith('solutions/') && (
            <PageTransition key={`solutions-view-${currentPage}`}>
              <SolutionsView 
                subRoute={currentPage.replace('solutions/', '') as any} 
                onNavigate={handleNavigate} 
              />
            </PageTransition>
          )}

          {currentPage === 'products' && (
            <PageTransition key="products-view">
              <ProductsView onNavigate={handleNavigate} />
            </PageTransition>
          )}

          {(currentPage === 'case-studies' || currentPage === 'case-studies/bridgepulse') && (
            <PageTransition key={`case-studies-view-${currentPage}`}>
              <CaseStudiesView 
                initialTab={currentPage === 'case-studies/bridgepulse' ? 'bridgepulse' : 'railway'} 
                onNavigate={handleNavigate} 
              />
            </PageTransition>
          )}

          {currentPage === 'about' && (
            <PageTransition key="about-view">
              <AboutUsView onNavigate={handleNavigate} />
            </PageTransition>
          )}

          {currentPage === 'contact' && (
            <PageTransition key="contact-view">
              <CorporateView initialSubView="contact" onNavigate={handleNavigate} onOpenStepper={() => setIsContactStepperOpen(true)} />
            </PageTransition>
          )}

          {currentPage === 'partnerships' && (
            <PageTransition key="partnerships-view">
              <PartnershipsView onNavigate={handleNavigate} />
            </PageTransition>
          )}

        </AnimatePresence>
      </main>

      <MagneticFooter onNavigate={handleNavigate} currentPage={currentPage} />

      {/* Voice Recognition Uplink & Interactive Telemetry Report Terminal */}
      <VoiceController onNavigate={handleNavigate} currentPage={currentPage} />

      {/* Dynamic Cyber-styled HUD Scroll to Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="global-scroll-to-top-btn"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleScrollToTop}
            className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 p-3 rounded-xl cursor-pointer focus:outline-none transition-all duration-300 flex items-center justify-center shrink-0 group ${
              theme === 'light'
                ? 'bg-white text-amber-600 hover:text-white hover:bg-amber-600 border border-slate-200 shadow-lg shadow-slate-200/50'
                : 'bg-slate-900/90 text-amber-500 hover:text-slate-950 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-400 shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]'
            }`}
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
          </motion.button>
        )}
      </AnimatePresence>

      <CinematicContactStepper isOpen={isContactStepperOpen} onClose={() => setIsContactStepperOpen(false)} />
    </div>
  );
}

import { LanguageProvider } from './LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </LanguageProvider>
  );
}
