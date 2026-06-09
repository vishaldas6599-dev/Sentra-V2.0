import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Activity, 
  Compass, 
  Globe, 
  Cpu, 
  Waves, 
  Terminal,
  Database,
  Cpu as MicroNodeIcon,
  Activity as OscilloscopeIcon,
  Layers
} from 'lucide-react';
import { PageRoute } from '../types';

interface SolutionsViewProps {
  subRoute: 'shm' | 'ndt' | 'bridge-inspection' | 'asset-monitoring' | 'geotechnical' | 'fatigue-assessment' | 'digital-engineering';
  onNavigate: (page: PageRoute) => void;
}

/**
 * VEO_VIDEO_LOOPS
 * High-fidelity, cinematic generative-AI short-form video loops 
 * simulating dense data points, neural-mesh monitoring, holographic digital twins, 
 * deep ground analytics, and ultrasonic waveforms.
 */
const VEO_VIDEO_LOOPS: Record<string, string> = {
  shm: 'https://cdn.pixabay.com/video/2023/10/01/183060-870342616_tiny.mp4',       // Cyber structural stress telemetry grid
  'bridge-inspection': 'https://cdn.pixabay.com/video/2021/04/12/70914-537446540_tiny.mp4', // Deep foundation marine scour scan & drone telemetry
  geotechnical: 'https://cdn.pixabay.com/video/2022/11/04/137681-768114407_tiny.mp4',      // Seismic sub-surface signal backhaul
  'digital-engineering': 'https://cdn.pixabay.com/video/2020/01/21/31333-385552341_tiny.mp4', // WebGL mesh BIM LOD 400 twin construction
  ndt: 'https://cdn.pixabay.com/video/2021/08/16/88719-605809800_tiny.mp4'         // Ultrasonic array wave reflection analysis
};

const SERVICES = [
  {
    id: 'shm',
    num: '01',
    name: 'Structural Health Monitoring',
    legacyDesc: 'Ensure your infrastructure stands the test of time. Real-time monitoring solutions for critical assets.',
    detailedDesc: 'Utilizing non-intrusive MEMS sensors, fiber-optic strain arrays, and high-precision tiltmeters to capture sub-millimeter deflections, thermal shifts, and seismic resonance under dynamic loads.',
    icon: Activity,
    color: 'from-amber-500 to-amber-400',
    accentColor: '#f59e0b',
    videoUrl: VEO_VIDEO_LOOPS.shm,
    metrics: [
      { label: 'SENSORS ACTIVE', value: '412 Nodes' },
      { label: 'FREQ SPECTRUM', value: '0.1 - 50 Hz' },
      { label: 'LATENCY VECTOR', value: '2.4ms SSL' }
    ],
    telemetryData: {
      voltage: '3.6 V',
      firmware: 'V4.2a (Secure)',
      systemMode: 'Continuous Stream'
    }
  },
  {
    id: 'bridge-inspection',
    num: '02',
    name: 'Bridge Inspection',
    legacyDesc: 'Comprehensive condition assessment and BridgePulse AI analytics.',
    detailedDesc: 'Synergizing high-resolution aerial mapping, multispectral thermal arrays, and underwater sonar vehicles to track structural fatigue, concrete cracking, and seabed foundation scour.',
    icon: Compass,
    color: 'from-blue-500 to-cyan-400',
    accentColor: '#06b6d4',
    videoUrl: VEO_VIDEO_LOOPS['bridge-inspection'],
    metrics: [
      { label: 'DRONE SWARMS', value: '7 Aerial' },
      { label: 'SONAR RANGE', value: 'Upto 45m' },
      { label: 'COMPUTATIONAL', value: 'BridgePulse v3' }
    ],
    telemetryData: {
      voltage: '14.8 V',
      firmware: 'BP-ML-v8.9',
      systemMode: 'Drone Recon'
    }
  },
  {
    id: 'geotechnical',
    num: '03',
    name: 'Geotechnical Monitoring',
    legacyDesc: 'Soil and foundation analysis for proactive maintenance and higher uptime.',
    detailedDesc: 'Proactive detection of deep soil shift patterns, foundational settlement, and pore-water pressure changes. Embedded digital inclinometers prevent slope slide failures at high-use railway junctions.',
    icon: Globe,
    color: 'from-emerald-500 to-teal-400',
    accentColor: '#10b981',
    videoUrl: VEO_VIDEO_LOOPS.geotechnical,
    metrics: [
      { label: 'SOIL PROBES', value: '184 Active' },
      { label: 'DEPTH REACH', value: 'Upto 60m' },
      { label: 'SIGNAL BACKHAUL', value: '868 MHz LoRa' }
    ],
    telemetryData: {
      voltage: '3.6 V',
      firmware: 'GT-SL-v3.1',
      systemMode: 'Pore Alert'
    }
  },
  {
    id: 'digital-engineering',
    num: '04',
    name: 'Digital Engineering & BIM',
    legacyDesc: '3+ years of experience in Digital Twin architecture and sensor monitoring.',
    detailedDesc: 'Building detailed Revit and BIM assets with real-time IoT feeds. Over 3 years of pioneering research connecting reality point-cloud telemetry with intuitive, immersive web dashboards.',
    icon: Cpu,
    color: 'from-purple-500 to-pink-500',
    accentColor: '#d946ef',
    videoUrl: VEO_VIDEO_LOOPS['digital-engineering'],
    metrics: [
      { label: 'MODEL POLYGONS', value: '4.8M Verts' },
      { label: 'BIM COMPLIANCE', value: 'LOD 400' },
      { label: 'REFRESH INT', value: '1.2 Sec Base' }
    ],
    telemetryData: {
      voltage: 'CPO-Twin',
      firmware: 'WebGL-Mesh-v1.4',
      systemMode: 'WebGL Render'
    }
  },
  {
    id: 'ndt',
    num: '05',
    name: 'Advanced NDT',
    legacyDesc: 'Non-invasive testing methods and fatigue assessment.',
    detailedDesc: 'Utilizing Phased Array Ultrasonic Testing (PAUT) and high-frequency Ground Penetrating Radar (GPR) to map internal concrete voids, metal fissures, and fatigue loads safely without causing damage.',
    icon: Waves,
    color: 'from-cyan-500 to-indigo-500',
    accentColor: '#3b82f6',
    videoUrl: VEO_VIDEO_LOOPS.ndt,
    metrics: [
      { label: 'GPR RADAR FREQ', value: '1.6 GHz' },
      { label: 'ULTRASONIC', value: '500 kHz Array' },
      { label: 'PRECISION COEFF', value: '99.82%' }
    ],
    telemetryData: {
      voltage: '24.0 V DC',
      firmware: 'NDT-Xray-v2',
      systemMode: 'Void Scan'
    }
  }
];

