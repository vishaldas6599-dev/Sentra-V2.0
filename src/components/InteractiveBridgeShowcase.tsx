import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Radio, Network, HelpCircle, Activity, Info, Zap } from 'lucide-react';

interface Hotspot {
  id: string;
  category: 'wired-sensors' | 'wireless-sensors' | 'core-comms';
  cx: number;
  cy: number;
  label: string;
  detail: string;
}

const HOTSPOTS: Hotspot[] = [
  // Wired Sensors Hotspots
  {
    id: 'hs-wired-1',
    category: 'wired-sensors',
    cx: 200,
    cy: 80,
    label: 'Deployment Zone: Main Deck Spans',
    detail: 'SG120 Strain Integration'
  },
  {
    id: 'hs-wired-2',
    category: 'wired-sensors',
    cx: 80,
    cy: 90,
    label: 'Deployment Zone: Support Trusses',
    detail: 'ACC40 Vibration Tracking'
  },
  {
    id: 'hs-wired-3',
    category: 'wired-sensors',
    cx: 320,
    cy: 90,
    label: 'Deployment Zone: Support Trusses',
    detail: 'ACC40 Vibration Tracking'
  },
  // Wireless Sensors Hotspots
  {
    id: 'hs-wireless-1',
    category: 'wireless-sensors',
    cx: 140,
    cy: 110,
    label: 'Deployment Zone: Bridge Pier',
    detail: 'Tilt90 Integration'
  },
  {
    id: 'hs-wireless-2',
    category: 'wireless-sensors',
    cx: 260,
    cy: 135,
    label: 'Deployment Zone: Pier Foundation',
    detail: 'L-Tilt150 Tilt Offset'
  },
  {
    id: 'hs-wireless-3',
    category: 'wireless-sensors',
    cx: 140,
    cy: 50,
    label: 'Deployment Zone: Tower Substructure',
    detail: 'Tilt90 Inclination Anchor'
  },
  // Core Communications Hotspots
  {
    id: 'hs-comms-1',
    category: 'core-comms',
    cx: 200,
    cy: 25,
    label: 'Deployment Zone: High-Altitude Uplink',
    detail: 'GW500 Thread Gateway'
  },
  {
    id: 'hs-comms-2',
    category: 'core-comms',
    cx: 260,
    cy: 25,
    label: 'Deployment Zone: High-Elevation Uplink',
    detail: 'RP200 Sub-GHz Repeater'
  }
];

const CATEGORIES = [
  {
    id: 'wired-sensors',
    icon: Layers,
    title: 'Wired Dynamic Sensors',
    subtitle: 'Strain Gauges & Accelerometers',
    color: '#fbbf24', // Amber-400
    shadowColor: 'rgba(251, 191, 36, 0.4)',
    description: 'Direct solid-state integration measuring mechanical stress, micro-vibrations, and dynamic deflection parameters across main spans and tension chords.'
  },
  {
    id: 'wireless-sensors',
    icon: Network,
    title: 'Wireless Sensor Protocols',
    subtitle: 'Tiltmeters & Laser Tiltmeters',
    color: '#f59e0b', // Amber-500
    shadowColor: 'rgba(245, 158, 11, 0.4)',
    description: 'Ultra-low power telemetry modules monitoring physical rotation, seismic offset patterns, tower inclination, and foundation differential tilt.'
  },
  {
    id: 'core-comms',
    icon: Radio,
    title: 'Core Communications',
    subtitle: 'Gateways & Repeaters',
    color: '#d97706', // Amber-600
    shadowColor: 'rgba(217, 119, 6, 0.4)',
    description: 'High-altitude telemetry hubs managing redundant secure packet streams, backhauling sensor state networks directly to cloud infrastructure.'
  }
];

