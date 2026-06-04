import { useState, useRef, useEffect } from 'react';
import { motion, useSpring, useMotionValueEvent, useMotionValue } from 'motion/react';
import { 
  Scan,
  Cpu, 
  Layers, 
  Compass, 
  Activity, 
  Info, 
  CheckCircle2, 
  AlertTriangle,
  RotateCcw,
  Zap,
  Radio,
  Eye,
  Settings,
  ShieldAlert
} from 'lucide-react';

interface NdtXrayRevealProps {
  onNavigate?: (route: any) => void;
}

export function NdtXrayReveal({ onNavigate }: NdtXrayRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskContainerRef = useRef<HTMLDivElement>(null);
  const lensContainerRef = useRef<HTMLDivElement>(null);

  // Calibration state overrides
  const [lensRadius, setLensRadius] = useState<number>(140);
  const [frequency, setFrequency] = useState<number>(4.5); // GHz/MHz
  const [powerLevel, setPowerLevel] = useState<number>(85); // %
  const [filterMode, setFilterMode] = useState<'rebar' | 'thermal' | 'stress'>('rebar');
  const [activeDefect, setActiveDefect] = useState<string | null>(null);
  const [scanLocked, setScanLocked] = useState<boolean>(false);
  const [lockedCoords, setLockedCoords] = useState({ x: 420, y: 220 });

  // Spring physical values for cursor following
  const mouseX = useMotionValue(580);
  const mouseY = useMotionValue(230);

  const springConfig = { stiffness: 140, damping: 22, mass: 0.8 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const [mousePosState, setMousePosState] = useState({ x: 580, y: 230 });
  const [springPosState, setSpringPosState] = useState({ x: 580, y: 230 });
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Check if user is near any known physical hotspots to draw targeting crosshairs
  const hotspots = [
    { id: 'h01', x: 480, y: 250, title: 'Span Deck Joint Fatigue', detail: 'Micro-fissures in seasonal expansion seal. Joint slippage tracked under 0.04mm.', status: 'warning' },
    { id: 'h02', x: 850, y: 290, title: 'East Pier Core Void', detail: 'Acoustic attenuation shows aggregate segregation in deep interior pour.', status: 'critical' },
    { id: 'h03', x: 350, y: 180, title: 'West Column Tension Peak', detail: 'Normal strain range. Compression index measured at 210 microstrain.', status: 'nominal' }
  ];

  // Mouse coordinate tracker
  const handleMouseMove = (e: React.MouseEvent) => {
    if (scanLocked) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    mouseX.set(localX);
    mouseY.set(localY);
    setMousePosState({ x: Math.round(localX), y: Math.round(localY) });
    setIsHovered(true);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!scanLocked) {
      setIsHovered(false);
      // Center the scanner on mouse exit for elegant standby presentation
      mouseX.set(580);
      mouseY.set(230);
    }
  };

  // Keep DOM elements positioned dynamically via high-performance springs
  useMotionValueEvent(springX, "change", (latestX) => {
    const latestY = springY.get();
    setSpringPosState({ x: Math.round(latestX), y: Math.round(latestY) });
    
    if (maskContainerRef.current) {
      maskContainerRef.current.style.clipPath = `circle(${lensRadius}px at ${latestX}px ${latestY}px)`;
    }
    if (lensContainerRef.current) {
      lensContainerRef.current.style.transform = `translate3d(${latestX}px, ${latestY}px, 0)`;
    }

    // Dynamic hotspot hover detection
    if (!scanLocked) {
      let activeId: string | null = null;
      hotspots.forEach(pt => {
        const dx = latestX - pt.x;
        const dy = latestY - pt.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < lensRadius - 10 && dist < 70) {
          activeId = pt.id;
        }
      });
      setActiveDefect(activeId);
    }
  });

  useMotionValueEvent(springY, "change", (latestY) => {
    const latestX = springX.get();
    setSpringPosState({ x: Math.round(latestX), y: Math.round(latestY) });

    if (maskContainerRef.current) {
      maskContainerRef.current.style.clipPath = `circle(${lensRadius}px at ${latestX}px ${latestY}px)`;
    }
    if (lensContainerRef.current) {
      lensContainerRef.current.style.transform = `translate3d(${latestX}px, ${latestY}px, 0)`;
    }
  });

  // Re-apply clip-path when lensRadius dynamically changes
  useEffect(() => {
    const curX = springX.get();
    const curY = springY.get();
    if (maskContainerRef.current) {
      maskContainerRef.current.style.clipPath = `circle(${lensRadius}px at ${curX}px ${curY}px)`;
    }
  }, [lensRadius]);

  const toggleScanLock = () => {
    if (scanLocked) {
      setScanLocked(false);
    } else {
      setScanLocked(true);
      setLockedCoords({ x: springPosState.x, y: springPosState.y });
    }
  };

  const getDefectColorClass = (status: string) => {
    if (status === 'critical') return 'text-red-500 bg-red-500/10 border-red-500/20';
    if (status === 'warning') return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
  };

  return (
    <div id="ndt-xray-interactive-space" className="w-full space-y-8 select-none">
      
      {/* Dynamic Sub-header Stats HUD */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-slate-900/40 border border-slate-900 rounded-2xl gap-4">
        <div className="space-y-1">
          <span className="text-[8px] font-mono tracking-[0.3em] text-slate-500 font-extrabold uppercase">
            Sensing Gateway // Volumetric Concrete Scanner
          </span>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Scan className="w-5 h-5 text-amber-500 animate-pulse" />
            Interactive Scan-to-BIM & NDT Projections
          </h2>
        </div>
        
        <div className="flex flex-wrap gap-3 font-mono text-[9px] text-slate-400">
          <div className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            <span>FREQUENCY: <strong className="text-white">{frequency} GHz</strong></span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>COUPLING: <strong className="text-white">ULTRA-GEL 98%</strong></span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/5">
            <span>GRID: <strong className="text-amber-500">10mm x 10mm</strong></span>
          </div>
        </div>
      </div>

      {/* Main Dual-Layer Viewport Screen */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full h-[520px] md:h-[620px] bg-sky-950/20 rounded-[2.5rem] border border-slate-900 overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.8)] cursor-none"
      >
        {/* ======================================================== */}
        {/* BASE LAYER: Photographic Representation                  */}
        {/* ======================================================== */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <BridgeArtwork mode="photo" filter={filterMode} activeHotspot={activeDefect} />
        </div>

        {/* ======================================================== */}
        {/* X-RAY REVEAL LAYER: Neon Amber BIM & Rebar Mesh          */}
        {/* ======================================================== */}
        <div 
          ref={maskContainerRef}
          className="absolute inset-0 z-10 select-none pointer-events-none bg-slate-950 transition-all duration-300"
          style={{
            clipPath: `circle(${lensRadius}px at ${springPosState.x}px ${springPosState.y}px)`
          }}
        >
          {/***** Cybernetic Background strata matrix inside the mask view *****/}
          <div 
            className="absolute inset-0 opacity-[0.16] pointer-events-none mix-blend-screen"
            style={{
              backgroundImage: 'radial-gradient(circle, #f59e0b 0.8px, transparent 0.8px)',
              backgroundSize: '20px 20px'
            }}
          />
          <BridgeArtwork mode="xray" filter={filterMode} activeHotspot={activeDefect} />
        </div>

        {/* ======================================================== */}
        {/* HIGH-TECH FLOATING SCANNER LENS                          */}
        {/* ======================================================== */}
        <div 
          ref={lensContainerRef}
          className="absolute top-0 left-0 z-30 pointer-events-none flex items-center justify-center"
          style={{
            width: '0px',
            height: '0px',
            transform: `translate3d(${springPosState.x}px, ${springPosState.y}px, 0)`,
            willChange: 'transform'
          }}
        >
          {/* Glass perimeter backdrop blur element */}
          <div 
            className="absolute shrink-0 border border-amber-500/50 rounded-full flex items-center justify-center transition-transform shadow-[0_0_30px_rgba(245,158,11,0.18)]"
            style={{
              width: `${lensRadius * 2}px`,
              height: `${lensRadius * 2}px`,
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)'
            }}
          >
            {/* Horizontal & Vertical Crosshair reticles */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[0.5px] bg-amber-500/15" />
            <div className="absolute left-0 right-0 top-1/2 h-[0.5px] bg-amber-500/15" />

            {/* Micro outer compass rings */}
            <div className="absolute inset-2 border border-dashed border-amber-500/10 rounded-full" />
            <div className="absolute inset-[30px] border border-amber-500/5 rounded-full" />

            {/* Framing corners ticker */}
            <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-amber-500/65" />
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-amber-500/65" />
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-amber-500/65" />
            <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-amber-500/65" />

            {/* Dynamic floating readout HUD alongside the ring */}
            <div className="absolute top-1/2 left-[calc(100%+20px)] -translate-y-1/2 p-3 bg-slate-950/95 border border-amber-500/35 rounded-xl font-mono text-[8px] text-amber-500 space-y-1.5 w-[145px] shadow-[0_4px_24px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <div className="flex justify-between items-center border-b border-amber-500/20 pb-1">
                <span className="font-extrabold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                  NDT SCANNER
                </span>
                <span className="text-slate-400">V.48</span>
              </div>
              <div className="space-y-0.5 text-slate-300">
                <p>COORD_X: <strong className="text-white font-bold">{springPosState.x} px</strong></p>
                <p>COORD_Y: <strong className="text-white font-bold">{springPosState.y} px</strong></p>
                <p>STRUCT_T: <strong className="text-white">CONCRETE Arch</strong></p>
                <p className="flex justify-between">
                  <span>DENSITY</span>
                  <span className="text-emerald-400 font-bold">SOLID</span>
                </p>
              </div>
              <div className="border-t border-amber-500/20 pt-1 text-xs text-slate-450 leading-none">
                {scanLocked ? "[ LOCK CALIBRATED ]" : "CLICK SCREEN TO CAPTURE"}
              </div>
            </div>

            {/* Secondary Radar ping concentric circle */}
            <div className="absolute inset-0 border border-amber-500/40 rounded-full animate-pulse opacity-25" />
          </div>

          {/* Central tiny sensor targeting dot */}
          <div className="absolute w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_8px_#f48120]" />
        </div>

        {/* Hotspot anchor markers underneath */}
        {hotspots.map(pt => (
          <div 
            key={pt.id}
            className="absolute z-20 pointer-events-none"
            style={{ left: pt.x, top: pt.y }}
          >
            {/* Blinking core indicators */}
            <span className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full animate-ping opacity-45 ${pt.status === 'critical' ? 'bg-red-500' : pt.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
            <span className={`absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border border-black/50 shadow-md ${pt.status === 'critical' ? 'bg-red-500 animate-pulse' : pt.status === 'warning' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
          </div>
        ))}

        {/* HUD calibration frames */}
        <div className="absolute top-4 left-6 font-mono text-[8px] text-slate-500 flex gap-4 uppercase select-none z-20 pointer-events-none">
          <span>COORDINATES // DYNAMIC MAP</span>
          <span>MODE: <strong className="text-amber-500">{filterMode.toUpperCase()}_NDT</strong></span>
        </div>
        <div className="absolute top-4 right-6 font-mono text-[8.5px] text-slate-500 flex gap-4 uppercase select-none z-20 pointer-events-none">
          <span className="text-amber-500 font-bold flex items-center gap-1">
            <Radio className="w-2.5 h-2.5 text-amber-500 animate-pulse" />
            PROBE LINK ACTIVE
          </span>
        </div>

        {/* Hover/Move instructions prompt */}
        {!isHovered && !scanLocked && (
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center text-center space-y-4 z-40 p-6 pointer-events-none">
            <div className="w-12 h-12 rounded-full border border-amber-500/35 bg-amber-500/5 animate-bounce flex items-center justify-center text-amber-500">
              <Scan className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="text-sm font-mono font-extrabold text-white uppercase tracking-wider">
                INSPECT INFRASTRUCTURE
              </h3>
              <p className="text-[11px] text-slate-400 font-sans font-light leading-relaxed">
                Hover or drag cursor across the bridge viewport screen to inject standard concrete with high-intensity laser scans and project the interior rebar mesh.
              </p>
            </div>
          </div>
        )}

        {/* Anchor click triggers lock state */}
        <div 
          onClick={toggleScanLock}
          className="absolute inset-0 z-20 cursor-none"
        />
      </div>

      {/* Interactive Scan Control Deck Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Control Column */}
        <div className="lg:col-span-8 p-6 bg-slate-900/40 border border-slate-900 rounded-[2rem] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[8.5px] font-mono text-amber-500 uppercase tracking-widest block font-bold">SCANNING PARAMETERS COMMAND</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Parameter 1 */}
              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
                <span className="text-xs font-mono text-slate-450 block font-semibold">LENS CAPTURE SIZE</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-white font-extrabold">{lensRadius * 2} mm</span>
                  <span className="text-xs font-mono text-amber-500 font-bold">DIAG_H</span>
                </div>
                <input 
                  type="range" 
                  min="80" 
                  max="200" 
                  value={lensRadius} 
                  onChange={(e) => setLensRadius(Number(e.target.value))}
                  className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Parameter 2 */}
              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
                <span className="text-xs font-mono text-slate-450 block font-semibold">SCAN FREQUENCY</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-white font-extrabold">{frequency} GHz</span>
                  <span className="text-xs font-mono text-[#00ffc2] font-bold">GPR_MOD</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  step="0.5"
                  value={frequency} 
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Parameter 3 */}
              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
                <span className="text-xs font-mono text-slate-450 block font-semibold">RF EMITTING POWER</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-white font-extrabold">{powerLevel}%</span>
                  <span className="text-xs font-mono text-cyan-400 font-bold">GAIN_DB</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  value={powerLevel} 
                  onChange={(e) => setPowerLevel(Number(e.target.value))}
                  className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

            </div>
          </div>

          {/* Toggle buttons */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-900 justify-between items-center gap-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono text-slate-550 flex items-center pr-2 uppercase font-semibold">Projections:</span>
              {[
                { id: 'rebar', label: 'BIM / REBAR MESH', color: 'accent-amber-500' },
                { id: 'thermal', label: 'THERMAL FLIR', color: 'accent-yellow-500' },
                { id: 'stress', label: 'FEA MATERIAL STRESS', color: 'accent-red-500' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setFilterMode(opt.id as any)}
                  className={`px-3 py-1.5 rounded-lg border font-mono text-xs uppercase tracking-wider transition-all focus:outline-none cursor-pointer ${
                    filterMode === opt.id 
                      ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 font-extrabold' 
                      : 'bg-transparent border-slate-800 text-slate-550 hover:border-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              onClick={toggleScanLock}
              className={`px-4 py-1.5 rounded-lg border font-mono text-xs tracking-wide focus:outline-none cursor-pointer uppercase flex items-center gap-1.5 transition-all ${
                scanLocked 
                  ? 'bg-red-500/15 border-red-500/30 text-red-400 animate-pulse font-bold' 
                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <Settings className={`w-3.5 h-3.5 ${scanLocked ? 'animate-spin' : ''}`} />
              <span>{scanLocked ? "[ UNLOCK LENS ]" : "LOCK CALIBRATION"}</span>
            </button>
          </div>
        </div>

        {/* Right Defect Diagnosis Feed Terminal */}
        <div className="lg:col-span-4 p-6 bg-slate-900/40 border border-slate-900 rounded-[2rem] flex flex-col justify-between relative overflow-hidden min-h-[220px]">
          <div className="space-y-3">
            <span className="text-xs font-mono text-red-450 uppercase tracking-widest block font-bold">
              DIAGNOSTIC TELEMETRY FEED
            </span>
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono font-black text-white uppercase tracking-wider">
                Defect Identification Node
              </h4>
              <p className="text-xs text-slate-400 font-sans font-medium leading-relaxed">
                Scan across the hotspots to intercept localized structural fatigue and soil shifts.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-900">
            {activeDefect ? (
              (() => {
                const diag = hotspots.find(h => h.id === activeDefect);
                if (!diag) return null;
                return (
                  <div className={`p-4 rounded-xl border space-y-2 select-none ${getDefectColorClass(diag.status)}`}>
                    <div className="flex justify-between items-center text-[8px] font-mono uppercase font-black">
                      <span className="flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        {diag.status.toUpperCase()}_LOG
                      </span>
                      <span>NODE ID: {diag.id.toUpperCase()}</span>
                    </div>
                    <strong className="text-[11px] uppercase font-mono block leading-none text-white">{diag.title}</strong>
                    <p className="text-[9.5px] leading-relaxed normal-case font-light text-slate-400">
                      {diag.detail}
                    </p>
                  </div>
                );
              })()
            ) : (
              <div className="p-4 rounded-xl border border-slate-800/40 bg-slate-950/20 text-center py-6">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wide font-black">
                  NO ACTIVE DETECT ANOMALIES
                </span>
                <span className="block text-xs text-slate-550 font-mono mt-1 lowercase font-light leading-relaxed">
                  hover target icons inside scanner zone to read volumetric parameters
                </span>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}

// Reusable SVG Bridge structural vectors to assure pixel-level alignment
function BridgeArtwork({ mode, filter, activeHotspot }: { mode: 'photo' | 'xray', filter: 'rebar' | 'thermal' | 'stress', activeHotspot: string | null }) {
  const isXray = mode === 'xray';
  
  // High-fidelity structural dimensions
  const dX = 1200;
  const dY = 500;

  // Render variables corresponding to different diagnostics
  let towerStroke = isXray ? '#f59e0b' : '#334155';
  let deckStroke = isXray ? '#d97706' : '#1e293b';

  return (
    <svg 
      viewBox={`0 0 ${dX} ${dY}`} 
      className="w-full h-full object-cover transition-colors duration-400 pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sky styling gradients */}
        <linearGradient id="bridge-sky-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0a1424" />
          <stop offset="40%" stopColor="#0f2038" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <linearGradient id="cyber-sky-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#010307" />
          <stop offset="100%" stopColor="#020713" />
        </linearGradient>

        {/* Concrete pillars isometric side shadow */}
        <linearGradient id="pier-shading-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.4)" />
        </linearGradient>

        {/* Laser glow filter */}
        <filter id="ndt-glow-xray" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 1. Environment Backdrop Layout */}
      {!isXray ? (
        <>
          <rect width={dX} height={dY} fill="url(#bridge-sky-grad)" />
          {/* Subtle clouds vector overlay */}
          <path d="M-50,80 Q250,110 500,70 T1050,90 L1250,120 L1250,0 L-50,0 Z" fill="rgba(255,255,255,0.01)" />
          {/* Distant mountains silhouette */}
          <path d="M 0,350 L 150,220 L 320,280 L 580,180 L 800,260 L 1050,190 L 1200,310 L 1200,430 L 0,430 Z" fill="#0b1320" />
          <path d="M 0,380 L 250,290 L 480,340 L 720,240 L 980,310 L 1200,320 L 1200,430 L 0,430 Z" fill="#0d1829" opacity="0.6" />
        </>
      ) : (
        <>
          <rect width={dX} height={dY} fill="url(#cyber-sky-grad)" />
          {/* Grid lines layout in background inside xray */}
          <g stroke="rgba(245,158,11,0.025)" strokeWidth="0.5">
            {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100].map(x => (
              <line key={x} x1={x} y1="0" x2={x} y2={dY} />
            ))}
            {[50, 100, 150, 200, 250, 300, 350, 400, 450].map(y => (
              <line key={y} x1="0" y1={y} x2={dX} y2={y} />
            ))}
          </g>
        </>
      )}

      {/* 2. Deep Ground Stratum and River */}
      {!isXray ? (
        <>
          {/* River water */}
          <rect x="0" y="415" width={dX} height="90" fill="#132338" />
          <path d="M 0,415 Q 300,410 600,418 T 1200,413 L 1200,435 L 0,435 Z" fill="#0f1a2a" opacity="0.6" />
          {/* Geological strata */}
          <path d="M 0,430 Q 350,425 700,435 T 1200,428 L 1200,500 L 0,500 Z" fill="#1e1b18" />
          <path d="M 0,455 Q 400,448 800,460 T 1200,450 L 1200,500 L 0,500 Z" fill="#141210" />
        </>
      ) : (
        <>
          {/* Wireframe River & deep strata lines inside xray view */}
          <rect x="0" y="415" width={dX} height="90" fill="#02050b" />
          <g stroke="rgba(244,129,32,0.18)" strokeWidth="0.8">
            <line x1="0" y1="415" x2={dX} y2="415" />
            <path d="M 0,430 Q 300,418 600,435 T 1200,425" fill="none" strokeDasharray="3 3" />
            <path d="M 0,455 Q 450,440 900,465 T 1200,448" fill="none" />
            <path d="M 0,480 Q 350,470 700,490 T 1200,475" fill="none" strokeDasharray="5 5" />
          </g>
        </>
      )}

      {/* ======================================================== */}
      {/* 3. PHYSICAL BRIDGE CORE STRUCTURAL GEOMETRIES           */}
      {/* ======================================================== */}

      {/* Tower 1 (West Column at x=350) */}
      <g>
        {!isXray ? (
          <>
            {/* Massive physical concrete pillar silhouettes */}
            <rect x="330" y="100" width="40" height="320" fill="#cbd5e1" />
            <rect x="370" y="100" width="10" height="320" fill="#94a3b8" /> {/* isometric shadow strip */}
            <rect x="320" y="410" width="70" height="20" fill="#475569" /> {/* footing */}
            {/* Arch cutouts in concrete */}
            <path d="M 330,220 C 330,190 380,190 380,220 L 380,300 C 380,310 330,310 330,300 Z" fill="#0f2038" opacity="0.95" />
            <path d="M 330,340 C 330,320 380,320 380,340 L 380,410 L 330,410 Z" fill="#0a1424" opacity="0.95" />
          </>
        ) : (
          <g>
            {/* Core glowing lines outlining West column */}
            <rect 
              x="330" y="100" width="50" height="320" 
              fill="rgba(245,158,11,0.01)" 
              stroke="#f59e0b" 
              strokeWidth="1.8"
              style={{ filter: 'url(#ndt-glow-xray)' }}
            />
            <rect x="320" y="410" width="70" height="15" fill="none" stroke="#d97706" strokeWidth="1.2" />

            {/* IF filter is 'rebar': display inner metal rebar grid within the pillar */}
            {filter === 'rebar' && (
              <g stroke="rgba(245,158,11,0.3)" strokeWidth="0.7">
                {/* Vertical steel reinforcing rebar rods */}
                {[335, 340, 345, 350, 355, 360, 365, 370, 375].map(rx => (
                  <line key={rx} x1={rx} y1="102" x2={rx} y2="410" />
                ))}
                {/* Horizontal stirrup ties grids */}
                {Array.from({ length: 30 }, (_, idx) => 110 + idx * 10).map(ry => (
                  <line key={ry} x1="330" y1={ry} x2="380" y2={ry} />
                ))}
              </g>
            )}

            {/* IF filter is 'thermal': display heat-signature overlay colors inside the structure */}
            {filter === 'thermal' && (
              <g opacity="0.75" className="mix-blend-color-add">
                <rect x="333" y="105" width="44" height="150" fill="url(#thermal-joint-heat)" />
                <defs>
                  <linearGradient id="thermal-joint-heat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </g>
            )}

            {/* IF filter is 'stress': show stress fatigue maps on the girder joints */}
            {filter === 'stress' && (
              <path d="M 330,100 L 380,100 L 380,180 L 330,180 Z" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="0.8" />
            )}
          </g>
        )}
      </g>

      {/* Tower 2 (East Column at x=850) */}
      <g>
        {!isXray ? (
          <>
            <rect x="830" y="100" width="40" height="320" fill="#cbd5e1" />
            <rect x="870" y="100" width="10" height="320" fill="#94a3b8" />
            <rect x="820" y="410" width="70" height="20" fill="#475569" />
            {/* Arch cutouts */}
            <path d="M 830,220 C 830,190 880,190 880,220 L 880,300 C 880,310 830,310 830,300 Z" fill="#0f2038" opacity="0.95" />
            <path d="M 830,340 C 830,320 880,320 880,340 L 880,410 L 830,410 Z" fill="#0a1424" opacity="0.95" />
          </>
        ) : (
          <g>
            <rect 
              x="830" y="100" width="50" height="320" 
              fill="rgba(245,158,11,0.01)" 
              stroke="#f59e0b" 
              strokeWidth="1.8"
              style={{ filter: 'url(#ndt-glow-xray)' }}
            />
            <rect x="820" y="410" width="70" height="15" fill="none" stroke="#d97706" strokeWidth="1.2" />

            {/* Rebar grid within Column */}
            {filter === 'rebar' && (
              <g stroke="rgba(245,158,11,0.3)" strokeWidth="0.7">
                {[835, 840, 845, 850, 855, 860, 865, 870, 875].map(rx => (
                  <line key={rx} x1={rx} y1="102" x2={rx} y2="410" />
                ))}
                {Array.from({ length: 30 }, (_, idx) => 110 + idx * 10).map(ry => (
                  <line key={ry} x1="830" y1={ry} x2="880" y2={ry} />
                ))}
              </g>
            )}

            {/* Concrete Void core anomaly overlay in NDT inside East pillar foundation */}
            <circle cx="850" cy="290" r="14" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3 3 animate-pulse" />
            <line x1="850" y1="290" x2="905" y2="280" stroke="#ef4444" strokeWidth="0.8" />
            <text x="912" y="283" fill="#ef4444" fontSize="8" fontFamily="monospace" fontWeight="bold">VOID_NODE // GPR_ATTENUATION</text>
          </g>
        )}
      </g>

      {/* 4. Beautiful Sweeping Main Arch Underneath (Spanning from x=200 to x=1000) */}
      <g>
        {!isXray ? (
          <>
            {/* Dynamic concrete structural arch */}
            <path d="M 180,410 Q 600,160 1020,410 L 980,410 Q 600,200 220,410 Z" fill="#e2e8f0" />
            <path d="M 180,410 Q 600,160 1020,410" fill="none" stroke="#94a3b8" strokeWidth="4" />
          </>
        ) : (
          <g>
            <path 
              d="M 180,410 Q 600,160 1020,410" 
              fill="none" 
              stroke="#f59e0b" 
              strokeWidth="3" 
              style={{ filter: 'url(#ndt-glow-xray)' }}
            />
            <path d="M 220,410 Q 600,200 980,410" fill="none" stroke="#d97706" strokeWidth="1.5" />
            
            {/* Rebar mesh inside bottom support arch */}
            {filter === 'rebar' && (
              <g stroke="rgba(245,158,11,0.2)" strokeWidth="0.6">
                <path d="M 190,410 Q 600,175 1010,410" fill="none" />
                <path d="M 200,410 Q 600,185 1000,410" fill="none" />
                <path d="M 210,410 Q 600,195 990,410" fill="none" />
                {/* Structural brackets */}
                {[260, 320, 380, 440, 500, 560, 620, 680, 740, 800, 860, 920, 960].map((xr, i) => {
                  return (
                    <line key={i} x1={xr} y1="360" x2={xr} y2="400" strokeDasharray="2 2" />
                  );
                })}
              </g>
            )}
          </g>
        )}
      </g>

      {/* 5. ROADWAY DECK SPAN (Horizontal at y=250) */}
      <g>
        {!isXray ? (
          <g>
            {/* Realistic layered roadway slab */}
            <rect x="0" y="245" width={dX} height="12" fill="#334155" /> {/* asphalt coating */}
            <rect x="0" y="257" width={dX} height="6" fill="#e2e8f0" />  {/* bottom structural steel slab */}
            <line x1="0" y1="245" x2={dX} y2="245" stroke="#475569" strokeWidth="1.5" /> {/* guard rail bottom */}
            <line x1="0" y1="235" x2={dX} y2="235" stroke="rgba(255,255,255,0.2)" strokeWidth="1" /> {/* guard rail top */}
            {/* Guard rail support pillars */}
            {Array.from({ length: 40 }, (_, i) => i * 30).map(xVal => (
              <line key={xVal} x1={xVal} y1="235" x2={xVal} y2="245" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
            ))}
          </g>
        ) : (
          <g>
            <rect 
              x="0" y="245" width={dX} height="18" 
              fill="rgba(244,129,32,0.02)" 
              stroke="#f59e0b" 
              strokeWidth="2" 
              style={{ filter: 'url(#ndt-glow-xray)' }}
            />
            {filter === 'rebar' && (
              <g stroke="rgba(245,158,11,0.25)" strokeWidth="0.8">
                {/* Embedded dynamic stress strain indicators inside concrete deck slab */}
                <line x1="0" y1="250" x2={dX} y2="250" />
                <line x1="0" y1="253" x2={dX} y2="253" strokeDasharray="4 4" />
                <line x1="0" y1="256" x2={dX} y2="256" />

                {/* Vertical compression bars */}
                {Array.from({ length: 120 }, (_, i) => i * 10).map(xv => (
                  <line key={xv} x1={xv} y1="245" x2={xv} y2="263" />
                ))}
              </g>
            )}

            {/* Micro fatigue fissure anomaly indication inside the concrete deck joint */}
            <g opacity="0.95">
              <path d="M 476,246 L 479,251 Q 482,248 485,255 T 489,261" fill="none" stroke="#f59e0b" strokeWidth="1.5" className="animate-pulse" />
              <line x1="480" y1="255" x2="520" y2="230" stroke="#f59e0b" strokeWidth="0.6" strokeDasharray="2 2" />
              <text x="526" y="233" fill="#f59e0b" fontSize="7.5" fontFamily="monospace" fontWeight="bold">FATIGUE_SLIP // AP_GRID_94</text>
            </g>
          </g>
        )}
      </g>

      {/* 6. Catenary Cable Ropes & Arch support vertical structural cables */}
      <g>
        {!isXray ? (
          <g stroke="#64748b" strokeWidth="1" opacity="0.8">
            {/* Supporting cables connecting Deck to Arch underneath */}
            {[260, 290, 320, 350, 380, 410, 440, 470, 500, 530, 560, 590, 620, 655, 690, 720, 750, 780, 810, 840, 870, 900, 930, 960].map((cx, idx) => {
              // Calculate y at concrete arch height
              let yArch = 410;
              if (cx >= 180 && cx <= 1020) {
                // approximate parabolic arch coordinate height
                const t = (cx - 600) / 420;
                yArch = 160 + t * t * 250;
              }
              const yDeck = 250;
              return (
                <line key={idx} x1={cx} y1={yDeck} x2={cx} y2={yArch} />
              );
            })}
          </g>
        ) : (
          <g stroke="rgba(244,129,32,0.4)" strokeWidth="1" style={{ filter: 'url(#ndt-glow-xray)' }}>
            {[260, 290, 320, 350, 380, 410, 440, 470, 500, 530, 560, 590, 620, 655, 690, 720, 750, 780, 810, 840, 870, 900, 930, 960].map((cx, idx) => {
              let yArch = 410;
              if (cx >= 180 && cx <= 1020) {
                const t = (cx - 600) / 420;
                yArch = 160 + t * t * 250;
              }
              const yDeck = 250;
              return (
                <line 
                  key={idx} 
                  x1={cx} 
                  y1={yDeck} 
                  x2={cx} 
                  y2={yArch}
                  stroke={filter === 'stress' ? 'rgba(239, 68, 68, 0.45)' : 'rgba(244,129,32,0.4)'}
                  strokeDasharray="2 2"
                />
              );
            })}
          </g>
        )}
      </g>

    </svg>
  );
}
