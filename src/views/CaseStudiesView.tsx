import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight
} from 'lucide-react';
import { CaseStudyScanner } from '../components/CaseStudyScanner';
import { CinematicElasticSlider } from '../components/CinematicElasticSlider';
import { PageRoute } from '../types';

interface CaseStudiesViewProps {
  initialTab?: 'bridgepulse' | 'railway';
  onNavigate: (page: PageRoute) => void;
}

const FILTER_OPTIONS = [
  "All Deployments", 
  "Railways", 
  "BIM Integration", 
  "Structural Health"
];

export function CaseStudiesView({ initialTab = 'bridgepulse', onNavigate }: CaseStudiesViewProps) {
  const [selectedCase, setSelectedCase] = useState<'bridgepulse' | 'railways' | 'chenab' | null>(null);
  const [activeFilter, setActiveFilter] = useState('All Deployments');

  // Handle drill down to the diagnostics reporter when an elastic slide is triggered
  const handleSelectCase = (id: string) => {
    if (id === 'railways') setSelectedCase('railways');
    if (id === 'digital-twin') setSelectedCase('bridgepulse');
    if (id === 'scan-to-cad') setSelectedCase('chenab');
  };

  // If a specific case study report is currently open, show the high-fidelity diagnostic screen
  if (selectedCase) {
    return (
      <div className="max-w-7xl mx-auto space-y-8 pt-6 px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -15 }}
          className="relative z-10"
        >
          <CaseStudyScanner 
            selectedId={selectedCase} 
            onBack={() => setSelectedCase(null)} 
          />
        </motion.div>
      </div>
    );
  }

  return (
    /* PILLAR 1: PAGE ARCHITECTURE & LAYOUT -- min-h-screen, w-full, flex flex-col, bg-transparent, relative overflow-hidden */
    <div className="min-h-screen w-full flex flex-col pt-24 pb-12 relative overflow-hidden bg-transparent" id="case-studies-page-wrapper">
      
      {/* Background Micro Decorative Grid Lines for high-end feel */}
      <div className="absolute inset-0 bg-cyber-grid opacity-[0.015] pointer-events-none z-0" />

      {/* PILLAR 2: THE HERO HEADER (MISSION CONTROL) */}
      <header className="max-w-7xl mx-auto px-6 lg:px-12 w-full mb-12 relative z-10 flex flex-col items-start" id="portfolio-mission-control-header">
        
        {/* Eyebrow Tag */}
        <div className="text-amber-500 font-mono tracking-[0.3em] text-xs font-bold uppercase mb-4 flex items-center gap-2 select-none">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          <span>SYS_METRIC // DISPATCH ARCHIVE</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tighter drop-shadow-2xl max-w-4xl leading-[0.9]">
          Proven Architecture <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600">
            & Deployments
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-slate-400 font-mono text-sm md:text-base max-w-2xl mt-6 leading-relaxed border-l border-amber-500/25 pl-4">
          Explore our high-fidelity structural health monitoring and Scan-to-BIM digital twin implementations across global infrastructure.
        </p>

        {/* PILLAR 3: INTERACTIVE FILTER NAVIGATION */}
        <div className="flex flex-wrap gap-2.5 mt-8 w-full max-w-3xl" id="portfolio-interactive-filters">
          {FILTER_OPTIONS.map((filter) => {
            const isActive = filter === activeFilter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full border text-xs font-mono tracking-widest uppercase transition-all cursor-pointer select-none ${
                  isActive 
                    ? 'border-amber-500 bg-amber-500/10 text-white shadow-[0_0_15px_rgba(244,129,32,0.35)] font-bold' 
                    : 'border-white/10 bg-slate-900/50 backdrop-blur-md text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {filter === "All Deployments" ? "⚡ " : ""}{filter}
              </button>
            );
          })}
        </div>

      </header>

      {/* PILLAR 4: THE SLIDER MOUNTING ZONE */}
      <section className="w-full flex-grow relative z-20 mt-8" id="slider-mounting-zone-stage">
        
        {/* Edge Fades */}
        <div className="bg-gradient-to-r from-[rgba(2,4,10,0.95)] via-[rgba(2,4,10,0.4)] to-transparent w-16 sm:w-32 absolute left-0 top-0 bottom-0 z-30 pointer-events-none" />
        <div className="bg-gradient-to-l from-[rgba(2,4,10,0.95)] via-[rgba(2,4,10,0.4)] to-transparent w-16 sm:w-32 absolute right-0 top-0 bottom-0 z-30 pointer-events-none" />

        {/* Cinematic Elastic Slider Integration Mount Point */}
        {/* ======================================================== */}
        {/* MOUNT: <CinematicElasticSlider />                           */}
        {/* ======================================================== */}
        <div className="w-full px-4 sm:px-0">
          <CinematicElasticSlider 
            onSelectCase={handleSelectCase} 
            activeFilter={activeFilter}
          />
        </div>
      </section>

      {/* Footer Navigation Back to Core Hub */}
      <footer className="max-w-7xl mx-auto px-6 lg:px-12 w-full mt-12 relative z-10 flex justify-between items-center border-t border-white/5 pt-6">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs font-mono text-slate-400 hover:text-amber-500 uppercase tracking-widest flex items-center gap-2 cursor-pointer focus:outline-none transition-colors group select-none"
        >
          <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Mission Control</span>
        </button>
        
        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider hidden sm:block select-none">
          SYSTEM_LAYER: ACTIVE_DEVICES // COGNITIVE_PIPELINE
        </div>
      </footer>

    </div>
  );
}
