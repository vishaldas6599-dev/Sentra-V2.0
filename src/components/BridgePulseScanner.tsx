import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Layers, Activity, Maximize2, RefreshCw, ZoomIn, Eye, BarChart, HardHat } from 'lucide-react';

interface BridgePulseScannerProps {
  activeCapability: 'crack' | 'rust' | 'timeseries' | 'degradation' | null;
}

export function BridgePulseScanner({ activeCapability }: BridgePulseScannerProps) {
  const [scanCoordinates, setScanCoordinates] = useState({ x: 190, y: 110 });
  const [isCalibrating, setIsCalibrating] = useState(false);

  // Trigger calibration animation
  useEffect(() => {
    if (activeCapability) {
      setIsCalibrating(true);
      const timer = setTimeout(() => setIsCalibrating(false), 800);
      return () => clearTimeout(timer);
    }
  }, [activeCapability]);

  // Adjust scanning center coordinate based on selected metric
  useEffect(() => {
    switch (activeCapability) {
      case 'crack':
        setScanCoordinates({ x: 140, y: 75 });
        break;
      case 'rust':
        setScanCoordinates({ x: 260, y: 120 });
        break;
      case 'timeseries':
        setScanCoordinates({ x: 190, y: 105 });
        break;
      case 'degradation':
        setScanCoordinates({ x: 210, y: 65 });
        break;
      default:
        setScanCoordinates({ x: 190, y: 110 });
    }
  }, [activeCapability]);

  return (
    <div className="relative w-full aspect-[4/3] rounded-[2.5rem] glass-panel border border-brand-blue/20 bg-[#04060b]/95 p-6 overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.85)] flex flex-col justify-between">
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      <div className="scanline opacity-[0.03] pointer-events-none" />

      {/* Top HUD HUD overlay */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 z-10">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-brand-blue animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-[#00f0ff] uppercase font-bold">DRONE_UAV_PHOTOGRAMMETRY_FEED</span>
        </div>
        <div className="flex items-center gap-1.5 bg-brand-blue/5 border border-brand-blue/20 px-2.5 py-0.5 rounded font-mono text-xs text-brand-blue font-bold">
          <span>ALT: 42M</span>
          <span className="opacity-30">|</span>
          <span>SATS: 12</span>
        </div>
      </div>

      {/* Interactive Drone Overlay graphic */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden rounded-2xl bg-black/40 border border-white/5">
        
        {/* Dynamic Static Drawing representation of Bridge Arch */}
        <svg className="w-full h-full max-h-52 px-4 overflow-visible" viewBox="0 0 380 180">
          <defs>
            <radialGradient id="photograd" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Grid target coordinates references lines */}
          <line x1="0" y1="90" x2="380" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <line x1="190" y1="0" x2="190" y2="180" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

          {/* Abstract Bridge structure line */}
          <path 
            d="M 10 130 C 130 50, 250 50, 370 130" 
            fill="none" 
            stroke="rgba(255, 255, 255, 0.2)" 
            strokeWidth="3" 
          />
          <path 
            d="M 10 145 L 370 145" 
            fill="none" 
            stroke="rgba(255, 255, 255, 0.1)" 
            strokeWidth="1.5" 
            strokeDasharray="4 4"
          />

          {/* Core vertical substructure pillars */}
          <line x1="60" y1="110" x2="60" y2="145" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="130" y1="85" x2="130" y2="145" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="250" y1="85" x2="250" y2="145" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="320" y1="110" x2="320" y2="145" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          {/* Interactive features overlays based on hovering capabilities */}

          {/* Crack Overlay layer */}
          <g opacity={activeCapability === 'crack' ? 1 : 0.15} className="transition-opacity duration-300">
            {/* Draw a jagged micro fracture point */}
            <path 
              d="M 130 85 L 135 95 L 132 100 L 138 112" 
              fill="none" 
              stroke="#00f0ff" 
              strokeWidth="2" 
              strokeLinecap="round"
              filter="drop-shadow(0 0 4px #00f0ff)"
            />
            {/* Focal indicator circles */}
            <circle cx="135" cy="98" r="14" stroke="#00f0ff" strokeWidth="1" strokeDasharray="3 3" className="animate-spin-slow" />
            <circle cx="135" cy="98" r="2" fill="#00f0ff" />
          </g>

          {/* Rust deterioration matrix overlay */}
          <g opacity={activeCapability === 'rust' ? 1 : 0.15} className="transition-opacity duration-300">
            {/* Absolute Rust corrosion hotzones */}
            <ellipse cx="260" cy="118" rx="16" ry="10" fill="rgba(251,191,36,0.12)" stroke="#ffb800" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="260" cy="118" r="3" fill="#ffb800" />
            <circle cx="270" cy="115" r="2" fill="#ffb800" />
            <path d="M 245,110 L 255,100" stroke="#ffb800" strokeWidth="0.5" />
          </g>

          {/* Photogrammetry Mesh Points Cloud layer (always visible but high density when selected) */}
          <g opacity={activeCapability === null ? 0.3 : activeCapability === 'timeseries' ? 1 : 0.6} className="transition-opacity duration-500">
            {/* Multiple small nodes mapping structural envelope */}
            {[
              { x: 50, y: 115 }, { x: 90, y: 95 }, { x: 130, y: 85 }, { x: 170, y: 78 },
              { x: 210, y: 78 }, { x: 250, y: 85 }, { x: 290, y: 95 }, { x: 330, y: 115 }
            ].map((pt, index) => (
              <g key={index}>
                <circle cx={pt.x} cy={pt.y} r="2" fill="#00ffc2" />
                {index < 7 && (
                  <line 
                    x1={pt.x} 
                    y1={pt.y} 
                    x2={pt.x + 40} 
                    y2={index < 3 ? pt.y - 10 : index === 3 ? pt.y : pt.y + 10} 
                    stroke="rgba(0, 255, 194, 0.25)" 
                    strokeWidth="0.75" 
                  />
                )}
              </g>
            ))}
          </g>

          {/* Structural degradation vectors */}
          <g opacity={activeCapability === 'degradation' ? 1 : 0.15} className="transition-opacity duration-300">
            <path d="M 190 73 L 190 145" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="190" cy="73" r="5" fill="#ef4444" />
            <line x1="170" y1="73" x2="210" y2="73" stroke="#ef4444" strokeWidth="1" />
            {/* Shift marker indicator */}
            <motion.polygon 
              points="190,48 185,58 195,58" 
              fill="#ef4444"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            />
          </g>

          {/* Scanning Dynamic HUD Reticle targeting the active coordinator center */}
          <g>
            <motion.circle 
              cx={scanCoordinates.x} 
              cy={scanCoordinates.y} 
              r="24" 
              stroke="#00f0ff" 
              strokeWidth="1" 
              fill="url(#photograd)"
              animate={{ r: [20, 28, 20] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            />
            {/* Focal Cross */}
            <line x1={scanCoordinates.x - 10} y1={scanCoordinates.y} x2={scanCoordinates.x + 10} y2={scanCoordinates.y} stroke="#00f0ff" strokeWidth="1" />
            <line x1={scanCoordinates.x} y1={scanCoordinates.y - 10} x2={scanCoordinates.x} y2={scanCoordinates.y + 10} stroke="#00f0ff" strokeWidth="1" />
            {/* Coordinate display line */}
            <line x1={scanCoordinates.x} y1={scanCoordinates.y} x2={scanCoordinates.x + 40} y2={scanCoordinates.y - 30} stroke="#00f0ff" strokeWidth="0.5" opacity="0.6" />
            <circle cx={scanCoordinates.x + 40} cy={scanCoordinates.y - 30} r="1.5" fill="#00f0ff" />
          </g>
        </svg>

        {/* Dynamic Scan Alert HUD Overlay */}
        <AnimatePresence>
          {isCalibrating && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-8 py-2 bg-brand-blue/10 border border-brand-blue/30 backdrop-blur-md rounded-lg flex items-center justify-center gap-2.5 shadow-[0_4px_25px_rgba(0,240,255,0.25)] z-20"
            >
              <RefreshCw className="w-3.5 h-3.5 text-brand-blue animate-spin" />
              <span className="text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">FOCAL_CALIBRATION_SYNCHRONIZED</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live system state text - absolutely safe, non-telemetry */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 px-2 py-1 rounded border border-white/5 text-xs font-mono text-white/60 font-semibold">
          <Eye className="w-3 h-3 text-brand-blue" />
          <span>MESH DETECT: ACTIVE</span>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 px-2 py-1 rounded border border-white/5 text-xs font-mono text-white/60 font-semibold">
          <Maximize2 className="w-3 h-3 text-brand-teal" />
          <span>FIELD_OF_VIEW: 98.4°</span>
        </div>
      </div>

      {/* Bottom specs display details */}
      <div className="border-t border-white/5 pt-4 flex justify-between items-center text-xs font-mono text-white/45 font-semibold">
        <span className="flex items-center gap-1">
          <BarChart className="w-3.5 h-3.5 text-brand-teal" />
          <span>Scan Reference: AP-B04_SECURE</span>
        </span>
        <span className="flex items-center gap-1">
          <ZoomIn className="w-3.5 h-3.5 text-brand-blue" />
          <span>Photogrammetry Model: Enabled</span>
        </span>
      </div>
    </div>
  );
}
