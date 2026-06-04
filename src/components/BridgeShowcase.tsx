import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Network, Radio, Shield, Star, Cpu, ArrowUpRight } from 'lucide-react';

interface HardwareComponent {
  name: string;
  tag: string;
  description: string;
}

interface Category {
  id: 'wired' | 'wireless' | 'comms';
  title: string;
  subTitle: string;
  icon: any;
  items: HardwareComponent[];
  description: string;
}

const CATEGORIES: Category[] = [
  {
    id: 'wired',
    title: 'IoT Wired Sensors',
    subTitle: 'HIGH_VELOCITY // WIRED',
    icon: Layers,
    items: [
      { name: 'STRAIN_GAUGES', tag: 'SG-120', description: 'Direct dynamic micro-strain gauges designed to detect physical truss load fluctuations.' },
      { name: 'ACCELEROMETERS', tag: 'ACC-V3', description: 'Piezoelectric high-frequency seismic meters mapping operational girder resonance.' }
    ],
    description: 'Ultra-low latency analog-to-digital sensor units built directly into main girders, core trusses, and span points.'
  },
  {
    id: 'wireless',
    title: 'Wireless Sensors',
    subTitle: 'SUB-GHZ // COGNITIVE',
    icon: Network,
    items: [
      { name: 'TILTMETERS', tag: 'T-90', description: 'Wireless dual-axis inclinometer cells tracking high-precision structural tilt angles.' },
      { name: 'EVENT_DETECTION', tag: 'ED-CAP', description: 'Transient high-vibration event triggers capture structural anomalies instigating state warnings.' },
      { name: 'VIBRATION_METERS', tag: 'VM-240', description: 'Autonomous continuous accelerative arrays measuring physical span drift frequencies.' },
      { name: 'LASER_TILTMETERS', tag: 'L-TILT', description: 'Laser-referenced distance offset sensor arrays for high-accuracy foundation tracking.' },
      { name: 'GNSS_METERS', tag: 'GM-100', description: 'Satellite global positioning coordinates mapping millimeter-scale horizontal structural drifts.' }
    ],
    description: 'High-autonomy telemetry batteries lasting up to 10 years, transmitting deep spatial displacement metrics via safe mesh radios.'
  },
  {
    id: 'comms',
    title: 'Core Communications',
    subTitle: 'SECURE_TUNNEL // NETWORK',
    icon: Radio,
    items: [
      { name: 'GATEWAYS', tag: 'GW-500', description: 'Enterprise telemetry hub backhauling local sensor readings to centralized databases.' },
      { name: 'REPEATERS', tag: 'RP-200', description: 'Sub-GHz localized RF repeaters routing edge packets across long-span physical terrain.' },
      { name: 'THREAD_PROTOCOL', tag: 'TR-PRO', description: 'Low-latency, secure, self-healing IPv6 networking mesh routing critical sensor states.' }
    ],
    description: 'Redundant structural border routers securing localized data backhaul under complete environment isolation.'
  }
];

interface Hotspot {
  id: string;
  category: 'wired' | 'wireless' | 'comms';
  cx: number;
  cy: number;
  label: string;
  hardware: string;
}

