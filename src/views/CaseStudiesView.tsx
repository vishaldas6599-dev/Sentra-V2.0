import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Info, 
  Train,
  Sliders,
  Compass,
  Zap,
  Radio,
  Clock,
  Gauge,
  Cpu,
  Eye,
  Camera,
  Layers3,
  Waves
} from 'lucide-react';
import { BridgePulseScanner } from '../components/BridgePulseScanner';
import { CaseStudyScanner } from '../components/CaseStudyScanner';
import { PageRoute } from '../types';

interface CaseStudiesViewProps {
  initialTab?: 'bridgepulse' | 'railway';
  onNavigate: (page: PageRoute) => void;
}

// Parallax 3D Perspective Card Component
interface ParallaxCardProps {
  title: string;
  category: string;
  description: string;
  metrics: { label: string; value: string; sub?: string }[];
  visualizer: React.ReactNode;
  isActive: boolean;
  onClick?: () => void;
}

function ParallaxCaseStudyCard({ title, category, description, metrics, visualizer, isActive, onClick }: ParallaxCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const tiltX = coords.y * -9;  // subtle visual vertical tilt
  const tiltY = coords.x * 9;   // subtle horizontal tilt

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative w-[85vw] md:w-[70vw] max-w-5xl h-[540px] bg-slate-900/45 border rounded-[2.5rem] p-6 md:p-10 flex flex-col lg:flex-row items-stretch justify-between gap-6 md:gap-12 transition-all duration-500 overflow-hidden shadow-[10px_15px_45px_rgba(0,0,0,0.8)] cursor-pointer ${
        isActive ? 'border-amber-500/30 hover:border-amber-500/80 shadow-[0_0_20px_rgba(245,158,11,0.08)]' : 'border-slate-800 opacity-60'
      }`}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${isHovered ? 1.015 : 1})`,
      }}
    >
      {/* Background physical rebar lines pattern reflecting parallax orientation */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.2] mix-blend-screen transition-transform duration-300"
        style={{
          transform: `translate3d(${coords.x * -18}px, ${coords.y * -18}px, 5px) scale(1.1)`,
          backgroundImage: 'radial-gradient(circle, rgba(245, 158, 11, 0.12) 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Frame border highlight */}
      <div 
        className="absolute inset-0 border border-dashed border-amber-500/10 rounded-[2.5rem] pointer-events-none transition-transform duration-300"
        style={{
          transform: `translate3d(${coords.x * 10}px, ${coords.y * 10}px, 15px)`,
        }}
      />

      {/* Left Text / Metrics Section with high 3D perspective separation */}
      <div 
        className="flex-1 flex flex-col justify-between space-y-6 transition-transform duration-300 z-10"
        style={{
          transform: `translate3d(${coords.x * 22}px, ${coords.y * 22}px, 65px)`,
        }}
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-amber-500 font-mono text-xs tracking-widest block uppercase font-bold">
              {category}
            </span>
            <h3 className="text-xl md:text-3xl font-display font-black text-white uppercase tracking-tight leading-none text-glow select-none">
              {title}
            </h3>
          </div>
          
          <p className="text-sm sm:text-base text-slate-300 font-sans font-light leading-relaxed">
            {description}
          </p>
          {onClick && (
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-500 font-black tracking-widest uppercase">
              <span className="border border-amber-500/25 bg-amber-500/5 px-3 py-1.5 rounded-md hover:bg-amber-500/15 hover:border-amber-400 hover:text-white transition-all duration-300">
                → Click card to read diagnostic reports
              </span>
            </div>
          )}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-3">
          {metrics.map((m, idx) => (
            <div 
              key={idx} 
              className="p-3 bg-slate-950/90 border border-slate-800 rounded-xl space-y-1.5 shadow-[4px_6px_15px_rgba(0,0,0,0.6)]"
              style={{
                transform: `translate3d(0, 0, ${40 + idx * 10}px)`,
              }}
            >
              <span className="text-sm sm:text-base font-mono text-[#00ffc2] font-black block leading-none">{m.value}</span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-400 block leading-tight uppercase tracking-wider font-semibold">{m.label}</span>
              {m.sub && (
                <span className="text-[9px] sm:text-[11px] font-sans text-slate-500 block leading-tight pt-0.5">{m.sub}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Visualizer Section - Deep depth layer */}
      <div 
        className="flex-1 flex items-center justify-center relative transition-transform duration-300 z-0 h-[200px] lg:h-auto"
        style={{
          transform: `translate3d(${coords.x * 12}px, ${coords.y * 12}px, 35px)`,
        }}
      >
        <div className="w-full h-full flex items-center justify-center">
          {visualizer}
        </div>
      </div>

    </div>
  );
}

// Custom Waveform/Load-deflection analyzer visualizer
const RailwayWaveformVisualizer = () => {
  return (
    <div className="relative w-full h-full max-h-[300px] aspect-[4/3] rounded-[2.5rem] bg-[#020409]/95 border border-slate-900 p-6 overflow-hidden flex flex-col justify-between select-none shadow-[inset_0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Train className="w-4 h-4 text-amber-500 animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-[#f59e0b] uppercase font-bold">Rail Deflection Feed</span>
        </div>
        <span className="bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded font-mono text-xs text-amber-400 font-bold">
          SYS_LOG: OK
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center relative my-3 bg-[#010204] rounded-xl border border-white/5 overflow-hidden p-3 min-h-[140px]">
        <div className="absolute inset-0 bg-cyber-grid-fine opacity-[0.03]" />
        
        <svg viewBox="0 0 200 80" className="w-full h-full overflow-visible">
          <line x1="0" y1="40" x2="200" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          
          {/* Parallax dynamic dynamic loads layout */}
          <motion.path 
            d="M 0,40 Q 25,20 50,40 T 100,40 T 150,40 T 200,40" 
            fill="none" 
            stroke="#f59e0b" 
            strokeWidth="1.5" 
            opacity="0.75"
            animate={{
              d: [
                "M 0,40 Q 25,15 50,40 T 100,40 T 150,40 T 200,40",
                "M 0,40 Q 25,65 50,40 T 100,40 T 150,40 T 200,40",
                "M 0,40 Q 25,15 50,40 T 100,40 T 150,40 T 200,40"
              ]
            }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          />

          <motion.path 
            d="M 0,40 Q 20,55 40,40 T 80,40 T 120,40 T 160,40 T 200,40" 
            fill="none" 
            stroke="#00ffc2" 
            strokeWidth="1" 
            opacity="0.4"
            animate={{
              d: [
                "M 0,40 Q 20,30 40,40 T 80,40 T 120,40 T 160,40 T 200,40",
                "M 0,40 Q 20,60 40,40 T 80,40 T 120,40 T 160,40 T 200,40",
                "M 0,40 Q 20,30 40,40 T 80,40 T 120,40 T 160,40 T 200,40"
              ]
            }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          />
        </svg>

        <div className="absolute bottom-1.5 left-2.5 font-mono text-[9px] text-slate-500 uppercase tracking-widest leading-none">
          Dynamic strain telemetry: nominal
        </div>
      </div>

      <div className="flex justify-between items-center text-xs font-mono text-slate-500 pt-3 border-t border-white/5">
        <span className="flex items-center gap-1">
          <Sliders className="w-3.5 h-3.5 text-amber-500" />
          RAIL_STATION_GRID
        </span>
        <span>SLOPE CALIBRATION: ACTIVE</span>
      </div>
    </div>
  );
};

// Chenab Gorge Gigastructure Acoustic Sensor Visualizer
const ChenabVisualizer = () => {
  return (
    <div className="relative w-full h-full max-h-[300px] aspect-[4/3] rounded-[2.5rem] bg-[#020409]/95 border border-slate-900 p-6 overflow-hidden flex flex-col justify-between shadow-[inset_0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-amber-500 animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-[#f59e0b] uppercase font-bold">Gorge Arch Acoustics</span>
        </div>
        <span className="bg-[#00ffc2]/10 border border-[#00ffc2]/20 px-2 py-0.5 rounded font-mono text-[10px] text-[#00ffc2] font-black animate-pulse uppercase">
          Structural Warning Shield Live
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center relative my-3 min-h-[140px]">
        <svg className="w-full h-full max-h-40 px-2 overflow-visible" viewBox="0 0 320 160">
          <path d="M 0,160 L 55,115 L 75,160 Z" fill="#080d15" stroke="rgba(255,255,255,0.03)" />
          <path d="M 320,160 L 265,115 L 245,160 Z" fill="#080d15" stroke="rgba(255,255,255,0.03)" />

          {/* Majestic Arched Wireframe Span */}
          <path d="M 45,115 Q 160,25 275,115" fill="none" stroke="rgba(245,158,11,0.15)" strokeWidth="4.5" />
          <path d="M 45,115 Q 160,25 275,115" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 3" />
          
          {/* Physical Deck Slab */}
          <line x1="10" y1="55" x2="310" y2="55" stroke="#101927" strokeWidth="3" />
          <line x1="10" y1="55" x2="310" y2="55" stroke="#f59e0b" strokeWidth="0.8" />

          {/* Structural Braces */}
          <line x1="90" y1="55" x2="90" y2="120" stroke="rgba(255,255,255,0.05)" />
          <line x1="130" y1="55" x2="130" y2="85" stroke="rgba(255,255,255,0.05)" />
          <line x1="190" y1="55" x2="190" y2="85" stroke="rgba(255,255,255,0.05)" />
          <line x1="230" y1="55" x2="230" y2="120" stroke="rgba(255,255,255,0.05)" />

          {/* Active Sensor Nodes on Arc */}
          <circle cx="160" cy="38" r="3" fill="#f59e0b" className="animate-pulse" />
          <circle cx="160" cy="38" r="8" stroke="#f59e0b" strokeWidth="0.6" strokeDasharray="2 2" className="animate-spin-slow" />
          
          <line x1="160" y1="38" x2="215" y2="20" stroke="#f59e0b" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
          <text x="220" y="23" fill="#f59e0b" fontSize="6" fontFamily="monospace" fontWeight="bold">EMISSION: ACCELERATED</text>
        </svg>
      </div>

      <div className="flex justify-between items-center text-xs font-mono text-slate-500 pt-3 border-t border-white/5">
        <span>PRE-EMPTIVE SEISMIC ARRAY</span>
        <span>ACCURACY: ±0.015°</span>
      </div>
    </div>
  );
};

// Introduction panel visualizer
const OverviewVisualizer = () => {
  return (
    <div className="relative w-full h-full max-h-[300px] aspect-[4/3] rounded-[2.5rem] bg-[#020409]/95 border border-slate-900 p-6 overflow-hidden flex flex-col justify-between shadow-[inset_0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-500 animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-amber-500 uppercase font-black">SENTRA_STAT_DASHBOARD</span>
        </div>
        <span className="bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-mono text-xs text-emerald-400 font-bold">
          SECURE_OK
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center space-y-3 font-mono text-xs text-slate-400 px-2">
        <div className="flex justify-between items-center border-b border-white/5 pb-2">
          <span>Active Field Sensors</span>
          <strong className="text-white text-sm">3,850+ Nodes</strong>
        </div>
        <div className="flex justify-between items-center border-b border-white/5 pb-2">
          <span>Platform Availability</span>
          <strong className="text-white text-sm">99.99% SLA</strong>
        </div>
        <div className="flex justify-between items-center border-b border-white/5 pb-2">
          <span>Accuracy Tolerance</span>
          <strong className="text-amber-500 text-sm">±0.04 mm Limit</strong>
        </div>
      </div>

      <div className="flex justify-between items-center text-xs font-mono text-slate-500 pt-3 border-t border-white/5">
        <span>SCROLL DOWN TO PROGRESS</span>
        <span>INTELLIGENT DYNAMICS</span>
      </div>
    </div>
  );
};

export function CaseStudiesView({ initialTab = 'bridgepulse', onNavigate }: CaseStudiesViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState(0);
  const [hoveredCapability, setHoveredCapability] = useState<'crack' | 'rust' | 'timeseries' | 'degradation' | null>(null);
  const [selectedCase, setSelectedCase] = useState<'bridgepulse' | 'railways' | 'chenab' | null>(null);

  // Scroll Progress capture
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Calculate high resolution translation matrices
  // 4 panels overall, translating from 0% left to -75% to reveal all panels
  const xTranslation = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const progressLineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "calc(100% - 5rem)"]);

  // Detect which case study is centered in the viewport
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.18) {
      setActiveNode(0);
    } else if (latest < 0.48) {
      setActiveNode(1);
    } else if (latest < 0.78) {
      setActiveNode(2);
    } else {
      setActiveNode(3);
    }
  });

  // Smooth scroll trigger mapper
  const scrollToNode = (idx: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    
    // Total height mapping length
    const totalHeight = container.clientHeight - window.innerHeight;
    const targetScroll = absoluteTop + (idx / 3) * totalHeight;
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  // Keep track of the initial tab navigation scroll
  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialTab === 'railway') {
        scrollToNode(2);
      } else if (initialTab === 'bridgepulse') {
        scrollToNode(1);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [initialTab]);

  if (selectedCase) {
    return (
      <div className="max-w-7xl mx-auto space-y-8 pt-6">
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
    <div className="space-y-12">
      
      {/* Upper Static Welcome Panel */}
      <div className="max-w-4xl space-y-6">
        <div className="inline-flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f48120]" />
          <span className="text-amber-500 font-mono text-xs tracking-[0.25em] uppercase font-bold">
            Proven Solutions in the Field
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight text-glow-headline leading-none">
          Real-World Case Studies
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-sans font-light border-l-2 border-amber-500/30 pl-6">
          Our real-world deployment cases show how Sentra Systems protects public structures under peak load stress. Use our interactive slider below to explore our drone-assisted concrete scans, high-frequency rail strain gauges, and deep geological monitoring stations.
        </p>
      </div>

      {/* Synchronized Navigation Tab Selectors */}
      <div className="flex bg-[#040608]/80 border border-white/5 p-2 rounded-xl max-w-2xl mx-auto z-20 relative flex-col sm:flex-row gap-1">
        <button
          onClick={() => scrollToNode(0)}
          className={`flex-1 text-center py-3 text-xs font-mono uppercase tracking-widest rounded-lg transition-all focus:outline-none cursor-pointer ${
            activeNode === 0 ? 'bg-amber-600 text-white font-extrabold shadow-[0_4px_15px_rgba(245,158,11,0.25)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          01 // Overview
        </button>
        <button
          onClick={() => scrollToNode(1)}
          className={`flex-1 text-center py-3 text-xs font-mono uppercase tracking-widest rounded-lg transition-all focus:outline-none cursor-pointer ${
            activeNode === 1 ? 'bg-amber-600 text-white font-extrabold shadow-[0_4px_15px_rgba(245,158,11,0.25)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          02 // BridgePulse
        </button>
        <button
          onClick={() => scrollToNode(2)}
          className={`flex-1 text-center py-3 text-xs font-mono uppercase tracking-widest rounded-lg transition-all focus:outline-none cursor-pointer ${
            activeNode === 2 ? 'bg-amber-600 text-white font-extrabold shadow-[0_4px_15px_rgba(245,158,11,0.25)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          03 // Railways
        </button>
        <button
          onClick={() => scrollToNode(3)}
          className={`flex-1 text-center py-3 text-xs font-mono uppercase tracking-widest rounded-lg transition-all focus:outline-none cursor-pointer ${
            activeNode === 3 ? 'bg-amber-600 text-white font-extrabold shadow-[0_4px_15px_rgba(245,158,11,0.25)]' : 'text-slate-400 hover:text-white'
          }`}
        >
          04 // Gorge Arch
        </button>
      </div>

      {/* ======================================================== */}
      {/* MAIN CORES: VERTICAL-LOCKING HORIZONTAL STICKY SCROLLER   */}
      {/* ======================================================== */}
      <div 
        ref={containerRef}
        className="relative h-[250vh] w-full -mx-4 md:-mx-8"
      >
        {/* Sticky inner viewport */}
        <div className="sticky top-28 h-[76vh] overflow-hidden bg-[#030509]/45 border border-slate-900 rounded-[3rem] shadow-[inset_0_4px_45px_rgba(0,0,0,0.9)] flex flex-col justify-between py-6 md:py-8 z-10 w-full">
          <div className="absolute inset-0 cyber-grid opacity-[0.015] pointer-events-none" />

          {/* Micro HUD Header */}
          <div className="px-10 flex justify-between items-center text-xs font-mono text-slate-400 uppercase z-10">
            <span className="flex items-center gap-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              Sensing Portfolio System Matrix
            </span>
            <span className="text-amber-500 font-bold">
              [ TRACK MODE: ENABLED ]
            </span>
          </div>

          {/* Sliding Track Viewport */}
          <div className="relative flex-1 flex items-center overflow-visible">
            <motion.div 
              className="flex h-full items-center" 
              style={{ x: xTranslation }}
            >
              
              {/* PANEL 1: Title & Overview */}
              <div className="shrink-0 w-[100vw] h-full flex items-center justify-center px-4 md:px-12 select-none">
                <ParallaxCaseStudyCard 
                  title="Sentra Infrastructure Network"
                  category="Deployment Overview"
                  description="Sentra maps state physical infrastructure dynamically by integrating continuous drone inspections, advanced acoustic stress auditing, and real-time wireless telemetry. Hover and tilt each card to inspect layered dimensions."
                  metrics={[
                    { label: "Active Nodes", value: "3,850+ Spans" },
                    { label: "Precision SLA", value: "±0.04 mm Limit" },
                    { label: "Resolution SLA", value: "100% Guaranteed" }
                  ]}
                  visualizer={<OverviewVisualizer />}
                  isActive={activeNode === 0}
                />
              </div>

              {/* PANEL 2: BridgePulse */}
              <div className="shrink-0 w-[100vw] h-full flex items-center justify-center px-4 md:px-12">
                <ParallaxCaseStudyCard 
                  title="BridgePulse AI Drone System"
                  category="Spans Photogrammetry"
                  description="Drone-powered photogrammetry and automatic point cloud mesh data tracking absolute crack depth, width, and rust ratios dynamically across Andhra Pradesh span foundations. Hover below to calibrate scanning focus."
                  metrics={[
                    { label: "Crack Depth Span", value: "2.4 mm", sub: "Isolating micro fissures" },
                    { label: "Deflection Strain", value: "0.88 mm", sub: "Sensing structural sway" },
                    { label: "Corrosion Ratio", value: "14.5%", sub: "Evaluating steel density" }
                  ]}
                  visualizer={
                    <div className="w-full h-full flex flex-col justify-between p-2">
                      <div className="flex gap-2 mb-2 justify-center font-mono text-[9px] text-slate-400">
                        {['crack', 'rust', 'timeseries', 'degradation'].map((cap) => (
                          <button
                            key={cap}
                            onMouseEnter={() => setHoveredCapability(cap as any)}
                            onMouseLeave={() => setHoveredCapability(null)}
                            className={`px-2 py-1 rounded border uppercase transition-all duration-300 focus:outline-none cursor-pointer text-[10px] ${
                              hoveredCapability === cap 
                                ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-bold shadow-[0_0_8px_rgba(245,158,11,0.25)]' 
                                : 'bg-transparent border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            {cap}
                          </button>
                        ))}
                      </div>
                      <div className="flex-1 w-full flex items-center justify-center min-h-[160px]">
                        <BridgePulseScanner activeCapability={hoveredCapability} />
                      </div>
                    </div>
                  }
                  isActive={activeNode === 1}
                  onClick={() => setSelectedCase('bridgepulse')}
                />
              </div>

              {/* PANEL 3: Indian Railways */}
              <div className="shrink-0 w-[100vw] h-full flex items-center justify-center px-4 md:px-12">
                <ParallaxCaseStudyCard 
                  title="Indian Railways IoT Integration"
                  category="Freight Corridors Monitor"
                  description="24/7 continuous dynamic load tracking, fatigue assessment, tilt alert sensors, and structural backhaul telemetry arrays deployed on active freight lines and major rail bridge spans."
                  metrics={[
                    { label: "Sensing Monitors", value: "48 Spans", sub: "Active safety steel" },
                    { label: "SLA Transmission", value: "99.99%", sub: "Live cellular relays" },
                    { label: "Max Deflection", value: "0.42 mm", sub: "Load tolerance target" }
                  ]}
                  visualizer={<RailwayWaveformVisualizer />}
                  isActive={activeNode === 2}
                  onClick={() => setSelectedCase('railways')}
                />
              </div>

              {/* PANEL 4: Chenab Arch */}
              <div className="shrink-0 w-[100vw] h-full flex items-center justify-center px-4 md:px-12">
                <ParallaxCaseStudyCard 
                  title="Chenab River Gorge Arch"
                  category="Seismic Monitor Relay"
                  description="Continuous acoustic emission stress sensing, wind shear alarms, and extreme angle tilt indicators deployed on one of the highest railway steel arches to isolate deep geological micro-strain."
                  metrics={[
                    { label: "Wind Velocity SLA", value: "120 km/h", sub: "High friction rating" },
                    { label: "Blinking Accelerometers", value: "32 Nodes", sub: "Bespoke acoustic design" },
                    { label: "Angular Shift", value: "±0.015°", sub: "Structural deflection SLA" }
                  ]}
                  visualizer={<ChenabVisualizer />}
                  isActive={activeNode === 3}
                  onClick={() => setSelectedCase('chenab')}
                />
              </div>

            </motion.div>
          </div>

          {/* ======================================================== */}
          {/* CONTINUOUS GLOWING SAFETY-AMBER PROGRESS SVG LINE TRACK  */}
          {/* ======================================================== */}
          <div className="w-full max-w-4xl mx-auto px-10 relative flex items-center justify-between h-8 z-10 pb-2">
            
            {/* Background trace line path */}
            <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-[1px] bg-slate-900 border-b border-white/5" />
            
            {/* Active drawing safety-amber line */}
            <motion.div 
              className="absolute left-10 top-1/2 -translate-y-1/2 h-[1.5px] bg-amber-500 shadow-[0_0_12px_#f48120]" 
              style={{ 
                width: progressLineWidth 
              }}
            />
            
            {/* Synchronized Glowing Nodes */}
            {[
              { title: 'SYS_INTRO', index: 0 },
              { title: 'BRIDGEPULSE', index: 1 },
              { title: 'RAIL_SENSORS', index: 2 },
              { title: 'CHENAB_ARCH', index: 3 }
            ].map((nodeObj, idx) => {
              const isActive = activeNode === idx;
              const rechedNode = activeNode >= idx;
              return (
                <div 
                  key={idx} 
                  onClick={() => scrollToNode(idx)}
                  className="relative z-20 flex flex-col items-center cursor-pointer"
                >
                  <div 
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                      rechedNode 
                        ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' 
                        : 'bg-slate-800'
                    } ${isActive ? 'ring-[6px] ring-amber-500/25 animate-pulse scale-110' : ''}`}
                  >
                    {isActive && (
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    )}
                  </div>
                  
                  <span className={`text-[10px] font-mono mt-1.5 transition-all duration-300 tracking-wider ${
                    isActive ? 'text-amber-500 font-extrabold' : 'text-slate-500'
                  }`}>
                    {nodeObj.title}
                  </span>
                </div>
              );
            })}

          </div>

        </div>
      </div>

      {/* Back button */}
      <div className="pt-6 border-t border-white/5 flex justify-start">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs sm:text-sm font-mono text-slate-400 hover:text-amber-500 uppercase tracking-widest flex items-center gap-2 cursor-pointer focus:outline-none transition-colors"
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
          <span>Back to Main Dashboard</span>
        </button>
      </div>

    </div>
  );
}
