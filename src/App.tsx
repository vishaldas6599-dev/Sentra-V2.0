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
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { SolutionsView } from './views/SolutionsView';
import { ProductsView } from './views/ProductsView';
import { CaseStudiesView } from './views/CaseStudiesView';
import { CorporateView } from './views/CorporateView';
import { NetworkMeshBackground } from './components/NetworkMeshBackground';
import { TelemetryCursor } from './components/TelemetryCursor';
import { ParticleConvergenceCta } from './components/ParticleConvergenceCta';
import Grainient from './components/Aurora';

const GLOBAL_DATA = {
  brand: "Sentra",
  brandSubtitle: "A Clove Technologies Platform",
  contact: {
    email: "sentra@clovetech.com",
    address: "IT SEZ, Hill no.2, Rushikonda, Visakhapatnam, Andhra Pradesh 530045",
    copyright: "© 2026 Clove Technologies Pvt. Ltd. All Rights Reserved."
  }
};

const AmbientBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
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
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-950">
      {/* Cinematic slow-moving Aurora backdrop underlay */}
      <div className="absolute inset-0 opacity-25 mix-blend-screen backdrop-blur-xl bg-white/10">
        <Grainient
          timeSpeed={0.06}
          color1="#0a0f1d" // Subtle deep midnight tone
          color2="#1e293b" // Deep slate blue
          color3="#4a2e05" // Very faint safety-amber sweep representing data flow
          grainAmount={0.04}
          zoom={0.85}
          warpStrength={0.5}
          warpFrequency={2.5}
        />
      </div>

      {/* Dynamic Cyber Grid Levels */}
      <div className="absolute inset-0 cyber-grid opacity-[0.06]" />
      <div className="absolute inset-0 cyber-grid-fine opacity-[0.03]" />
      
      {/* Interactive Cursor Spotlight */}
      <div className="absolute inset-0 spotlight" />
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
    'contact'
  ];
  return valid.includes(hash);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [currentTime, setCurrentTime] = useState('');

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
      } else if (hash === '') {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // trigger initial load check
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll level to trigger Scroll to Top button visibility
  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScrollVisibility, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollVisibility);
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
  };

  return (
    <div className="relative bg-slate-950 text-slate-300 min-h-screen overflow-x-clip selection:bg-amber-500/30 selection:text-black">
      <NetworkMeshBackground />
      <TelemetryCursor />
      <AmbientBackground />
      
      {/* Floating Glass HUD Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      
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
              <CorporateView initialSubView="about" onNavigate={handleNavigate} />
            </PageTransition>
          )}

          {currentPage === 'contact' && (
            <PageTransition key="contact-view">
              <CorporateView initialSubView="contact" onNavigate={handleNavigate} />
            </PageTransition>
          )}

        </AnimatePresence>
      </main>

      {currentPage !== 'contact' && (
        <ParticleConvergenceCta onNavigate={handleNavigate} />
      )}

      {/* Enterprise Professional B2B Footer */}
      <footer className="relative pt-24 pb-16 px-6 overflow-hidden bg-slate-950/40 border-t border-slate-900 mt-20 z-20">
        <div className="absolute inset-0 cyber-grid-fine opacity-[0.02] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
            
            {/* Column 1 info */}
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center relative shadow-[0_0_20px_rgba(245,158,11,0.35)]">
                  <Layers className="w-7 h-7 text-white animate-pulse" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-3xl font-display font-black tracking-tight text-white uppercase leading-none font-extrabold">{GLOBAL_DATA.brand}</span>
                  <span className="text-xs font-mono text-amber-500 tracking-[0.25em] uppercase leading-none mt-2">
                    A Clove Technologies Platform
                  </span>
                </div>
              </div>
              
              <p className="text-base text-slate-300 max-w-md font-sans leading-relaxed">
                We make civil infrastructure smart, safe, and resilient. Our platform provides real-time, easy-to-understand structural health insights for bridges, railways, and high-rise structures worldwide.
              </p>
            </div>

            {/* Column 2 links directory */}
            <div className="md:col-span-3 space-y-4">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-[0.2em] font-black block">Navigation Matrix</span>
              <div className="flex flex-col gap-3 text-sm font-mono text-slate-300 uppercase tracking-wide">
                <button onClick={() => handleNavigate('home')} className="hover:text-amber-500 text-left focus:outline-none cursor-pointer">
                  01 // Home Platform
                </button>
                <button onClick={() => handleNavigate('solutions/shm')} className="hover:text-amber-500 text-left focus:outline-none cursor-pointer">
                  02 // Solutions
                </button>
                <button onClick={() => handleNavigate('products')} className="hover:text-amber-500 text-left focus:outline-none cursor-pointer">
                  03 // Sensing Catalog
                </button>
                <button onClick={() => handleNavigate('case-studies/bridgepulse')} className="hover:text-amber-500 text-left focus:outline-none cursor-pointer">
                  04 // Case Studies
                </button>
                <button onClick={() => handleNavigate('about')} className="hover:text-amber-500 text-left focus:outline-none cursor-pointer">
                  05 // About & FAQ
                </button>
              </div>
            </div>

            {/* Column 3 physical info card */}
            <div className="md:col-span-4 p-8 bg-slate-900/60 border border-slate-800 rounded-2xl relative">
              <span className="text-xs font-mono text-amber-500 uppercase tracking-widest absolute top-0 right-0 p-5 font-bold">Secure Gateway</span>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-[0.2em] font-black block mb-4">Command Connection</span>
              
              <div className="space-y-4 text-sm font-mono text-slate-300">
                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="text-white font-extrabold">{GLOBAL_DATA.contact.email}</span>
                </div>
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="leading-relaxed font-light">{GLOBAL_DATA.contact.address}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-6">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-[0.2em]">
              {GLOBAL_DATA.contact.copyright}
            </span>
            
            <div className="flex items-center gap-6 font-mono text-xs text-slate-400 uppercase font-black">
              <span>LOCAL TIME: {currentTime || "SYNCING..."}</span>
              <span className="hidden sm:inline">|</span>
              <span className="text-amber-500">SYSTEM CERTIFIED COMPLIANT</span>
            </div>
          </div>

        </div>
      </footer>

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
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 p-3 bg-slate-900/90 text-amber-500 hover:text-slate-950 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-400 rounded-xl cursor-pointer focus:outline-none shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 flex items-center justify-center shrink-0 group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
