import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Compass, 
  Shield, 
  Database, 
  Globe, 
  Waves, 
  Layers3, 
  ArrowUpRight 
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PageRoute } from '../types';

interface ServiceItem {
  id: string;
  sysTag: string;
  title: string;
  description: string;
  icon: any;
  route: PageRoute;
  className: string; // Dynamic bento sizing for fully responsive asymmetric grid
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'shm',
    sysTag: 'Core Monitoring // SHM-01',
    title: 'Structural Health Monitoring',
    description: 'Ensure your infrastructure stands the test of time. Our end-to-end SHM solutions combine intelligent sensors, predictive analytics, and edge-based insights to detect structural stress before it becomes a problem.',
    icon: Activity,
    route: 'solutions/shm',
    className: 'md:col-span-2 lg:col-span-2 lg:row-span-2 bg-[#0d1527]/90'
  },
  {
    id: 'bridge-inspection',
    sysTag: 'Asset Visibility // BIA-02',
    title: 'Bridge Inspection Assessment',
    description: 'Ensure complete visibility into your bridge assets. Our drone-based aerial surveys and underwater ROV inspections deliver fast, safe, accurate assessments, uncovering hidden defects and enabling confident maintenance decisions.',
    icon: Compass,
    route: 'solutions/bridge-inspection',
    className: 'md:col-span-1 lg:col-span-1 bg-[#0f172a]/90'
  },
  {
    id: 'fatigue-assessment',
    sysTag: 'Integrity Rating // FRL-03',
    title: 'Fatigue & Residual Life Assessment',
    description: 'Know exactly how much life remains in your assets. Our advanced fatigue analysis, vibration monitoring, and predictive diagnostics help extend service life and prevent unplanned failures.',
    icon: Shield,
    route: 'solutions/fatigue-assessment',
    className: 'md:col-span-1 lg:col-span-1 bg-[#0f172a]/90'
  },
  {
    id: 'asset-monitoring',
    sysTag: 'Proactive Uptime // AMM-04',
    title: 'Asset Monitoring & Management',
    description: 'Gain complete visibility into your critical assets — bridges, tunnels, transformers, or industrial machinery. Our smart monitoring systems enable proactive maintenance and higher uptime.',
    icon: Database,
    route: 'solutions/asset-monitoring',
    className: 'md:col-span-1 lg:col-span-1 bg-[#0f172a]/90'
  },
  {
    id: 'geotechnical',
    sysTag: 'Ground Warning // GFM-05',
    title: 'Geotechnical & Foundation Monitoring',
    description: 'Detect ground movement before it impacts your structure. We monitor soil behavior, pore pressure, settlement, and seismic response to provide early warnings for engineers.',
    icon: Globe,
    route: 'solutions/geotechnical',
    className: 'md:col-span-1 lg:col-span-1 bg-[#0f172a]/90'
  },
  {
    id: 'ndt',
    sysTag: 'Precision Testing // NDT-06',
    title: 'Advanced Non-Destructive Testing (NDT)',
    description: 'Experience precision diagnostics with the latest ultrasonic, GPR, and acoustic technologies. We help you uncover hidden flaws and certify structural integrity — without damaging the asset.',
    icon: Waves,
    route: 'solutions/ndt',
    className: 'md:col-span-1 lg:col-span-1 bg-[#0f172a]/90'
  },
  {
    id: 'topographical',
    sysTag: 'Reality Capture // BIM-07',
    title: 'Topographical Survey & Digital Twins',
    description: 'Acquire high-precision topographical maps, contour layouts, and interactive 3D digital replicas. Our reality capture workflows sync physical elevations with BIM models to create flawless as-built coordination.',
    icon: Layers3,
    route: 'solutions/digital-engineering',
    className: 'md:col-span-1 lg:col-span-2 bg-[#0d1527]/90'
  }
];

interface ServicesMatrixProps {
  onNavigate: (route: PageRoute) => void;
}

