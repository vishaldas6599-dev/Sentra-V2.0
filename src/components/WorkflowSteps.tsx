import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Radio, 
  Database, 
  Activity, 
  Shield, 
  Network, 
  Zap, 
  CheckCircle,
  Eye,
  Server,
  TrendingUp,
  Sliders,
  Sparkles
} from 'lucide-react';

import { useTranslation } from '../LanguageContext';

interface StepData {
  step: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  sensorType: string;
  signalStrength: string;
  systemCode: string;
  icon: React.ComponentType<any>;
}

const WORKFLOW_STEPS: StepData[] = [
  {
    step: "01",
    title: "Initial Analysis & Feasibility Check",
    description: "We inspect and review the physical structure, analyzing layout, stress loads, weathering, and movement limits to calibrate our monitoring system properly.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200", 
    badge: "STAGE 01 — ANALYSIS & FEASIBILITY",
    sensorType: "3D LiDAR Scanner Active",
    signalStrength: "96%",
    systemCode: "SYS_CALIB_LIDAR_v2.4",
    icon: Eye
  },
  {
    step: "02",
    title: "Durable Sensor Installation",
    description: "We place high-precision vibration sensors, inclinometers, and load gauges directly on key supportive spans, joints, and pillars.",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a1930?auto=format&fit=crop&q=80&w=1200", 
    badge: "STAGE 02 — SENSOR INTEGRATION",
    sensorType: "Piezoelectric Accelerometers",
    signalStrength: "98%",
    systemCode: "HW_NODE_CONNECT_STABLE",
    icon: Sliders
  },
  {
    step: "03",
    title: "Secure Real-Time Wire Transmissions",
    description: "Our sensors transmit accurate safety measurements continuously back to the gateway using encrypted wireless networks.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200", 
    badge: "STAGE 03 — CRYPTO TELEMETRY",
    sensorType: "Sub-GHz Secure Gateways",
    signalStrength: "99.4%",
    systemCode: "AES_256_RF_TUNNEL_OK",
    icon: Database
  },
  {
    step: "04",
    title: "Simplified Safety Insights Dashboard",
    description: "Our central dashboard converts raw data into simple warning charts to predict maintenance issues and avoid damage.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200", 
    badge: "STAGE 04 — ANALYTIC PLATFORM",
    sensorType: "ML Predictive Twin Engine",
    signalStrength: "100%",
    systemCode: "TWIN_INSIGHT_LIVE",
    icon: Cpu
  }
];

