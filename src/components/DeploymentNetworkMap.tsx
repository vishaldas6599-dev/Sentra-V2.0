import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  Sliders, 
  Database, 
  Zap, 
  Sparkles, 
  Eye, 
  Compass 
} from 'lucide-react';

export function DeploymentNetworkMap() {
  const [activeChartBars, setActiveChartBars] = useState<number[]>([12, 28, 16, 42, 25, 38, 14, 46, 22, 35]);

  // Simulate real-time continuous movement of vibration telemetry spikes
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChartBars((prev) => 
        prev.map((val) => {
          const delta = Math.floor(Math.random() * 15) - 7;
          return Math.max(8, Math.min(60, val + delta));
        })
      );
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-transparent overflow-hidden select-none rounded-[3rem] border border-white/5 flex flex-col justify-center py-20 px-6 sm:px-12 md:px-16" id="holographic-marketing-showcase-blueprint">
      
      {/* 1. Epic Bridge Photographic Backdrop Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-referrer scale-105 pointer-events-none transition-transform duration-[15s] ease-out-quad"
        style={{ 
          backgroundImage: `url("https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=2000")`,
          referrerPolicy: "no-referrer"
        } as any}
      />

      {/* 2. Premium Cinematic Teal/Orange Color Grading + Contrast Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/65 to-slate-950/95 mix-blend-multiply z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/[0.04] via-transparent to-cyan-500/[0.04] z-0 pointer-events-none" />
      
      {/* 3. Subtle Vignette Shadow Border Frame */}
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.95)] pointer-events-none z-0" />

      {/* 4. Fine Grid Guidelines Layer overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035] z-0 bg-cyber-grid-fine"
        style={{ backgroundSize: '24px 24px' }}
      />

      {/* 5. Staggered Central Cinematic Landing Core Area */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center space-y-8 py-16">
        
        {/* Pre-Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="inline-block"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-amber-500/30 rounded-full bg-amber-500/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f48120] animate-pulse" />
            <span className="text-amber-500 font-mono text-xs uppercase tracking-[0.2em] font-semibold">
              Infrastructure Health Intelligence
            </span>
          </div>
        </motion.div>

        {/* Main Display Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-white max-w-5xl mx-auto leading-tight tracking-tight drop-shadow-2xl uppercase"
        >
          Ensuring structural <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-400">
            integrity and safety.
          </span>
        </motion.h1>

        {/* Dynamic Subtitle description block */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-sans font-light leading-relaxed tracking-normal"
        >
          We specialize in Structural Health Monitoring of critical infrastructure using advanced IoT sensors, real-time wireless telemetry, and predictive digital twins to prevent damage and optimize maintenance.
        </motion.p>

        {/* Side-by-side CTA controls block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-3"
        >
          <button 
            type="button"
            className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 transition-all duration-300 font-semibold text-black tracking-wide shadow-[0_4px_25px_rgba(245,129,32,0.35)] flex items-center gap-2.5 cursor-pointer hover:scale-[1.02]"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="w-4.5 h-4.5 fill-black/10" />
          </button>

          <button 
            type="button"
            className="px-8 py-4 rounded-xl bg-slate-900/50 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 font-semibold text-white tracking-wide cursor-pointer hover:bg-slate-800/50 hover:scale-[1.02]"
          >
            Request Deployment
          </button>
        </motion.div>

      </div>

      {/* 6. Pinned High-Tech Telemetry HUD Glassmorphic Side Cards */}
      
      {/* LEFT SIDE CARD (vibration parameters node tracker) */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
        className="hidden xl:block absolute left-8 top-1/2 -translate-y-1/2 w-72 bg-slate-950/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] space-y-5"
      >
        <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 font-bold tracking-widest uppercase">
          <span>NODE // DEF04</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1 h-1 bg-emerald-400 rounded-full animate-ping" />
            Online
          </span>
        </div>

        <div className="space-y-1">
          <h4 className="text-xs font-mono text-slate-400 tracking-wider">SPECTRAL DEVICE</h4>
          <h3 className="text-lg font-bold text-white tracking-tight uppercase leading-none">Vibration Monitor</h3>
        </div>

        {/* Mocked Orange Telemetry Spikes Bar Chart */}
        <div className="h-16 flex items-end justify-between px-1.5 bg-black/45 border border-white/5 rounded-lg pt-3 overflow-hidden">
          {activeChartBars.map((height, idx) => (
            <motion.div
              key={idx}
              className="w-1.5 bg-amber-500 rounded-t-sm"
              style={{ height: `${height}%` }}
              animate={{ height: `${height}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
          ))}
        </div>

        <div className="flex gap-4 text-[10px] font-mono text-slate-400 pt-1">
          <div>
            <span className="text-white font-bold block">14.6 Hz</span>
            <span>Freq Limit</span>
          </div>
          <div>
            <span className="text-white font-bold block">0.08 mm</span>
            <span>Peak Dev</span>
          </div>
        </div>
      </motion.div>

      {/* RIGHT SIDE CARD (precision inclination transducer) */}
      <motion.div
        initial={{ opacity: 0, x: 70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
        className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 w-72 bg-slate-950/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] space-y-4"
      >
        <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 font-bold tracking-widest uppercase">
          <span>NODE // DEF05</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-amber-500 font-black">STREAMING</span>
          </div>
        </div>

        <div className="space-y-1">
          <h4 className="text-xs font-mono text-slate-400 tracking-wider">TILT TRANSDUCER</h4>
          <h3 className="text-lg font-bold text-white tracking-tight uppercase leading-none">Precision Angle Node</h3>
        </div>

        <p className="text-xs text-slate-300 font-sans leading-relaxed">
          Sensing real-time static angular drift and multi-axis strain variations to predict supportive joint wearing on active spans.
        </p>

        <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-[9.5px] font-mono text-slate-400">
          <div>
            <span className="text-white block font-extrabold uppercase">CALIBRATED</span>
            <span>Status</span>
          </div>
          <div>
            <span className="text-white block font-extrabold">± 0.005°</span>
            <span>Precision Tier</span>
          </div>
        </div>
      </motion.div>

      {/* 7. Ambient Decorative Coordinate indicators positioned along base margins */}
      <div className="absolute bottom-6 left-12 right-12 hidden md:flex items-center justify-between text-[9px] font-mono text-slate-400 tracking-wider uppercase">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
          <span>Encrypted RF Gateway Sync Connected</span>
        </div>
        <span>Coordinates Ref: 20.59° N / 78.96° E</span>
      </div>

    </div>
  );
}
