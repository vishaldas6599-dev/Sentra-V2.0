import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Radio, Shield, HelpCircle, HardHat, Train, Globe, Compass, Building, CheckCircle2 } from 'lucide-react';

interface DeploymentRef {
  name: string;
  location: string;
  icon: any;
  metric: string;
  status: string;
  activity: string;
  color: string;
}

const DEPLOYMENTS: DeploymentRef[] = [
  {
    name: "Amaravathi",
    location: "Andhra Pradesh Capital District",
    icon: Building,
    metric: "450+ Deployment Nodes",
    status: "STATUS: SECURE_INTEGRITY",
    activity: "Continuous digital twin settlement tracking on pile foundations and government structures.",
    color: "#00f0ff" // blue
  },
  {
    name: "Indian Railways",
    location: "Golden Quadrilateral Track Spans",
    icon: Train,
    metric: "120+ High-Vibration Pods",
    status: "STATUS: CALIBRATED_SAFE",
    activity: "Real-time frequency-based dynamic vibration deflection analysis on overhead trunk line girders.",
    color: "#00ffc2" // teal
  },
  {
    name: "HappyNest",
    location: "Highrise Residential Complexes",
    icon: Compass,
    metric: "90+ Micro-Tilt Capsules",
    status: "STATUS: STRESS_SHIELD_ACTIVE",
    activity: "Micro-inclinometer deflection monitoring measuring static shear stress cycles on core structural shear walls.",
    color: "#fbbf24" // yellow
  }
];