const mapSubRouteToIndex = (route: string): number => {
  if (route === 'shm' || route === 'asset-monitoring') return 0;
  if (route === 'bridge-inspection') return 1;
  if (route === 'geotechnical') return 2;
  if (route === 'digital-engineering') return 3;
  if (route === 'ndt' || route === 'fatigue-assessment') return 4;
  return 0; // fallback
};

export function SolutionsView({ subRoute, onNavigate }: SolutionsViewProps) {
  const [activeSolutionIndex, setActiveSolutionIndex] = useState(0);

  // Sync state when incoming route parameter changes
  useEffect(() => {
    const index = mapSubRouteToIndex(subRoute);
    setActiveSolutionIndex(index);
  }, [subRoute]);

  const handleServiceClick = (index: number) => {
    setActiveSolutionIndex(index);
    onNavigate(`solutions/${SERVICES[index].id}` as PageRoute);
  };

  const activeSvc = SERVICES[activeSolutionIndex];
  const ActiveIconComp = activeSvc.icon;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
      {/* HUD Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4 mb-6 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping shrink-0" />
          <span>COCKPIL MODULE CENTRAL LAYER // STATS ENG REGISTERED</span>
        </div>
        <div className="mt-1 sm:mt-0 flex gap-4">
          <span>ACTIVE INDEX: 0{activeSolutionIndex + 1}</span>
          <span className="text-amber-500 font-bold">SECURE PIPELINE // SSL ONLINE</span>
        </div>
      </div>

      {/* Responsive layout viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Interactive Index (LEFT SIDE - Spans 5 columns) */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-2 pr-0 lg:pr-6">
          <div className="mb-4">
            <span className="text-[9px] font-mono text-amber-500 tracking-[0.3em] font-bold uppercase block mb-1">
              SELECT NODE GATEWAY
            </span>
            <h2 className="text-xl font-display font-black text-slate-400 uppercase tracking-tight">
              Engineering Solutions
            </h2>
          </div>

          <div className="flex flex-col">
            {SERVICES.map((service, index) => {
              const isActive = index === activeSolutionIndex;
              return (
                <button
                  key={service.id}
                  id={`solutions-index-${service.id}`}
                  onClick={() => handleServiceClick(index)}
                  className={`w-full py-5 border-b border-white/5 flex items-center justify-between group transition-all text-left focus:outline-none cursor-pointer ${
                    isActive ? 'border-amber-500 text-white' : 'text-slate-500 hover:text-slate-350'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-xs font-bold transition-colors ${
                      isActive ? 'text-amber-500' : 'text-slate-600 group-hover:text-slate-500'
                    }`}>
                      {service.num}
                    </span>
                    <span className="text-xl sm:text-2xl lg:text-[26px] font-display font-bold tracking-tight leading-none">
                      {service.name}
                    </span>
                  </div>
                  {isActive && (
                    <motion.span 
                      layoutId="active-indicator-dot"
                      className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_12px_#f59e0b]" 
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* The Glass Viewport (RIGHT SIDE - Spans 7 columns) */}
        <div className="lg:col-span-7 bg-slate-950/45 backdrop-blur-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.7)] rounded-3xl p-8 md:p-10 flex flex-col justify-center relative overflow-hidden min-h-[460px]">
          
          {/* Veo-powered short-form background video loop specific to each selected solution */}
          <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl pointer-events-none">
            <AnimatePresence>
              <motion.div
                key={activeSvc.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 0.26, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover mix-blend-screen opacity-75 scale-102"
                >
                  <source src={activeSvc.videoUrl} type="video/mp4" />
                </video>
                {/* Visual diagnostic grid overlay on top of the loops for realism */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/90 z-10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(2,6,23,0.95)_85%)] z-10" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subtle decoration pattern */}
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-transparent to-cyan-500/5 pointer-events-none z-0" />
          
          <div className="absolute top-6 right-8 opacity-60 flex items-center gap-1.5 font-mono text-[9px] text-[#00f0ff] z-10 select-none bg-black/45 border border-white/5 py-1 px-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>VEO_STREAM: ACTIVE</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolutionIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="h-full flex flex-col justify-between relative z-10"
            >
              <div>
                {/* Visual Icon Label block */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-amber-500 shadow-md">
                    <ActiveIconComp className="w-5 h-5" />
                  </div>
                  <div className="font-mono text-[9px] tracking-widest text-[#00f0ff] uppercase">
                    SYS_UNIT // TARGET NODE ID: 0{activeSvc.num}
                  </div>
                </div>

                {/* Solution Title */}
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 uppercase tracking-tight leading-none">
                  {activeSvc.name}
                </h3>

                {/* Legacy Data Description */}
                <p className="text-base sm:text-lg text-slate-200 font-mono leading-relaxed mb-4 border-l-2 border-amber-500 pl-4">
                  "{activeSvc.legacyDesc}"
                </p>

                {/* Custom Detailed Tech Specs */}
                <p className="text-xs text-slate-400 font-sans leading-relaxed mb-6 max-w-xl">
                  {activeSvc.detailedDesc}
                </p>
              </div>

              {/* Mission Control Stats / Metrics Block */}
              <div>
                <div className="grid grid-cols-3 gap-2.5 mb-6">
                  {activeSvc.metrics.map((metric) => (
                    <div key={metric.label} className="p-3 bg-slate-900/60 border border-white/5 rounded-xl text-left hover:border-white/10 transition-all">
                      <span className="text-[8.5px] font-mono tracking-wider text-slate-500 uppercase block">{metric.label}</span>
                      <span className="text-xs sm:text-sm font-mono text-white font-black mt-0.5 block">{metric.value}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Interactive Oscilloscope Signal preview */}
                <div className="bg-black/40 border border-white/5 p-3 rounded-xl font-mono text-[8px] text-zinc-500 mb-6 flex justify-between items-center select-none">
                  <div className="flex gap-4">
                    <span>VOLTAGE: {activeSvc.telemetryData.voltage}</span>
                    <span>FW_VER: {activeSvc.telemetryData.firmware}</span>
                  </div>
                  <div className="w-20 h-4 relative overflow-hidden flex items-center justify-center shrink-0">
                    <svg className="w-full h-full" viewBox="0 0 100 20">
                      <motion.path 
                        d="M0,10 Q25,0 50,10 T100,10" 
                        fill="none" 
                        stroke="#f59e0b" 
                        strokeWidth="1.5"
                        animate={{ d: [
                          "M0,10 Q25,0 50,20 T100,10",
                          "M0,10 Q25,20 50,0 T100,10",
                          "M0,10 Q25,0 50,20 T100,10"
                        ]}}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      />
                    </svg>
                  </div>
                </div>

                {/* CTA Submit Hooking directly to the CinematicContactStepper container overlay */}
                <button
                  type="button"
                  onClick={() => onNavigate('contact' as PageRoute)}
                  className="w-full sm:w-auto self-start px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 hover:from-amber-400 hover:to-amber-300 text-[10px] font-mono font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.25)] flex items-center justify-center gap-2 cursor-pointer group select-none hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Request Deployment Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