export function WorkflowSteps() {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hudScanLineY, setHudScanLineY] = useState<number>(0);

  // High-tech HUD scanning effect simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setHudScanLineY((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Set-up automatic interval rotation of stages to create screen activity
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 7000); // Transitions every 7 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-28 px-6 bg-transparent border-t border-b border-white/5 overflow-hidden">
      {/* Background Cinematic Lighting Nodes */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-600/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Entrance staggered animations using elegant Framer Motion reveals */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-left space-y-4 mb-20 pointer-events-none"
        >
          <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f48120] animate-pulse" />
            <span className="text-amber-500 font-mono text-[9px] uppercase tracking-[0.25em] font-bold">Structural Security Architecture</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold text-white tracking-tight leading-none uppercase">
            How We Secure <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-500">Critical Structures</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl font-sans font-light leading-relaxed normal-case tracking-normal">
            Discover how we safely monitor, transmit, and display structural safety metrics to protect active transportation grids and prolong asset lifetimes.
          </p>
        </motion.div>

        {/* The Two-Column Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          
          {/* LEFT COLUMN: Clean Interactive Glass steps with tailored motion values */}
          <div className="lg:col-span-6 space-y-5">
            {WORKFLOW_STEPS.map((stepData, index) => {
              const StepIcon = stepData.icon;
              const isActive = activeStep === index;
              return (
                <button
                  key={stepData.step}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-6 sm:p-7 rounded-2xl transition-all duration-500 relative flex items-start gap-6 border-0 shadow-none outline-none focus:outline-none cursor-pointer group ${
                    isActive
                      ? 'bg-slate-900/40 border-l-4 border-amber-500 scale-[1.02] shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
                      : 'bg-transparent border-l-4 border-slate-800/80 opacity-55 hover:opacity-100'
                  }`}
                >
                  {/* Decorative ambient background matching dynamic cards */}
                  {isActive && (
                    <motion.div 
                      layoutId="active-step-glow" 
                      className="absolute inset-0 bg-gradient-to-r from-amber-500/[0.03] to-transparent pointer-events-none rounded-r-2xl" 
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  {/* Circle number with neon alignment */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono text-sm font-black shrink-0 relative transition-transform duration-300 group-hover:scale-105 ${
                    isActive 
                      ? 'bg-gradient-to-br from-amber-600 to-amber-500 text-black font-extrabold border-0 shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
                      : 'bg-slate-900/50 text-slate-400 border border-slate-800'
                  }`}>
                    <span className="relative z-10">{stepData.step}</span>
                  </div>

                  {/* Title & Description of structural monitoring workflow */}
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className={`text-xl font-bold tracking-tight uppercase leading-none ${isActive ? 'text-white' : 'text-slate-200'}`}>
                        {t(stepData.title)}
                      </h3>
                      {isActive && (
                        <motion.span 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="shrink-0 text-amber-500"
                        >
                          <CheckCircle className="w-4 h-4 fill-amber-500/20" />
                        </motion.span>
                      )}
                    </div>
                    <p className={`text-base leading-relaxed font-sans font-light normal-case tracking-normal transition-colors duration-300 ${
                      isActive ? 'text-slate-305' : 'text-slate-400'
                    }`}>
                      {t(stepData.description)}
                    </p>

                    {/* Highly polished active step parameters overlay */}
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap gap-2.5 pt-3 font-mono text-[9.5px] uppercase tracking-wider text-slate-400"
                      >
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                          <StepIcon className="w-3.5 h-3.5 text-amber-500/80" />
                          <span>{stepData.sensorType}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Signal: {stepData.signalStrength}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: The Cinematic Visualizer (CRITICAL FIX) */}
          <div className="lg:col-span-6">
            <div className="w-full h-[600px] rounded-3xl overflow-hidden relative border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.85)] bg-slate-950">
              
              {/* Cinematic Background Crossfades with Unsplash references */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src={WORKFLOW_STEPS[activeStep].image}
                    alt={t(WORKFLOW_STEPS[activeStep].title)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.70] contrast-[1.05]"
                    initial={{ scale: 1.0 }}
                    animate={{ scale: 1.05 }}
                    transition={{ duration: 11, ease: "easeOut" }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Sci-Fi Scanner Grid HUD overlay */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay bg-cyber-grid-fine"
                style={{ backgroundSize: '24px 24px' }}
              />

              {/* Infinite Moving Scanning Laser Line */}
              <div 
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent shadow-[0_0_12px_rgba(245,158,11,0.8)] pointer-events-none opacity-35 z-10"
                style={{ top: `${hudScanLineY}%` }}
              />

              {/* Heavy dark gradient overlay at the bottom so text remains crisp */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />

              {/* HUD OVERLAY 1: Top high-tech technical diagnostics corner */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-start font-mono text-[10px] text-slate-350 bg-black/40 backdrop-blur-md border border-white/5 rounded-xl p-4 z-20">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    <span className="font-bold tracking-[0.15em] text-white uppercase">{WORKFLOW_STEPS[activeStep].badge}</span>
                  </div>
                  <div className="text-slate-400 pl-4">{WORKFLOW_STEPS[activeStep].systemCode}</div>
                </div>
                
                <div className="text-right space-y-1">
                  <span className="text-amber-500/90 font-black tracking-widest block font-sans">SYS_REV_LEVEL // L4</span>
                  <span className="text-slate-400 block tracking-tight">STATION COORDINATES: 17.38° N / 78.48° E</span>
                </div>
              </div>

              {/* HUD OVERLAY 2: Vertical tracking line and glowing amber progress nodes overlayed */}
              <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-20 bg-black/30 backdrop-blur-[4px] py-6 px-3 rounded-full border border-white/5 shadow-2xl">
                {/* Vertical Tracking Link Line */}
                <div className="absolute w-[2px] bg-slate-800/80 top-8 bottom-8 left-1/2 -translate-x-1/2">
                  <motion.div 
                    className="w-full bg-amber-500 origin-top shadow-[0_0_8px_#f59e0b]"
                    style={{ height: `${(activeStep / (WORKFLOW_STEPS.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                {/* Progress Nodes mapping the active sequence */}
                {WORKFLOW_STEPS.map((st, sIdx) => {
                  const isNodeActive = sIdx === activeStep;
                  const isNodeCompleted = sIdx < activeStep;
                  return (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setActiveStep(sIdx)}
                      className="relative w-8 h-8 rounded-full flex items-center justify-center cursor-pointer group focus:outline-none focus:ring-0"
                    >
                      {/* Interactive ring expansion */}
                      {isNodeActive && (
                        <motion.span 
                          layoutId="hud-active-nodering"
                          className="absolute inset-0 rounded-full bg-amber-500/25 border border-amber-500/50 scale-125"
                          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        />
                      )}
                      
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 border ${
                        isNodeActive
                          ? 'bg-amber-500 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.85)] scale-110'
                          : isNodeCompleted
                            ? 'bg-slate-900 border-amber-500/50 scale-95'
                            : 'bg-slate-950 border-slate-700/80 hover:border-slate-500 scale-90'
                      }`}>
                        {isNodeCompleted && (
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        )}
                      </div>

                      {/* Tooltip on hover */}
                      <div className="absolute left-10 py-1.5 px-3 rounded-lg bg-black/90 border border-white/10 text-[9px] text-white font-mono uppercase tracking-widest opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
                        {t(st.title).split(' & ')[0]}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* HUD OVERLAY 3: Bottom Status metrics box with crisp visibility */}
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-4">
                {/* Diagnostic stats strip */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-black/50 backdrop-blur-md border border-white/5 rounded-xl p-3 flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-amber-500/15 rounded-lg flex items-center justify-center border border-amber-400/20 text-amber-500">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div className="font-mono">
                      <span className="text-[8px] text-slate-400 block tracking-wider font-extrabold uppercase leading-none">LATENCY RESPONSE</span>
                      <span className="text-[10.5px] font-bold text-white uppercase leading-none">12.4 ms [OK]</span>
                    </div>
                  </div>

                  <div className="bg-black/50 backdrop-blur-md border border-white/5 rounded-xl p-3 flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-amber-500/15 rounded-lg flex items-center justify-center border border-amber-400/20 text-amber-500">
                      <Activity className="w-4 h-4 text-glow-amber" />
                    </div>
                    <div className="font-mono">
                      <span className="text-[8px] text-slate-400 block tracking-wider font-extrabold uppercase leading-none">SIGNAL CLOUD</span>
                      <span className="text-[10.5px] font-bold text-white uppercase leading-none">CELLULAR / 4G B8</span>
                    </div>
                  </div>

                  <div className="hidden md:flex bg-black/50 backdrop-blur-md border border-white/5 rounded-xl p-3 items-center gap-2.5">
                    <div className="w-7 h-7 bg-amber-500/15 rounded-lg flex items-center justify-center border border-amber-400/20 text-amber-500">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div className="font-mono">
                      <span className="text-[8px] text-slate-400 block tracking-wider font-extrabold uppercase leading-none">ENCRYPTION ENGINE</span>
                      <span className="text-[10.5px] font-bold text-white uppercase leading-none">SSL SHA256 OK</span>
                    </div>
                  </div>
                </div>

                {/* Main telemetry footer status description */}
                <div className="border-t border-white/10 pt-4 flex justify-between items-center text-xs font-mono text-slate-350">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-pulse-amber animate-pulse bg-amber-500" />
                    <span className="font-bold uppercase tracking-wider text-white">LIFECYCLE STATUS: LIVE MONITORING</span>
                  </div>
                  <span className="text-[10px] text-amber-500 font-extrabold tracking-widest uppercase">SECURED CORE TUNNEL CONNECTED</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