export function DeploymentNetworkMap() {
  const [activeRef, setActiveRef] = useState<DeploymentRef | null>(DEPLOYMENTS[0]);

  return (
    <div className="w-full glass-panel border border-white/5 rounded-[3rem] p-8 md:p-12 overflow-hidden bg-gradient-to-br from-[#07090e]/95 to-[#040609]/95 relative shadow-[0_0_100px_rgba(0,0,0,0.85)]">
      <div className="scanline opacity-[0.02] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Network diagram Canvas Area */}
        <div className="lg:col-span-7 flex flex-col justify-between min-h-[450px] relative">
          <div className="absolute top-0 left-0 text-[10px] font-mono uppercase tracking-[0.55em] text-white/30">Sentra_Global_Mesh_Network</div>

          {/* Connected Topology Diagram */}
          <div className="relative flex-1 flex items-center justify-center my-10 min-h-[350px]">
            {/* Background structural circular meshes */}
            <div className="absolute w-[360px] h-[360px] border border-white/[0.03] rounded-full flex items-center justify-center animate-spin-slow">
              <div className="w-[240px] h-[240px] border border-white/[0.03] border-dashed rounded-full" />
              <div className="w-[140px] h-[140px] border border-white/[0.02] rounded-full" />
            </div>

            {/* Central Cloud Core Representation */}
            <div className="absolute z-20 flex flex-col items-center">
              <div className="relative group">
                <div className="absolute inset-px -inset-x-2 bg-brand-blue/20 rounded-full blur-2xl scale-125 animate-pulse" />
                <div className="w-20 h-20 bg-[#080d19] border-2 border-brand-blue/35 rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(0,240,255,0.25)]">
                  <Cloud className="w-8 h-8 text-brand-blue animate-bounce" />
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold tracking-[0.45em] uppercase text-white mt-4 bg-[#0a0f1d] border border-white/15 px-3 py-1 rounded-md">
                SENTRA_CLOUD_CORE
              </span>
            </div>

            {/* Reference Node 1: Amaravathi (Left-Top) */}
            <div className="absolute top-8 left-8 md:left-14 z-20">
              <button 
                onClick={() => setActiveRef(DEPLOYMENTS[0])}
                onMouseEnter={() => setActiveRef(DEPLOYMENTS[0])}
                className="flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                <div className={`w-14 h-14 bg-[#06080d] border rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  activeRef?.name === 'Amaravathi' ? 'border-[#00f0ff] shadow-[0_0_25px_#00f0ff]' : 'border-white/5 hover:border-white/20'
                }`}>
                  <Building className={`w-6 h-6 transition-colors ${activeRef?.name === 'Amaravathi' ? 'text-[#00f0ff]' : 'text-white/30 group-hover:text-white/60'}`} />
                </div>
                <span className="text-xs font-mono tracking-widest uppercase text-white/50 mt-2.5 font-bold group-hover:text-[#00f0ff] transition-colors">Amaravathi</span>
              </button>
            </div>

            {/* Reference Node 2: Indian Railways (Right-Bottom) */}
            <div className="absolute bottom-8 right-8 md:right-14 z-20">
              <button 
                onClick={() => setActiveRef(DEPLOYMENTS[1])}
                onMouseEnter={() => setActiveRef(DEPLOYMENTS[1])}
                className="flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                <div className={`w-14 h-14 bg-[#06080d] border rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  activeRef?.name === 'Indian Railways' ? 'border-[#00ffc2] shadow-[0_0_25px_#00ffc2]' : 'border-white/15 hover:border-white/20'
                }`}>
                  <Train className={`w-6 h-6 transition-colors ${activeRef?.name === 'Indian Railways' ? 'text-[#00ffc2]' : 'text-white/30 group-hover:text-white/60'}`} />
                </div>
                <span className="text-xs font-mono tracking-widest uppercase text-white/50 mt-2.5 font-bold group-hover:text-[#00ffc2] transition-colors">Indian Railways</span>
              </button>
            </div>

            {/* Reference Node 3: HappyNest (Left-Bottom) */}
            <div className="absolute bottom-8 left-8 md:left-14 z-20">
              <button 
                onClick={() => setActiveRef(DEPLOYMENTS[2])}
                onMouseEnter={() => setActiveRef(DEPLOYMENTS[2])}
                className="flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                <div className={`w-14 h-14 bg-[#06080d] border rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  activeRef?.name === 'HappyNest' ? 'border-[#fbbf24] shadow-[0_0_25px_#fbbf24]' : 'border-white/15 hover:border-white/20'
                }`}>
                  <Compass className={`w-6 h-6 transition-colors ${activeRef?.name === 'HappyNest' ? 'text-[#fbbf24]' : 'text-white/30 group-hover:text-white/60'}`} />
                </div>
                <span className="text-xs font-mono tracking-widest uppercase text-white/50 mt-2.5 font-bold group-hover:text-[#fbbf24] transition-colors">HappyNest</span>
              </button>
            </div>

            {/* SVG Data lines paths showing animated flowing secure packet particles */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
              {/* Path 1: Amaravathi -> Central Core */}
              <g>
                <path d="M 120 100 Q 155 130 180 180" fill="none" stroke="rgba(0, 240, 255, 0.1)" strokeWidth="1.5" />
                <motion.circle 
                  r="3" 
                  fill="#00f0ff" 
                  filter="drop-shadow(0 0 5px #00f0ff)"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                  style={{
                    offsetPath: "path('M 120 100 Q 155 130 180 180')",
                    offsetRotate: "auto"
                  }}
                />
              </g>

              {/* Path 2: Indian Railways -> Central Core */}
              <g>
                <path d="M 320 250 Q 275 220 220 200" fill="none" stroke="rgba(0, 255, 194, 0.1)" strokeWidth="1.5" />
                <motion.circle 
                  r="3" 
                  fill="#00ffc2" 
                  filter="drop-shadow(0 0 5px #00ffc2)"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
                  style={{
                    offsetPath: "path('M 320 250 Q 275 220 220 200')",
                    offsetRotate: "auto"
                  }}
                />
              </g>

              {/* Path 3: HappyNest -> Central Core */}
              <g>
                <path d="M 120 250 Q 160 220 180 200" fill="none" stroke="rgba(251, 191, 36, 0.1)" strokeWidth="1.5" />
                <motion.circle 
                  r="3" 
                  fill="#fbbf24" 
                  filter="drop-shadow(0 0 5px #fbbf24)"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
                  style={{
                    offsetPath: "path('M 120 250 Q 160 220 180 200')",
                    offsetRotate: "auto"
                  }}
                />
              </g>
            </svg>
          </div>

          <div className="flex justify-between items-center text-xs font-mono text-white/30 uppercase tracking-widest pt-4 font-semibold">
            <span>NETWORK SCHEMATIC // CASE STUDY PORTFOLIO</span>
            <span>UPLINK CARRIER SECURITY: OPTIMAL</span>
          </div>
        </div>

        {/* Selected Hub success indicators report (No active diagnostic live telemetry output) */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5 lg:pl-12 pt-8 lg:pt-0">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-brand-blue animate-pulse shrink-0" />
              <div>
                <span className="text-xs font-mono text-brand-blue uppercase tracking-widest block font-black">Strategic References</span>
                <span className="text-xs text-white/35 font-sans tracking-wide">Secure physical-mesh deployment profiles across critical projects.</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeRef ? (
                <motion.div
                  key={activeRef.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="space-y-6"
                >
                  <div>
                    <h4 className="text-3xl font-display font-black text-white uppercase tracking-tight">{activeRef.name}</h4>
                    <p className="text-xs text-white/40 font-mono mt-1">{activeRef.location}</p>
                  </div>

                  <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 text-xs font-mono text-brand-teal/40 font-bold">Verified Audit</div>
                    <div className="flex flex-col gap-1 mb-3">
                      <span className="text-xs font-mono text-white/25 uppercase tracking-widest font-bold">Established Scale</span>
                      <span className="text-lg font-mono text-brand-teal font-black">{activeRef.metric}</span>
                    </div>
                    <div className="text-xs font-mono text-brand-teal uppercase bg-brand-teal/5 border border-brand-teal/20 px-3 py-1 rounded inline-block font-bold">
                      {activeRef.status}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-white/25 uppercase tracking-widest block font-bold">Structural Solution Overview</span>
                    <p className="text-sm text-white/60 leading-relaxed font-sans font-light italic">
                      "{activeRef.activity}"
                    </p>
                  </div>

                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  {/* Certified reference details */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div>
                      <span className="text-white/20 block text-xs uppercase tracking-wider font-bold">Calibration Factor</span>
                      <span className="text-white font-semibold">100% Guaranteed</span>
                    </div>
                    <div>
                      <span className="text-white/20 block text-xs uppercase tracking-wider font-bold">Audit Protocol</span>
                      <span className="text-white font-semibold">Continuous Secure Loop</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="py-16 text-center text-white/30 font-mono text-xs">
                  Select an operational hub on the schematic diagram to inspect reference project deployment scales.
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2.5 px-4 py-3 bg-[#0a0f1d] border border-brand-teal/10 rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
              <span className="text-xs font-mono text-white/40 uppercase tracking-widest font-semibold">Reference authenticated under secure enterprise SLAs</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