export function InteractiveBridgeShowcase() {
  const [selectedCat, setSelectedCat] = useState<'wired-sensors' | 'wireless-sensors' | 'core-comms'>('wired-sensors');
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);

  return (
    <div className="space-y-12">
      {/* Module Title and Header Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
          <span className="text-amber-500 font-mono text-[9px] tracking-[0.45em] uppercase font-black">
            HARDWARE SITE ARCHITECTURE
          </span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-black font-display text-white uppercase tracking-tight">
          STRUCTURAL BRIDGE SHOWCASE
        </h2>
        
        <p className="text-xs md:text-sm text-slate-400 font-sans font-light leading-relaxed">
          Interact with our virtual structural layout reference. Select hardware categories to highlight precision installation zones and understand strategic instrument positioning.
        </p>
      </div>

      {/* Grid containing Interactive graphic and Sidebar controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-7xl mx-auto">
        
        {/* Left Column: Interactive Tab Control Cards */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold mb-1">
              SELECT HARDWARE CATEGORY
            </span>

            {CATEGORIES.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id as any)}
                  onMouseEnter={() => setSelectedCat(cat.id as any)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden flex items-start gap-4.5 focus:outline-none cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900/30 border-slate-800 shadow-[0_15px_40px_rgba(0,0,0,0.5)]'
                      : 'bg-transparent border-slate-900/50 hover:border-slate-800'
                  }`}
                  style={{
                    boxShadow: isSelected ? `inset 0 0 12px ${cat.shadowColor}10, 0 8px 32px rgba(0,0,0,0.4)` : ''
                  }}
                >
                  {/* Decorative glowing marker line corresponding to category brand color */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-[4px] transition-all duration-300"
                    style={{ backgroundColor: isSelected ? cat.color : 'transparent' }}
                  />

                  {/* Icon Container */}
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0"
                    style={{
                      borderColor: isSelected ? cat.color : 'rgba(255, 255, 255, 0.08)',
                      backgroundColor: isSelected ? `${cat.color}15` : 'rgba(255, 255, 255, 0.02)',
                      color: isSelected ? cat.color : 'rgba(255, 255, 255, 0.4)'
                    }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Description Text */}
                  <div className="space-y-1">
                    <span 
                      className="text-[10px] font-mono uppercase tracking-widest block font-black"
                      style={{ color: isSelected ? cat.color : 'rgba(255, 255, 255, 0.4)' }}
                    >
                      {cat.subtitle}
                    </span>
                    <h4 className="text-sm font-display font-black text-white uppercase tracking-tight">
                      {cat.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans font-light">
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-2xl flex items-center gap-3">
            <Info className="w-5 h-5 text-amber-500 shrink-0" />
            <span className="text-[9.5px] font-mono text-slate-500 uppercase leading-relaxed tracking-wider">
              All highlighted placements represent safe public-educational system architectures without active telemetry logs.
            </span>
          </div>
        </div>

        {/* Right Column: Prominent High-Contrast SVG Blueprint Visualizer Container */}
        <div className="lg:col-span-8 glass-panel border border-slate-800 rounded-[2.5rem] bg-slate-950/40 p-8 flex flex-col justify-between overflow-hidden relative min-h-[460px] shadow-[0_30px_70px_rgba(0,0,0,0.85)]">
          <div className="scanline opacity-[0.02] pointer-events-none" />
          
          <div className="flex justify-between items-start border-b border-slate-800 pb-4 z-10">
            <div>
              <span className="text-amber-500 font-mono text-[9px] uppercase tracking-[0.3em] font-bold">Structural Site Mock-Up</span>
              <h3 className="text-lg font-display font-medium text-white uppercase block font-bold leading-none mt-1">
                CIVIL-BRIDGE HARNESS SCHEMATIC
              </h3>
            </div>
            
            <div className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
              <span>REFERENCE NODE // BR-401</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f59e0b]" />
            </div>
          </div>

          {/* Core SVG Bridge Container */}
          <div className="relative flex-1 flex items-center justify-center my-8 h-64 select-none">
            <svg 
              className="w-full h-full max-h-64 overflow-visible" 
              viewBox="0 0 400 160" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Defs block to support filter glows/gradients */}
              <defs>
                <linearGradient id="deck-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
                <filter id="glow-wired" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#f59e0b" floodOpacity="0.8" />
                </filter>
                <filter id="glow-wireless" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#f59e0b" floodOpacity="0.8" />
                </filter>
                <filter id="glow-comms" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#f59e0b" floodOpacity="0.8" />
                </filter>
              </defs>

              {/* ======================================================== */}
              {/* PRIMARY GRAPHICS (Drawn Left to Right with Crisp Slate finish: stroke-slate-700 / #334155) */}
              {/* ======================================================== */}

              {/* Left Tower */}
              <motion.path 
                d="M 140,140 L 140,20" 
                stroke="#334155" 
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.path 
                d="M 134,140 L 138,20 M 146,140 L 142,20" 
                stroke="#1e293b" 
                strokeWidth="0.8"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              {/* Left Pier Foundation Concrete */}
              <motion.path 
                d="M 125,140 L 155,140 L 150,85 L 130,85 Z" 
                stroke="#334155" 
                strokeWidth="1"
                fill="rgba(51, 65, 85, 0.05)"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Right Tower */}
              <motion.path 
                d="M 260,140 L 260,20" 
                stroke="#334155" 
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.path 
                d="M 254,140 L 258,20 M 266,140 L 262,20" 
                stroke="#1e293b" 
                strokeWidth="0.8"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              {/* Right Pier Foundation Concrete */}
              <motion.path 
                d="M 245,140 L 275,140 L 270,85 L 250,85 Z" 
                stroke="#334155" 
                strokeWidth="1"
                fill="rgba(51, 65, 85, 0.05)"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Abutments (Foundations on left/right ends) */}
              <motion.path 
                d="M 15,100 L 30,100 L 30,85 M 15,85 L 30,85" 
                stroke="#334155" 
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.path 
                d="M 385,100 L 370,100 L 370,85 M 385,85 L 370,85" 
                stroke="#334155" 
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Road Deck Lines */}
              <motion.line 
                x1="30" y1="80" x2="370" y2="80" 
                stroke="url(#deck-gradient)" 
                strokeWidth="1.5" 
                className="bg-gradient-to-r from-amber-500 to-amber-600"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.line 
                x1="30" y1="85" x2="370" y2="85" 
                stroke="url(#deck-gradient)" 
                strokeWidth="1.5" 
                className="bg-gradient-to-r from-amber-500 to-amber-600"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Sweeping Radiant Cable Stays Support lines */}
              {[
                "M 140,25 L 60,80",
                "M 140,25 L 85,80",
                "M 140,25 L 110,80",
                "M 140,25 L 170,80",
                "M 140,25 L 195,80"
              ].map((pathD, idx) => (
                <motion.path 
                  key={`stay-left-${idx}`}
                  d={pathD}
                  stroke="#1e293b"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: idx * 0.05, ease: "easeInOut" }}
                />
              ))}

              {/* Radiating stays from Right Tower Peak (260, 20) */}
              {[
                "M 260,25 L 205,80",
                "M 260,25 L 230,80",
                "M 260,25 L 290,80",
                "M 260,25 L 315,80",
                "M 260,25 L 340,80"
              ].map((pathD, idx) => (
                <motion.path 
                  key={`stay-right-${idx}`}
                  d={pathD}
                  stroke="#1e293b"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.2 + idx * 0.05, ease: "easeInOut" }}
                />
              ))}

              {/* technical zig-zag trusses represented beneath the deck */}
              <motion.path 
                d="M 30,85 L 40,93 L 50,85 L 60,93 L 70,85 L 80,93 L 90,85 L 100,93 L 110,85 L 120,93 L 130,85 L 140,93 L 150,85 L 160,93 L 170,85 L 180,93 L 190,85 L 200,93 L 210,85 L 220,93 L 230,85 L 240,93 L 250,85 L 260,93 L 270,85 L 280,93 L 290,85 L 300,93 L 310,85 L 320,93 L 330,85 L 340,93 L 350,85 L 360,93 L 370,85"
                stroke="#1e293b"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* ======================================================== */}
              {/* CATEGORY RELEVANT HIGHLIGHT DYNAMICS (HOVER HIGHLIGHT SHIFTS - SAFETY AMBER) */}
              {/* ======================================================== */}

              {/* 1. Wired Dynamic Sensors Glow Overlay Path */}
              <motion.path 
                d="M 30,80 L 370,80 M 30,85 L 370,85 M 70,85 L 80,93 L 90,85 L 100,93 L 110,85 L 290,85 L 300,93 L 310,85 L 320,93 L 330,85"
                stroke="#fbbf24"
                strokeWidth="2"
                filter="url(#glow-wired)"
                animate={{ opacity: selectedCat === 'wired-sensors' ? 0.75 : 0 }}
                transition={{ duration: 0.4 }}
              />

              {/* 2. Wireless Sensors Glow Overlay Path */}
              <motion.path 
                d="M 140,20 L 140,140 M 260,20 L 260,140 M 125,140 L 155,140 L 150,85 L 130,85 Z M 245,140 L 275,140 L 270,85 L 250,85 Z"
                stroke="#f59e0b"
                strokeWidth="1.8"
                filter="url(#glow-wireless)"
                animate={{ opacity: selectedCat === 'wireless-sensors' ? 0.75 : 0 }}
                transition={{ duration: 0.4 }}
              />

              {/* 3. Core Communications Beacon antenna placement and uplink signal */}
              <g>
                <motion.path 
                  d="M 200,25 L 200,5 M 200,5 L 195,25 M 200,5 L 205,25"
                  stroke="#d97706"
                  strokeWidth="1.5"
                  filter="url(#glow-comms)"
                  animate={{ opacity: selectedCat === 'core-comms' ? 0.9 : 0 }}
                  transition={{ duration: 0.4 }}
                />
                {/* Propagation Uplink Waves */}
                <motion.circle 
                  cx="200" 
                  cy="5" 
                  r="6" 
                  stroke="#d97706" 
                  strokeWidth="1" 
                  strokeDasharray="2 2"
                  animate={{ 
                    opacity: selectedCat === 'core-comms' ? [0.2, 0.8, 0] : 0, 
                    scale: selectedCat === 'core-comms' ? [0.8, 2.5] : 0.8 
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.circle 
                  cx="200" 
                  cy="5" 
                  r="12" 
                  stroke="#d97706" 
                  strokeWidth="1" 
                  animate={{ 
                    opacity: selectedCat === 'core-comms' ? [0.1, 0.5, 0] : 0, 
                    scale: selectedCat === 'core-comms' ? [0.8, 3] : 0.8 
                  }}
                  transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
                />
              </g>

              {/* ======================================================== */}
              {/* INTERACTIVE PULSING HOTSPOT CROSSHAIRS (Glow rings + dots) */}
              {/* ======================================================== */}
              {HOTSPOTS.map((hs) => {
                const isCatActive = selectedCat === hs.category;
                const isHovered = hoveredHotspot?.id === hs.id;
                const ringColor = hs.category === 'wired-sensors' ? '#fbbf24' : hs.category === 'wireless-sensors' ? '#f59e0b' : '#d97706';

                return (
                  <g 
                    key={hs.id}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setHoveredHotspot(hs)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                    style={{ pointerEvents: 'all' }}
                  >
                    {/* Concentric ambient background pulse ring (Only active when category is selected) */}
                    {isCatActive && (
                      <circle 
                        cx={hs.cx} 
                        cy={hs.cy} 
                        r={isHovered ? "12" : "8"}
                        fill="none" 
                        stroke={ringColor} 
                        strokeWidth="1.5"
                        className="opacity-25"
                      />
                    )}
                    
                    {/* Continuous light dynamic radar ping */}
                    {isCatActive && (
                      <circle
                        cx={hs.cx}
                        cy={hs.cy}
                        r={isHovered ? "20" : "15"}
                        stroke={ringColor}
                        strokeWidth="0.8"
                        fill="none"
                        className="opacity-20 animate-ping"
                      />
                    )}

                    {/* Outer hover sensor boundary circle */}
                    <circle 
                      cx={hs.cx} 
                      cy={hs.cy} 
                      r="16" 
                      fill="transparent" 
                      className="cursor-pointer" 
                    />

                    {/* Solid physical sensor point */}
                    <circle 
                      cx={hs.cx} 
                      cy={hs.cy} 
                      r={isHovered ? "5" : "3.5"} 
                      fill={isCatActive ? ringColor : 'rgba(255,255,255,0.2)'}
                      stroke={isCatActive ? '#020617' : 'rgba(255,255,255,0.4)'}
                      strokeWidth="1.2"
                      className="transition-all duration-300"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Float glassmorphic tool-tip triggered on hotspot hover - Labeled using Vibrant Amber 500 */}
            <AnimatePresence>
              {hoveredHotspot && (
                <motion.div 
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.94 }}
                  transition={{ duration: 0.2 }}
                  className="absolute p-4 rounded-xl border border-amber-500/30 bg-slate-950/95 z-20 shadow-[0_15px_35px_rgba(0,0,0,0.8)] backdrop-blur-md max-w-sm pointer-events-none"
                  style={{
                    // Position dynamically relative to hotspot coordinates
                    left: `${(hoveredHotspot.cx / 400) * 100}%`,
                    top: `${(hoveredHotspot.cy / 160) * 100 - 30}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    {/* Glowing Accent Marker */}
                    <div className="w-2 h-2 rounded-full mt-1 shrink-0 animate-pulse bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
                    <div className="text-left space-y-0.5">
                      <p className="text-[9px] font-mono text-amber-500 uppercase tracking-widest font-black">
                        {hoveredHotspot.label}
                      </p>
                      <p className="text-xs text-white uppercase tracking-tight font-display font-medium">
                        {hoveredHotspot.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Blueprint Footer HUD */}
          <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row justify-between items-center text-[8.5px] font-mono text-slate-500 gap-2 z-10">
            <span>DRAW ALIGNMENT OK // INTEGRATION STATUS: SECURE</span>
            <div className="flex items-center gap-4">
              <span>ACTIVE CATEGORY: {selectedCat.toUpperCase()}</span>
              <span className="text-amber-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                SYSTEM SECURE PORTAL ACTIVE
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
