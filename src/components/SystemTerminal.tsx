import { motion } from 'motion/react';
import { Shield, Brain, HardHat, Cpu, Cloud, Radio, Activity, ArrowRight, Server, Key } from 'lucide-react';

export function SystemTerminal() {
  return (
    <div className="w-full max-w-5xl mx-auto glass-panel border border-white/5 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.85)] bg-[#04060b]/90 backdrop-blur-xl relative">
      <div className="scanline opacity-[0.02] pointer-events-none" />
      
      {/* Top Header Information HUD */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-white/5 bg-[#070a10]/50">
        <div className="flex items-center gap-3">
          <Shield className="w-4 h-4 text-brand-blue animate-pulse" />
          <span className="text-xs font-mono tracking-[0.25em] text-white/60 uppercase font-bold">SENTRA DATA FLOW // END-TO-END SECURITY ENVELOPE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
          <span className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">Secure Pipeline Enabled</span>
        </div>
      </div>

      {/* Main Infographic Grid */}
      <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-11 gap-8 items-center relative z-10">
        
        {/* Stage 1: Physical Asset */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center text-center space-y-6 p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-brand-blue/20 transition-all duration-500 group">
          <div className="relative">
            {/* Pulsing ring aura */}
            <div className="absolute inset-0 bg-brand-blue/20 rounded-full blur-xl scale-125 group-hover:scale-150 transition-transform duration-700 animate-pulse" />
            <div className="w-16 h-16 rounded-2xl bg-brand-blue/5 border border-brand-blue/30 flex items-center justify-center relative shadow-[0_0_20px_rgba(0,196,255,0.1)]">
              <HardHat className="w-8 h-8 text-brand-blue" />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#00f0ff] uppercase font-bold block mb-1">Stage 01 // Input</span>
            <h4 className="text-lg font-display font-black text-white uppercase tracking-tight">Physical Asset</h4>
            <p className="text-xs text-white/45 max-w-[200px] leading-relaxed font-sans font-light">
              High-frequency mechanics, displacement, and stress vectors on cabled structures and load points.
            </p>
          </div>
        </div>

        {/* Path Connector 1: Path from Stage 1 to Stage 2 */}
        <div className="lg:col-span-1 flex items-center justify-center py-4 lg:py-0">
          <div className="w-full h-12 lg:h-auto flex lg:flex-col items-center justify-center relative">
            <svg className="w-20 h-8 lg:w-8 lg:h-24 overflow-visible pointer-events-none" viewBox="0 0 80 30">
              <path 
                d="M 10 15 Q 40 15 70 15" 
                fill="none" 
                stroke="rgba(0, 240, 255, 0.15)" 
                strokeWidth="1.5" 
                strokeDasharray="4 4" 
              />
              <motion.circle 
                cx="10" 
                cy="15" 
                r="3" 
                fill="#00f0ff"
                filter="drop-shadow(0 0 4px #00f0ff)"
                animate={{ cx: [10, 70] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </div>

        {/* Stage 2: Sentra Edge Nodes */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center text-center space-y-6 p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-brand-teal/20 transition-all duration-500 group">
          <div className="relative">
            {/* Pulsing ring aura */}
            <div className="absolute inset-0 bg-brand-teal/20 rounded-full blur-xl scale-125 group-hover:scale-150 transition-transform duration-700 animate-pulse" />
            <div className="w-16 h-16 rounded-2xl bg-brand-teal/5 border border-brand-teal/30 flex items-center justify-center relative shadow-[0_0_20px_rgba(0,255,194,0.1)]">
              <Cpu className="w-8 h-8 text-brand-teal animate-spin-slow" />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#00ffc2] uppercase font-bold block mb-1">Stage 02 // Digitization</span>
            <h4 className="text-lg font-display font-black text-white uppercase tracking-tight">Sentra Edge Nodes</h4>
            <p className="text-xs text-white/45 max-w-[200px] leading-relaxed font-sans font-light">
              Autonomous on-site calibration, micro-filtering, and cellular AES cryptography processing.
            </p>
          </div>
        </div>

        {/* Path Connector 2: Path from Stage 2 to Stage 3 */}
        <div className="lg:col-span-1 flex items-center justify-center py-4 lg:py-0">
          <div className="w-full h-12 lg:h-auto flex lg:flex-col items-center justify-center relative">
            <svg className="w-20 h-8 lg:w-8 lg:h-24 overflow-visible pointer-events-none" viewBox="0 0 80 30">
              <path 
                d="M 10 15 Q 40 15 70 15" 
                fill="none" 
                stroke="rgba(0, 255, 194, 0.15)" 
                strokeWidth="1.5" 
                strokeDasharray="4 4" 
              />
              <motion.circle 
                cx="10" 
                cy="15" 
                r="3" 
                fill="#00ffc2"
                filter="drop-shadow(0 0 4px #00ffc2)"
                animate={{ cx: [10, 70] }}
                transition={{ repeat: Infinity, duration: 1.8, delay: 0.9, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </div>

        {/* Stage 3: Secure Cloud Insights */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center text-center space-y-6 p-6 rounded-2xl bg-[#091122]/30 border border-brand-blue/10 hover:border-brand-blue/30 transition-all duration-500 group">
          <div className="relative">
            {/* Pulsing ring aura */}
            <div className="absolute inset-0 bg-brand-blue/30 rounded-full blur-xl scale-125 group-hover:scale-150 transition-transform duration-700 animate-pulse" />
            <div className="w-16 h-16 rounded-2xl bg-[#0a0f1d] border border-[#38bdf8]/40 flex items-center justify-center relative shadow-[0_0_30px_rgba(56,189,248,0.25)]">
              <Cloud className="w-8 h-8 text-[#38bdf8]" />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-brand-blue uppercase font-bold block mb-1">Stage 03 // Intelligence</span>
            <h4 className="text-lg font-display font-black text-white uppercase tracking-tight font-display">Secure Cloud Insights</h4>
            <p className="text-xs text-white/45 max-w-[200px] leading-relaxed font-sans font-light font-medium">
              B2B-ready system models, analytics baselines, and instant alert workflows with zero data leakage.
            </p>
          </div>
        </div>

      </div>

      {/* Footer System Audit Panel */}
      <div className="px-8 py-5 border-t border-white/5 bg-[#05070c]/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-white/40 text-center md:text-left">
        <span className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-brand-teal" />
          <span>ZERO DATA EXPOSURE ASSURED // MARKETING SIMULATION ONLY // TRANSITING ON SECURE SHA-256</span>
        </span>
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <Server className="w-3 h-3 text-brand-blue" />
            <span>CLOUD_TUNNELING: ACTIVE</span>
          </span>
          <span className="flex items-center gap-1">
            <Key className="w-3 h-3 text-brand-teal" />
            <span>FIPS-140 COMPLIANT</span>
          </span>
        </div>
      </div>
    </div>
  );
}
