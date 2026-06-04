import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Compass, 
  Waves, 
  Cpu, 
  Layers, 
  ArrowRight, 
  Navigation,
  Eye,
  Settings,
  BatteryCharging,
  Percent,
  SearchCode
} from 'lucide-react';
import { PageRoute } from '../types';

interface NodeInfo {
  id: 'shm' | 'inspection' | 'ndt';
  title: string;
  sysTag: string;
  shortCopy: string;
  route: PageRoute;
  nodeX: number;
  nodeY: number;
}

const SOLUTIONS_NODES: NodeInfo[] = [
  {
    id: 'shm',
    sysTag: 'SECURE_NODE // 01',
    title: 'Structural Health Monitoring',
    shortCopy: 'Continuous vibration, real-time deck strain, and micro-deflection tracking embedded in critical supporting spans.',
    route: 'solutions/shm',
    nodeX: 500,
    nodeY: 260
  },
  {
    id: 'inspection',
    sysTag: 'SECURE_NODE // 02',
    title: 'Bridge Inspection & UAV Surveys',
    shortCopy: 'Thermographical high-altitude aerial scans and sub-surface bathymetric sonar tracking tower settlement.',
    route: 'solutions/bridge-inspection',
    nodeX: 300,
    nodeY: 120
  },
  {
    id: 'ndt',
    sysTag: 'SECURE_NODE // 03',
    title: 'Advanced Diagnostic NDT',
    shortCopy: 'High-frequency ultrasonic waves and ground penetrating radar mapping concrete reinforcement integrity.',
    route: 'solutions/ndt',
    nodeX: 700,
    nodeY: 340
  }
];

interface DigitalTwinSolutionsProps {
  onNavigate: (page: PageRoute) => void;
}