const HOTSPOTS: Hotspot[] = [
  // Wired Hotspots
  { id: 'hs-wired-1', category: 'wired', cx: 80, cy: 78, label: 'Deck Truss A', hardware: 'STRAIN_GAUGES' },
  { id: 'hs-wired-2', category: 'wired', cx: 200, cy: 78, label: 'Main Girder Center', hardware: 'STRAIN_GAUGES' },
  { id: 'hs-wired-3', category: 'wired', cx: 320, cy: 78, label: 'Deck Truss B', hardware: 'ACCELEROMETERS' },
  // Wireless Hotspots
  { id: 'hs-wireless-1', category: 'wireless', cx: 140, cy: 110, label: 'West Pier Cap', hardware: 'TILTMETERS' },
  { id: 'hs-wireless-2', category: 'wireless', cx: 140, cy: 50, label: 'West Tower Apex', hardware: 'EVENT_DETECTION' },
  { id: 'hs-wireless-3', category: 'wireless', cx: 260, cy: 110, label: 'East Pier Cap', hardware: 'VIBRATION_METERS' },
  { id: 'hs-wireless-4', category: 'wireless', cx: 260, cy: 135, label: 'East Pier Foundation', hardware: 'LASER_TILTMETERS' },
  { id: 'hs-wireless-5', category: 'wireless', cx: 380, cy: 78, label: 'East Abutment Approach', hardware: 'GNSS_METERS' },
  // Comms Hotspots
  { id: 'hs-comms-1', category: 'comms', cx: 200, cy: 22, label: 'Central Canopy Tower', hardware: 'GATEWAYS' },
  { id: 'hs-comms-2', category: 'comms', cx: 260, cy: 50, label: 'East Tower Assembly', hardware: 'REPEATERS' },
  { id: 'hs-comms-3', category: 'comms', cx: 140, cy: 22, label: 'West Tower Array Center', hardware: 'THREAD_PROTOCOL' }
];