export function ServicesMatrix({ onNavigate }: ServicesMatrixProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="w-full space-y-12" id="sentra-services-matrix-container">
      {/* Immersive Header Block with Custom Subtext */}
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_10px_#f59e0b]" />
          <span className="text-amber-500 font-mono text-xs tracking-[0.25em] uppercase font-bold text-glow-amber">
            Technical Service Offerings
          </span>
        </div>
        
        <h2 className="text-3xl md:text-5.5xl font-black font-display text-white uppercase tracking-tight">
          Our Core Solutions
        </h2>
        
        <p className="text-sm md:text-base text-slate-330 font-sans font-light leading-relaxed max-w-2xl mx-auto">
          Smart digital solutions that drive real results. We connect advanced technology, field-grade sensors, and civil engineering intelligence to protect public safety and increase operational uptime.
        </p>
      </div>

      {/* Asymmetric Bento Grid layout using SpotlightCard component */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[260px] lg:auto-rows-[240px] xl:auto-rows-[250px] max-w-7xl mx-auto px-4 md:px-0">
        {SERVICES_DATA.map((item, index) => {
          const Icon = item.icon;
          const isHovered = hoveredId === item.id;

          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.route)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group select-none relative rounded-3xl overflow-hidden cursor-pointer transition-transform duration-300 transform hover:scale-[1.015] ${item.className}`}
              id={`services-matrix-${item.id}`}
            >
              <SpotlightCard 
                className="w-full h-full flex flex-col justify-between"
                spotlightColor="rgba(245, 129, 32, 0.16)"
              >
                {/* Visual outline laser-sweep simulation overlay when hovered */}
                <AnimatePresence>
                  {isHovered && (
                    <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-[24px] overflow-visible z-20">
                      <motion.rect
                        x="0.75"
                        y="0.75"
                        width="calc(100% - 1.5px)"
                        height="calc(100% - 1.5px)"
                        rx="23.25"
                        fill="none"
                        stroke="#f48120"
                        strokeWidth="1.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        exit={{ pathLength: 0 }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                      />
                    </svg>
                  )}
                </AnimatePresence>

                {/* Grid Metadata and Interactive Animated Icon */}
                <div className="w-full flex justify-between items-start relative z-10">
                  <span className="text-[11px] font-mono text-amber-500 font-bold uppercase tracking-[0.15em]">
                    {item.sysTag}
                  </span>

                  {/* Icon with micro-interactions: slight bounce or spring scale */}
                  <motion.div 
                    animate={isHovered ? {
                      y: [-2, 4, -1, 1, 0],
                      scale: 1.15,
                      borderColor: "rgba(244, 129, 32, 0.4)",
                      backgroundColor: "rgba(244, 129, 32, 0.15)",
                      color: "#ffffff"
                    } : {
                      y: 0,
                      scale: 1,
                      borderColor: "rgba(255, 255, 255, 0.08)",
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                      color: "rgba(255, 255, 255, 0.5)"
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15
                    }}
                    className="p-3 rounded-xl border flex items-center justify-center text-slate-400"
                  >
                    <motion.div
                      initial={{ scale: 0.3, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 18,
                        delay: index * 0.08 + 0.1
                      }}
                      className="flex items-center justify-center"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Service Details Main Content Column */}
                <div className="space-y-2 mt-4 flex-1 flex flex-col justify-end relative z-10">
                  <h3 className="text-xl font-display font-black uppercase text-white group-hover:text-amber-500 transition-colors tracking-tight leading-none">
                    {item.title}
                  </h3>
                  
                  {/* Highly legible and styled descriptions */}
                  <p className="text-xs sm:text-sm text-slate-300 font-sans font-light leading-relaxed max-w-full group-hover:text-white transition-colors duration-300 line-clamp-3 md:line-clamp-4">
                    {item.description}
                  </p>
                </div>

                {/* Interactive Action Indicators */}
                <div className="w-full border-t border-white/5 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-4 relative z-10 font-bold">
                  <span>DEPLOYED_ACTIVE</span>
                  <span className="flex items-center gap-1 text-amber-500 group-hover:translate-x-1 hover:text-white transition-all font-bold">
                    <span>ACCESS CORE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </SpotlightCard>
            </div>
          );
        })}
      </div>

      {/* Interactive trust trigger call-out */}
      <div className="text-center pt-6">
        <p className="text-sm text-slate-400 font-sans font-light">
          Your infrastructure deserves more than generic solutions. Partner with Sentra and discover data-driven reliability.{' '}
          <button 
            onClick={() => onNavigate('contact')}
            className="text-amber-500 uppercase font-mono font-bold tracking-wider hover:text-white underline hover:no-underline ml-1.5 transition-colors cursor-pointer"
          >
            Speak with an Expert
          </button>
        </p>
      </div>
    </div>
  );
}