export function DigitalTwinSolutions({ onNavigate }: DigitalTwinSolutionsProps) {
  const [hoveredNode, setHoveredNode] = useState<'shm' | 'inspection' | 'ndt' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [mousePos, setMousePos] = useState({ x: 500, y: 220 });

  // Handle tracking mouse coordinate inside SVG container to calculate distance and snap active node
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    
    // Scale local cursor to original SVG viewBox 1000 x 450
    const svgWidth = 1000;
    const svgHeight = 450;
    const localX = ((e.clientX - rect.left) / rect.width) * svgWidth;
    const localY = ((e.clientY - rect.top) / rect.height) * svgHeight;

    setMousePos({ x: localX, y: localY });

    // Track physical distance to each solution node coordinate
    let closestNode: 'shm' | 'inspection' | 'ndt' | null = null;
    let minDistance = 140; // Pixels threshold for magnet snap activation

    SOLUTIONS_NODES.forEach((node) => {
      const dx = localX - node.nodeX;
      const dy = localY - node.nodeY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < minDistance) {
        minDistance = dist;
        closestNode = node.id;
      }
    });

    setHoveredNode(closestNode);
  };

  const handleMouseLeave = () => {
    setHoveredNode(null);
  };

  // Pre-calculated wave patterns for SHM telemetry
  const shmWave = Array.from({ length: 30 }, (_, i) => ({
    x: i * 8,
    y: 15 + Math.sin(i * 0.5) * 10 + Math.cos(i * 1.1) * 3
  }));

  return (
    <div 
      ref={containerRef}
      id="digital-twin-solutions-space"
      className="relative w-full py-24 bg-slate-950 text-white overflow-hidden border-y border-slate-900 select-none"
    >
      {/* Background Cybernetic Alignment Layers */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #f59e0b 1.2px, transparent 1.2px)',
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(244,129,32,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(244,129,32,0.01)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

      {/* Grid Coordinates HUD indicators on edges */}
      <div className="absolute top-6 left-6 font-mono text-[8px] text-slate-500 flex gap-4 uppercase select-none">
        <span>GRID // COORDS_ALIGNED</span>
        <span>RESOLUTION_3D // TWIN_LINK_OK</span>
      </div>
      <div className="absolute top-6 right-6 font-mono text-[8px] text-slate-550 flex gap-4 uppercase select-none">
        <span>REF_MODEL // SECURE_SENTRA_BRAGE</span>
        <span className="text-amber-500 font-bold flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
          ACTIVE FEED
        </span>
      </div>

      {/* Main Copy Intro Header */}
      <div className="max-w-4xl mx-auto text-center px-6 space-y-4 mb-20 relative z-10">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-500 font-mono text-[9.5px] uppercase tracking-[0.3em] font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.05)]">
          <Cpu className="w-3.5 h-3.5 text-amber-500 animate-spin" />
          <span>Interactive Infrastructure Simulation</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-black font-display text-white uppercase tracking-tight">
          CYBER PHYSICAL DIGITAL TWIN
        </h2>
        
        <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto font-sans font-light leading-relaxed">
          Interact with the live suspension span wireframe below. Approach or hover on physical structural nodes to calibrate localized active sensors, launch UAV flight registries, and project deep material echo diagnostics in real-time.
        </p>
      </div>

      {/* Outer Spatial Layout: Contains SVG and floating glass panels */}
      <div 
        className="max-w-7xl mx-auto px-6 relative min-h-[580px] lg:min-h-[520px] flex flex-col justify-between"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        
        {/* CENTERED SVG WIREFRAME RENDERER */}
        <div className="w-full h-full flex items-center justify-center relative bg-slate-900/10 border border-slate-900/40 rounded-[36px] p-4 lg:p-8 overflow-visible">
          
          <svg 
            ref={svgRef}
            className="w-full h-full min-h-[300px] max-h-[420px] overflow-visible select-none"
            viewBox="0 0 1000 450"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* High precision glow filters */}
              <filter id="twin-glow-amber" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="twin-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="twin-main-deck" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="30%" stopColor="#d97706" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="70%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            {/* Depth Grid Lines in Background mapping 3D Perspective */}
            <g className="opacity-10 stroke-slate-700 pointer-events-none">
              {[50, 100, 150, 200, 250, 300, 350, 400].map((yVal, i) => (
                <line key={i} x1="30" y1={yVal} x2="970" y2={yVal} strokeWidth="0.5" strokeDasharray="5 5" />
              ))}
              {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((xVal, i) => (
                <line key={i} x1={xVal} y1="30" x2={xVal} y2="420" strokeWidth="0.5" strokeDasharray="5 5" />
              ))}
            </g>

            {/* ======================================================== */}
            {/* PHYSICAL WIREFRAME DRAWINGS - ILLUMINATES ON HOVER       */}
            {/* ======================================================== */}

            {/* 1. Structural Concrete Foundations (Abutments) */}
            <path 
              d="M 10,340 L 60,340 L 60,390 L 10,390 Z" 
              className="transition-all duration-500"
              stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'}
              strokeWidth={hoveredNode === 'ndt' ? '2' : '1'}
              strokeOpacity={hoveredNode === 'ndt' ? '0.9' : '0.4'}
              fill={hoveredNode === 'ndt' ? 'rgba(245,158,11,0.03)' : 'none'}
              style={{ filter: hoveredNode && hoveredNode !== 'ndt' ? 'blur(1.5px)' : 'none' }}
            />
            <path 
              d="M 940,340 L 990,340 L 990,390 L 940,390 Z" 
              className="transition-all duration-500"
              stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'}
              strokeWidth={hoveredNode === 'ndt' ? '2' : '1'}
              strokeOpacity={hoveredNode === 'ndt' ? '0.9' : '0.4'}
              fill={hoveredNode === 'ndt' ? 'rgba(245,158,11,0.03)' : 'none'}
              style={{ filter: hoveredNode && hoveredNode !== 'ndt' ? 'blur(1.5px)' : 'none' }}
            />

            {/* 2. Main High Support Towers (T1: West at x=300, T2: East at x=700) */}
            {/* Tower 1 (West Side, Connected with Bridge Inspection) */}
            <g
              className="transition-all duration-500"
              style={{ filter: hoveredNode && hoveredNode !== 'inspection' ? 'blur(1.5px)' : 'none' }}
            >
              {/* Outer Pillars */}
              <line 
                x1="300" y1="80" x2="300" y2="390" 
                stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#475569'} 
                strokeWidth={hoveredNode === 'inspection' ? '3' : '1.5'}
                strokeOpacity={hoveredNode === 'inspection' ? '1' : '0.5'}
                className="transition-all duration-350"
              />
              <line 
                x1="285" y1="120" x2="285" y2="390" 
                stroke={hoveredNode === 'inspection' ? '#d97706' : '#334155'} 
                strokeWidth="1"
                strokeDasharray="2 2"
                strokeOpacity={hoveredNode === 'inspection' ? '0.9' : '0.4'}
              />
              <line 
                x1="315" y1="120" x2="315" y2="390" 
                stroke={hoveredNode === 'inspection' ? '#d97706' : '#334155'} 
                strokeWidth="1"
                strokeDasharray="2 2"
                strokeOpacity={hoveredNode === 'inspection' ? '0.9' : '0.4'}
              />
              {/* Architectural Cross Bracing */}
              <line x1="285" y1="140" x2="315" y2="200" stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="315" y1="140" x2="285" y2="200" stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="285" y1="230" x2="315" y2="290" stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="315" y1="230" x2="285" y2="290" stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="285" y1="320" x2="315" y2="380" stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="315" y1="320" x2="285" y2="380" stroke={hoveredNode === 'inspection' ? '#f59e0b' : '#334155'} strokeWidth="1" />
            </g>

            {/* Tower 2 (East Side, Connected with NDT diagnostics) */}
            <g
              className="transition-all duration-500"
              style={{ filter: hoveredNode && hoveredNode !== 'ndt' ? 'blur(1.5px)' : 'none' }}
            >
              {/* Outer Pillars */}
              <line 
                x1="700" y1="80" x2="700" y2="390" 
                stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#475569'} 
                strokeWidth={hoveredNode === 'ndt' ? '3' : '1.5'}
                strokeOpacity={hoveredNode === 'ndt' ? '1' : '0.5'}
                className="transition-all duration-350"
              />
              <line 
                x1="685" y1="120" x2="685" y2="390" 
                stroke={hoveredNode === 'ndt' ? '#d97706' : '#334155'} 
                strokeWidth="1"
                strokeDasharray="2 2"
                strokeOpacity={hoveredNode === 'ndt' ? '0.9' : '0.4'}
              />
              <line 
                x1="715" y1="120" x2="715" y2="390" 
                stroke={hoveredNode === 'ndt' ? '#d97706' : '#334155'} 
                strokeWidth="1"
                strokeDasharray="2 2"
                strokeOpacity={hoveredNode === 'ndt' ? '0.9' : '0.4'}
              />
              {/* Architectural Cross Bracing */}
              <line x1="685" y1="140" x2="715" y2="200" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="715" y1="140" x2="685" y2="200" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="685" y1="230" x2="715" y2="290" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="715" y1="230" x2="685" y2="290" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="685" y1="320" x2="715" y2="380" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="1" />
              <line x1="715" y1="320" x2="685" y2="380" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="1" />
            </g>

            {/* 3. The Sweeping Catenary Main Suspension Cable */}
            <path 
              d="M 50,220 Q 150,150 300,80 T 500,260 T 700,80 Q 850,150 950,220" 
              fill="none" 
              className="transition-all duration-500"
              stroke={hoveredNode ? 'rgba(255,255,255,0.06)' : '#475569'}
              strokeWidth="1.5"
            />
            {/* Active Highlight Cable Path (Superimposed on top) */}
            <path 
              d="M 50,220 Q 150,150 300,80 T 500,260 T 700,80 Q 850,150 950,220" 
              fill="none" 
              className="transition-all duration-500"
              stroke="#f59e0b"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeOpacity={hoveredNode ? 0.95 : 0}
              style={{
                filter: 'url(#twin-glow-amber)',
                transition: 'stroke-opacity 0.4s ease'
              }}
            />

            {/* 4. Horizontal Deck Span and Truss (Connected with SHM Deck Sensors) */}
            <g
              className="transition-all duration-500"
              style={{ filter: hoveredNode && hoveredNode !== 'shm' ? 'blur(1.5px)' : 'none' }}
            >
              {/* Main horizontal deck beam */}
              <line 
                x1="50" y1="260" x2="950" y2="260" 
                stroke={hoveredNode === 'shm' ? '#f59e0b' : 'url(#twin-main-deck)'} 
                strokeWidth={hoveredNode === 'shm' ? '3' : '2'}
                strokeOpacity={hoveredNode === 'shm' ? '1' : '0.86'}
              />
              {/* Rebar Truss web underneath */}
              <path 
                d="M 50,260 L 60,275 L 70,260 L 80,275 L 90,260 L 100,275 L 110,260 L 120,275 L 130,260 L 140,275 L 150,260 L 160,275 L 170,260 L 180,275 L 190,260 L 200,275 L 210,260 L 220,275 L 230,260 L 240,275 L 250,260 L 260,275 L 270,260 L 280,275 L 290,260 L 300,275 L 310,260 L 320,275 L 330,260 L 340,275 L 350,260 L 360,275 L 370,260 L 380,275 L 390,260 L 400,275 L 410,260 L 420,275 L 430,260 L 440,275 L 450,260 L 460,275 L 470,260 L 480,275 L 490,260 L 500,275 L 510,260 L 520,275 L 530,260 L 540,275 L 550,260 L 560,275 L 570,260 L 580,275 L 590,260 L 600,275 L 610,260 L 620,275 L 630,260 L 640,275 L 650,260 L 660,275 L 670,260 L 680,275 L 690,260 L 700,275 L 710,260 L 720,275 L 730,260 L 740,275 L 750,260 L 760,275 L 770,260 L 780,275 L 790,260 L 800,275 L 810,260 L 820,275 L 830,260 L 840,275 L 850,260 L 860,275 L 870,260 L 880,275 L 890,260 L 900,275 L 910,260 L 920,275 L 930,260 L 940,275 L 950,260" 
                fill="none" 
                stroke={hoveredNode === 'shm' ? '#d97706' : '#1e293b'} 
                strokeWidth="0.8"
                strokeOpacity={hoveredNode === 'shm' ? '0.95' : '0.4'}
              />
              <line 
                x1="50" y1="275" x2="950" y2="275" 
                stroke={hoveredNode === 'shm' ? '#d97706' : '#1e293b'} 
                strokeWidth="1"
                strokeOpacity={hoveredNode === 'shm' ? '0.85' : '0.3'}
              />
            </g>

            {/* 5. Suspender cables going vertically down */}
            <g 
              className="transition-all duration-500"
              style={{ filter: hoveredNode && hoveredNode !== 'shm' && hoveredNode !== 'inspection' ? 'blur(1.5px)' : 'none' }}
            >
              {[100, 140, 180, 220, 260, 340, 380, 420, 460, 540, 580, 620, 660, 740, 780, 820, 860, 900].map((xVal, idx) => {
                // Approximate y coordinating corresponding main cable height
                let yCable = 180;
                if (xVal < 300) {
                  yCable = 220 - ((xVal - 50) / 250) * 140;
                } else if (xVal >= 300 && xVal <= 500) {
                  yCable = 80 + ((xVal - 300) / 200) * 180;
                } else if (xVal > 500 && xVal <= 700) {
                  yCable = 260 - ((xVal - 500) / 200) * 180;
                } else {
                  yCable = 80 + ((xVal - 700) / 250) * 140;
                }

                const nodeActive = hoveredNode === 'shm' || (hoveredNode === 'inspection' && xVal < 450);

                return (
                  <line 
                    key={idx}
                    x1={xVal}
                    y1={yCable}
                    x2={xVal}
                    y2="260"
                    stroke={nodeActive ? '#f59e0b' : '#334155'}
                    strokeWidth={nodeActive ? '1.5' : '0.5'}
                    strokeOpacity={nodeActive ? '0.9' : '0.2'}
                    className="transition-all duration-350"
                  />
                );
              })}
            </g>

            {/* 6. Sub-Surface Geological Strata Nodes (Connected with NDT diagnostics/soil) */}
            <g
              className="transition-all duration-500"
              style={{ filter: hoveredNode && hoveredNode !== 'ndt' ? 'blur(1.5px)' : 'none' }}
            >
              {/* Sub-bedrock wave layers */}
              <path d="M 50,420 Q 250,390 500,430 T 950,400" fill="none" stroke={hoveredNode === 'ndt' ? '#d97706' : '#1e293b'} strokeWidth="1" strokeOpacity="0.4" />
              <path d="M 50,430 Q 300,410 500,440 T 950,420" fill="none" stroke={hoveredNode === 'ndt' ? '#d97706' : '#1e293b'} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 3" />
              
              {/* Foundation support piles deep into bedrock */}
              <line x1="300" y1="390" x2="300" y2="440" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#334155'} strokeWidth="2" strokeOpacity="0.6" />
              <line x1="700" y1="390" x2="700" y2="440" stroke={hoveredNode === 'ndt' ? '#f59e0b' : '#e67300'} strokeWidth={hoveredNode === 'ndt' ? '2.5' : '2'} strokeOpacity="0.8" />
              <line x1="685" y1="390" x2="685" y2="430" stroke={hoveredNode === 'ndt' ? '#d97706' : '#334155'} strokeWidth="1.5" strokeOpacity="0.5" />
              <line x1="715" y1="390" x2="715" y2="430" stroke={hoveredNode === 'ndt' ? '#d97706' : '#334155'} strokeWidth="1.5" strokeOpacity="0.5" />
            </g>

            {/* ======================================================== */}
            {/* THREE CORES HOVER-PULSING TARGET CORES                   */}
            {/* ======================================================== */}
            {SOLUTIONS_NODES.map((node) => {
              const isActive = hoveredNode === node.id;
              
              // Colors matching themes
              let lightColor = '#f59e0b'; // safety amber
              let pulseColor = 'rgba(244,129,32,0.4)';

              return (
                <g 
                  key={node.id} 
                  className="cursor-pointer"
                  onClick={() => onNavigate(node.route)}
                >
                  {/* Outer safety radar pulsing animation ring */}
                  <circle 
                    cx={node.nodeX} 
                    cy={node.nodeY} 
                    r={isActive ? "28" : "18"} 
                    stroke={lightColor} 
                    strokeWidth="1.2"
                    fill="none"
                    className="animate-ping opacity-35"
                    style={{ 
                      transformOrigin: `${node.nodeX}px ${node.nodeY}px`,
                      animationDuration: isActive ? '1.5s' : '3.5s' 
                    }}
                  />
                  
                  {/* Secondary targeting grid bounding box */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.rect
                        x={node.nodeX - 16}
                        y={node.nodeY - 16}
                        width={32}
                        height={32}
                        stroke={lightColor}
                        strokeWidth="0.8"
                        fill="none"
                        initial={{ rotate: 0, opacity: 0 }}
                        animate={{ rotate: 45, opacity: 0.8 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        style={{ transformOrigin: `${node.nodeX}px ${node.nodeY}px` }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Core interactive tracking dot */}
                  <circle 
                    cx={node.nodeX} 
                    cy={node.nodeY} 
                    r={isActive ? "7" : "5.5"} 
                    fill={isActive ? '#ffffff' : lightColor} 
                    stroke={isActive ? lightColor : '#0f172a'} 
                    strokeWidth="1.8"
                    className="transition-all duration-300"
                    style={{
                      transformOrigin: `${node.nodeX}px ${node.nodeY}px`,
                      filter: isActive ? 'drop-shadow(0 0 10px #f59e0b)' : 'none',
                    }}
                  />

                  {/* Tiny text code tagging coordinates */}
                  <text
                    x={node.nodeX}
                    y={node.nodeY - 24}
                    textAnchor="middle"
                    fill={isActive ? '#f59e0b' : '#64748b'}
                    fontSize="7"
                    fontFamily="monospace"
                    className="font-bold tracking-widest transition-colors duration-300"
                  >
                    {node.sysTag.split(' // ')[1]} // CAL
                  </text>
                </g>
              );
            })}
          </svg>

          {/* ======================================================== */}
          {/* FLOATING GLASSMORPHIC UI PANELS (bg-white/10)            */}
          {/* ======================================================== */}
          
          {/* Panel 1: STRUCTURAL HEALTH MONITORING (SHM) */}
          <div 
            className="hidden lg:block absolute"
            style={{ top: '150px', left: '44%', transform: 'translateX(-50%)' }}
          >
            <InteractiveGlassCard 
              node={SOLUTIONS_NODES[0]}
              active={hoveredNode === 'shm'}
              onHover={() => setHoveredNode('shm')}
              onLeave={() => setHoveredNode(null)}
              onNavigate={onNavigate}
            >
              <div className="space-y-2 mt-2">
                {/* Simulated Real-Time Waveform sparkline telemetry */}
                <div className="h-10 w-full rounded bg-black/60 border border-white/5 overflow-hidden relative p-1.5 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-xs font-mono text-amber-500/80 font-semibold">
                    <span>SPAN_RES_250Hz</span>
                    <span>GAP_OK</span>
                  </div>
                  <svg className="w-full h-5 text-amber-500/80" viewBox="0 0 240 30">
                    <path
                      d={`M ${shmWave.map(pt => `${pt.x},${pt.y}`).join(' L ')}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      style={{ strokeDasharray: '280', strokeDashoffset: '0' }}
                    />
                  </svg>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-400 font-semibold">
                  <span>LOAD_CAP: 48.2kN</span>
                  <span className="text-emerald-400 font-bold">SECURE_SYNC</span>
                </div>
              </div>
            </InteractiveGlassCard>
          </div>

          {/* Panel 2: BRIDGE INSPECTION & UAV SURVEY */}
          <div 
            className="hidden lg:block absolute"
            style={{ top: '30px', left: '1%' }}
          >
            <InteractiveGlassCard 
              node={SOLUTIONS_NODES[1]}
              active={hoveredNode === 'inspection'}
              onHover={() => setHoveredNode('inspection')}
              onLeave={() => setHoveredNode(null)}
              onNavigate={onNavigate}
            >
              <div className="space-y-2 mt-2">
                <div className="p-1.5 px-2.5 rounded bg-black/40 border border-white/5 flex justify-between items-center text-xs font-mono font-semibold">
                  <span className="flex items-center gap-1 text-sky-400">
                    <Eye className="w-3.5 h-3.5 text-sky-400" />
                    DRONE_VOL_CAL
                  </span>
                  <span className="text-amber-500 font-extrabold">99.8% READY</span>
                </div>
                
                {/* Viewfinder simulation and visual logs snippet */}
                <div className="grid grid-cols-2 gap-1.5 font-mono text-xs text-slate-400">
                  <div className="p-1 border border-white/5 bg-black/20 text-center">
                    <span className="block text-[10px] text-slate-500 font-semibold">UAV ALTITUDE</span>
                    <strong className="text-white">42.8 m</strong>
                  </div>
                  <div className="p-1 border border-white/5 bg-black/20 text-center">
                    <span className="block text-[10px] text-slate-500 font-semibold">THERM_SIG</span>
                    <strong className="text-emerald-400">NORM_CAL</strong>
                  </div>
                </div>
              </div>
            </InteractiveGlassCard>
          </div>

          {/* Panel 3: ADVANCED DIAGNOSTIC NDT */}
          <div 
            className="hidden lg:block absolute"
            style={{ top: '240px', right: '1%' }}
          >
            <InteractiveGlassCard 
              node={SOLUTIONS_NODES[2]}
              active={hoveredNode === 'ndt'}
              onHover={() => setHoveredNode('ndt')}
              onLeave={() => setHoveredNode(null)}
              onNavigate={onNavigate}
            >
              <div className="space-y-2 mt-2">
                {/* Sonar echo and thickness parameters */}
                <div className="h-9 w-full flex items-center justify-between border border-white/5 bg-black/40 px-2 rounded">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono text-slate-400 block leading-none font-semibold">CONCRETE_DEPTH</span>
                    <strong className="text-xs font-mono text-amber-500 font-extrabold Block">426.5 mm</strong>
                  </div>
                  {/* Pulsating sonar feedback arc */}
                  <div className="flex gap-[1px] items-end pb-1 h-6">
                    {[10, 40, 70, 30, 90, 50, 20].map((h, i) => (
                      <div key={i} className="w-0.5 bg-amber-500" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-450 leading-none font-semibold">
                  <span>REBAR_SPACING: 150mm</span>
                  <span className="text-amber-500 font-bold uppercase">GPR_OK</span>
                </div>
              </div>
            </InteractiveGlassCard>
          </div>

        </div>

      </div>

      {/* Responsive Section bottom flex stack of all three panels on mobile (to ensure layout stability and zero screen clipping/jitter) */}
      <div className="block lg:hidden max-w-xl mx-auto px-6 mt-8 space-y-4">
        <span className="text-xs font-mono text-slate-500 tracking-widest block uppercase text-center font-bold">
          Tap each module Below to inspect twin parameters
        </span>
        
        {SOLUTIONS_NODES.map((node) => (
          <div 
            key={node.id} 
            className={`p-5 rounded-2xl border transition-all duration-300 ${
              hoveredNode === node.id 
                ? 'bg-slate-900 border-amber-500/40 shadow-lg' 
                : 'bg-slate-900/40 border-slate-800'
            }`}
            onClick={() => {
              setHoveredNode(hoveredNode === node.id ? null : node.id);
            }}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-xs font-mono text-amber-500 tracking-widest font-bold uppercase block">
                  {node.sysTag}
                </span>
                <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider">
                  {node.title}
                </h4>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(node.route);
                }}
                className="p-1 px-1.5 bg-amber-500/10 border border-amber-500/20 rounded text-amber-500 text-xs font-mono font-bold uppercase hover:bg-amber-500 hover:text-black transition-colors"
              >
                ACCESS SECURE
              </button>
            </div>
            <p className="text-[11px] text-slate-400 font-sans font-light mt-2 leading-relaxed">
              {node.shortCopy}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

// Sub-component wrapper for floating cursor-aligned glassmorphic cards
function InteractiveGlassCard({
  node,
  active,
  onHover,
  onLeave,
  onNavigate,
  children
}: {
  node: NodeInfo;
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
  onNavigate: (route: PageRoute) => void;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      animate={{
        scale: active ? 1.05 : 0.98,
        filter: active ? 'blur(0px)' : 'blur(0px)', // No forced blurs on hovered card text
        borderColor: active ? 'rgba(244, 129, 32, 0.4)' : 'rgba(255, 255, 255, 0.08)',
        boxShadow: active ? '0 12px 40px rgba(244, 129, 32, 0.15)' : '0 8px 32px rgba(0,0,0,0.4)'
      }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className={`w-[260px] p-4 rounded-2xl border bg-slate-950/40 backdrop-blur-md text-left text-white overflow-hidden relative cursor-pointer ${
        active ? 'border-amber-500/40' : 'border-white/5'
      }`}
      onClick={() => onNavigate(node.route)}
    >
      {/* Absolute top glowing line segment */}
      <AnimatePresence>
        {active && (
          <motion.div 
            initial={{ left: '-100%' }}
            animate={{ left: '100%' }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
            className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#f59e0b] to-transparent z-10 w-24"
          />
        )}
      </AnimatePresence>

      <div className="space-y-1 relative z-10">
        <div className="flex justify-between items-center">
          <span className="text-xs font-mono text-slate-500 tracking-widest font-black uppercase block">
            {node.sysTag}
          </span>
          <div className="relative flex items-center justify-center shrink-0 w-2.5 h-2.5">
            <span className={`absolute w-2 h-2 rounded-full ${active ? 'bg-amber-500 animate-pulse' : 'bg-slate-700'}`} />
            <span className={`relative w-1.5 h-1.5 rounded-full ${active ? 'bg-amber-500' : 'bg-slate-700'}`} />
          </div>
        </div>

        <h3 className="text-xs font-display font-black text-white hover:text-amber-500 uppercase tracking-wide leading-none py-1 transition-colors">
          {node.title}
        </h3>
        
        <p className="text-xs text-slate-400 font-sans font-medium leading-relaxed">
          {node.shortCopy}
        </p>

        {children}

        {/* Action redirect button */}
        <div className="border-t border-white/5 pt-2 flex justify-between items-center text-xs font-mono text-slate-500 pr-1 select-none">
          <span>COORDINATES VALIDATED</span>
          <span className="flex items-center gap-1 font-bold text-amber-500 uppercase hover:text-amber-400 group">
            <span>CALIBRATE</span>
            <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