export function BridgeShowcase() {
  const [activeCat, setActiveCat] = useState<'wired' | 'wireless' | 'comms'>('wired');
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 200, y: 80 });

  // Handle tracking mouse within container
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Generate magnetic helper lines that shift towards the mouse positioning
  const renderMagneticGrid = () => {
    const columns = 16;
    const rows = 6;
    const vectors = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < columns; c++) {
        const x = (390 / (columns - 1)) * c + 5;
        const y = (150 / (rows - 1)) * r + 5;
        
        // Calculate vector from this point to the mouse coordinate
        // Normalize coordinates assuming standard width 400 height 160
        const scaleX = containerRef.current ? 400 / containerRef.current.clientWidth : 1;
        const scaleY = containerRef.current ? 160 / containerRef.current.clientHeight : 1;
        const targetX = mousePos.x * scaleX;
        const targetY = mousePos.y * scaleY;

        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Angle to cursor
        const angle = Math.atan2(dy, dx);
        
        // Dynamic influence based on proximity to mouse (within 80px)
        const influence = Math.max(0, 1 - distance / 100);
        const lineLength = 5 + influence * 3;

        vectors.push({
          x,
          y,
          endX: x + Math.cos(angle) * lineLength,
          endY: y + Math.sin(angle) * lineLength,
          opacity: 0.05 + influence * 0.15
        });
      }
    }

    return (
      <g className="pointer-events-none">
        {vectors.map((vec, i) => (
          <line
            key={i}
            x1={vec.x}
            y1={vec.y}
            x2={vec.endX}
            y2={vec.endY}
            stroke="#d97706"
            strokeWidth="0.6"
            strokeLinecap="round"
            style={{ opacity: vec.opacity, transition: 'all 50ms ease-out' }}
          />
        ))}
      </g>
    );
  };

  return (
    <div 
      className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-2xl rounded-[32px] p-6 md:p-8 text-slate-800 dark:text-slate-100 flex flex-col relative overflow-hidden transition-all duration-300 w-full"
      onMouseMove={handleMouseMove}
      ref={containerRef}
      id="bridge-showcase-blueprint"
    >
      {/* Visual cyber mesh pattern backing */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle, #d97706 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Header section of showcase */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-black/5 dark:border-white/5 pb-6 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded border border-amber-500/15 bg-amber-500/5 text-amber-600 dark:text-amber-400 text-[9px] font-mono tracking-widest uppercase font-bold">
            <Cpu className="w-3 h-3 text-amber-500 animate-pulse" />
            <span>TACTICAL SITE BLUEPRINT CONTROLLER</span>
          </div>
          <h2 className="text-2xl font-display font-black text-slate-950 dark:text-white uppercase tracking-tight">
            INTEGRATED HARDWARE ARRAYS
          </h2>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono text-slate-450 dark:text-slate-400 block tracking-wider font-semibold">
            SECURE DEPLOYMENT OVERVIEW
          </span>
          <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 block mt-0.5">
            SYS_STAGE // <strong className="font-extrabold uppercase">CALIBRATION_ACTIVE</strong>
          </span>
        </div>
      </div>

      {/* Main Container Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        
        {/* Left Side: Modular Navigation Tabs & Active Category Hardware Mappings */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-5">
          <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black block">
            Select Category Layer:
          </span>

          {/* Navigation Controls */}
          <div className="space-y-2.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCat === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 focus:outline-none cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/5 border-amber-500/30 shadow-[0_0_20px_rgba(217,119,6,0.03)]'
                      : 'bg-transparent border-slate-200/50 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700'
                  }`}
                  id={`btn-category-${cat.id}`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
                    isSelected ? 'bg-amber-500 border-amber-400 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-[9px] font-mono text-amber-600 dark:text-amber-400 block font-bold leading-none tracking-wider uppercase">
                      {cat.subTitle}
                    </span>
                    <h4 className={`text-sm font-display font-bold uppercase transition-colors ${isSelected ? 'text-slate-950 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                      {cat.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Preserved Hardware List Mapping */}
          <div className="p-5 bg-slate-50/70 dark:bg-slate-950/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <span className="text-[10px] font-mono text-slate-420 dark:text-slate-500 tracking-wider block font-bold uppercase">
              HARDWARE COMPONENT INDEX:
            </span>

            <div className="space-y-3 max-h-56 overflow-y-auto no-scrollbar">
              {CATEGORIES.find(c => c.id === activeCat)?.items.map((item, idx) => (
                <div key={idx} className="space-y-1 group">
                  <div className="flex justify-between items-center">
                    {/* Monospace formatting for Hardware Component names */}
                    <span className="text-xs font-mono font-black text-slate-950 dark:text-white tracking-wide group-hover:text-amber-600 transition-colors">
                      {item.name}
                    </span>
                    <span className="text-[9px] font-mono text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded font-bold">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans font-light leading-snug">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive High-Contrast SVG Schematic and Hotspot Mapping */}
        <div className="lg:col-span-8 bg-slate-50/50 dark:bg-slate-955/40 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 lg:p-8 flex flex-col justify-between overflow-hidden min-h-[440px] relative">
          
          <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4 z-10">
            <div>
              <span className="text-amber-600 dark:text-amber-400 font-mono text-[9px] uppercase tracking-[0.3em] font-bold">Structural Site Reference</span>
              <h3 className="text-md font-display font-bold text-slate-950 dark:text-white uppercase block leading-none mt-1">
                CIVIL_BRIDGE_BLUEPRINT // MODEL_BR401
              </h3>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[8px] text-slate-450 dark:text-slate-500 uppercase tracking-widest font-semibold">
              <span>REF_ZONING // EAST-SPAN</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f59e0b] animate-pulse" />
            </div>
          </div>

          {/* Interactive SVG Rendering Space */}
          <div className="relative flex-1 flex items-center justify-center my-6 h-64 select-none">
            <svg 
              className="w-full h-full max-h-64 overflow-visible" 
              viewBox="0 0 400 160" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="deck-gradient-vector" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="50%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
                <filter id="vector-illumination" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f59e0b" floodOpacity="0.8" />
                </filter>
              </defs>

              {/* Cursor-responsive magnetic vector tracking grid lines in background */}
              {renderMagneticGrid()}

              {/* DRAWN BRIDGE PIERS, DECK SPANS AND SUPPORT TRUSSES */}
              {/* West Tower Structure */}
              <motion.path 
                d="M 140,140 L 140,20" 
                stroke={activeCat === 'wireless' ? '#d97706' : '#94a3b8'} 
                strokeWidth={activeCat === 'wireless' ? '1.5' : '1'}
                strokeOpacity={activeCat === 'wireless' ? '0.9' : '0.35'}
                filter={activeCat === 'wireless' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.path 
                d="M 132,140 L 138,20 M 148,140 L 142,20" 
                stroke={activeCat === 'comms' ? '#d97706' : '#64748b'} 
                strokeWidth="0.8"
                strokeDasharray="2 2"
                strokeOpacity={activeCat === 'comms' ? '0.9' : '0.2'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />
              <motion.path 
                d="M 125,140 L 155,140 L 150,85 L 130,85 Z" 
                stroke="#64748b" 
                strokeWidth="0.8"
                strokeOpacity="0.4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />

              {/* East Tower Structure */}
              <motion.path 
                d="M 260,140 L 260,20" 
                stroke={activeCat === 'wireless' ? '#d97706' : '#94a3b8'} 
                strokeWidth={activeCat === 'wireless' ? '1.5' : '1'}
                strokeOpacity={activeCat === 'wireless' ? '0.9' : '0.35'}
                filter={activeCat === 'wireless' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.path 
                d="M 252,140 L 258,20 M 268,140 L 262,20" 
                stroke={activeCat === 'comms' ? '#d97706' : '#64748b'} 
                strokeWidth="0.8"
                strokeDasharray="2 2"
                strokeOpacity={activeCat === 'comms' ? '0.9' : '0.2'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />
              <motion.path 
                d="M 245,140 L 275,140 L 270,85 L 250,85 Z" 
                stroke="#64748b" 
                strokeWidth="0.8"
                strokeOpacity="0.4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />

              {/* Cable Stay Support Trusses / Vectors */}
              <motion.path 
                d="M 140,20 L 30,80 M 140,40 L 60,80 M 140,60 L 100,80" 
                stroke={activeCat === 'wired' ? '#d97706' : '#475569'} 
                strokeWidth={activeCat === 'wired' ? '1.2' : '0.8'}
                strokeOpacity={activeCat === 'wired' ? '0.85' : '0.25'}
                filter={activeCat === 'wired' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6 }}
              />
              <motion.path 
                d="M 140,20 L 200,80 M 140,40 L 180,80 M 140,60 L 160,80" 
                stroke={activeCat === 'wired' ? '#d97706' : '#475569'} 
                strokeWidth={activeCat === 'wired' ? '1.2' : '0.8'}
                strokeOpacity={activeCat === 'wired' ? '0.85' : '0.25'}
                filter={activeCat === 'wired' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6 }}
              />

              <motion.path 
                d="M 260,20 L 200,80 M 260,40 L 220,80 M 260,60 L 240,80" 
                stroke={activeCat === 'wired' ? '#d97706' : '#475569'} 
                strokeWidth={activeCat === 'wired' ? '1.2' : '0.8'}
                strokeOpacity={activeCat === 'wired' ? '0.85' : '0.25'}
                filter={activeCat === 'wired' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6 }}
              />
              <motion.path 
                d="M 260,20 L 370,80 M 260,40 L 340,80 M 260,60 L 300,80" 
                stroke={activeCat === 'wired' ? '#d97706' : '#475569'} 
                strokeWidth={activeCat === 'wired' ? '1.2' : '0.8'}
                strokeOpacity={activeCat === 'wired' ? '0.85' : '0.25'}
                filter={activeCat === 'wired' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6 }}
              />

              {/* Main Deck Horizontal Span Line */}
              <motion.line 
                x1="30" y1="80" x2="370" y2="80" 
                stroke="url(#deck-gradient-vector)" 
                strokeWidth={activeCat === 'wired' ? '2' : '1.2'}
                strokeOpacity={activeCat === 'wired' ? '1' : '0.5'}
                filter={activeCat === 'wired' ? 'url(#vector-illumination)' : 'none'}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "linear" }}
              />

              {/* Abutment Foundation End Blocks */}
              <motion.path 
                d="M 15,100 L 30,100 L 30,80 M 15,80 L 30,80" 
                stroke="#64748b" 
                strokeWidth="1"
                strokeOpacity="0.4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
              />
              <motion.path 
                d="M 385,100 L 370,100 L 370,80 M 385,80 L 370,80" 
                stroke="#64748b" 
                strokeWidth="1"
                strokeOpacity="0.4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
              />

              {/* PULSING CROSSHAIR HOTSPOTS OVERLAID ON STRUCTURAL NODES */}
              {HOTSPOTS.map((hs) => {
                const isActive = activeCat === hs.category;
                return (
                  <g 
                    key={hs.id} 
                    className="cursor-pointer group"
                    onClick={() => {
                      setActiveCat(hs.category);
                      setHoveredHotspot(hs);
                    }}
                    onMouseEnter={() => setHoveredHotspot(hs)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                  >
                    {/* Ring animation */}
                    {isActive && (
                      <circle 
                        cx={hs.cx} 
                        cy={hs.cy} 
                        r="10" 
                        stroke="#f59e0b" 
                        strokeWidth="1"
                        fill="none"
                        className="animate-ping opacity-60"
                        style={{ transformOrigin: `${hs.cx}px ${hs.cy}px` }}
                      />
                    )}
                    {/* Hotspot core */}
                    <circle 
                      cx={hs.cx} 
                      cy={hs.cy} 
                      r={isActive ? "5" : "3.5"} 
                      fill={isActive ? '#f59e0b' : '#475569'} 
                      stroke={isActive ? '#ffffff' : '#1e293b'} 
                      strokeWidth="1"
                      className="transition-all duration-300 group-hover:fill-amber-400 group-hover:scale-125"
                      style={{
                        transformOrigin: `${hs.cx}px ${hs.cy}px`,
                        filter: isActive ? 'drop-shadow(0 0 4px #f59e0b)' : 'none',
                        opacity: isActive ? 1 : 0.3
                      }}
                    />
                    {/* Crosshair target lines */}
                    {isActive && (
                      <path 
                        d={`M ${hs.cx - 8},${hs.cy} L ${hs.cx + 8},${hs.cy} M ${hs.cx},${hs.cy - 8} L ${hs.cx},${hs.cy + 8}`} 
                        stroke="#f59e0b"
                        strokeWidth="0.5"
                        strokeOpacity="0.8"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Hover Tooltip Overlay with slide/fade animation */}
            <AnimatePresence>
              {hoveredHotspot && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute p-4 rounded-xl border border-amber-500/35 bg-[#030712]/95 backdrop-blur-xl max-w-xs shadow-2xl text-left z-20"
                  style={{
                    left: `${Math.min(270, Math.max(20, (hoveredHotspot.cx / 400) * 100))}%`,
                    top: `${Math.min(100, Math.max(10, (hoveredHotspot.cy / 160) * 100 + 10))}%`,
                  }}
                >
                  <div className="flex items-center gap-1.5 text-amber-500 font-mono text-xs font-black tracking-widest uppercase">
                    <Star className="w-3 h-3 fill-amber-500" />
                    <span>SECURE NODE // INSTALLED</span>
                  </div>
                  <h4 className="text-xs font-display font-bold text-white mt-1 uppercase">
                    {hoveredHotspot.label}
                  </h4>
                  <div className="mt-2 pt-1.5 border-t border-white/5 flex flex-col gap-0.5">
                    <span className="text-xs font-mono text-slate-400 font-semibold">HARDWARE LAYER SPEC:</span>
                    {/* Monospace formatting for hardware components */}
                    <span className="text-xs font-mono font-black text-amber-400">
                      {hoveredHotspot.hardware}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive footer diagnostics */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-slate-200 dark:border-slate-800 pt-4 text-xs font-mono text-slate-420 dark:text-slate-500 relative z-10 w-full animate-fade">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="uppercase tracking-wider font-semibold">MAGNETIC VECTOR SCAN-PLANE: STABLE</span>
            </div>
            <div className="flex items-center gap-3 font-semibold">
              <span>HOVER_ZONING_INFLUENCE_FACTOR: {(1 - Math.min(1, Math.sqrt(Math.pow(mousePos.x - 200, 2) + Math.pow(mousePos.y - 80, 2)) / 300)).toFixed(2)}</span>
              <span>VECTOR ACTIVE // SSL 512B</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
