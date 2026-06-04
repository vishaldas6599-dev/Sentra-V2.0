import { useRef } from 'react';
import { Shield, ArrowRight, LayoutGrid, Cpu, Activity, Box } from 'lucide-react';
import { BridgeShowcase } from './BridgeShowcase';
import { SolutionsBento } from './SolutionsBento';
import { CaseStudyScanner } from './CaseStudyScanner';
import { ReflectiveCatalog } from './ReflectiveCatalog';
import TextPressure from './TextPressure';
import MagnetLines from './MagnetLines';
import FluidSectionMask from './FluidSectionMask';

interface AdminPortalProps {
  onNavigate?: (route: any) => void;
}

export function AdminPortal({ onNavigate }: AdminPortalProps = {}) {
  const safeOnNavigate = onNavigate || ((route: string) => {
    window.location.hash = `#${route}`;
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-24 py-12 relative" ref={containerRef}>
      
      {/* Premium Glassmorphic Wrapper Container */}
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div 
          className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-2xl rounded-[32px] p-8 md:p-12 text-slate-900 dark:text-slate-100 relative overflow-hidden transition-all duration-300 w-full"
          id="admin-typo-canvas-wrapper"
        >
          {/* Advanced interactive MagnetLines particle attraction kinetic vector layer */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.22] dark:opacity-[0.28] overflow-hidden select-none z-0">
            <MagnetLines
              rows={10}
              columns={22}
              containerSize="100%"
              lineColor="#475569"
              lineWidth="1.5px"
              lineHeight="20px"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-8">
            {/* Accompanying core vision header */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-sm font-mono tracking-wider uppercase font-bold text-glow-amber">
                <Shield className="w-4 h-4 animate-pulse text-amber-500" />
                <span>Real-Time Structural Health Dashboard & Integration Portal</span>
              </div>
              <p className="text-xs sm:text-sm font-mono text-slate-450 dark:text-slate-350 tracking-wider font-semibold">
                SECURE PLATFORM CENTRAL CONTROL FOR CIVIL INFRASTRUCTURE
              </p>
            </div>

            {/* Advanced Elastic TextPressure Headline Replacing the Stationary Title */}
            <div className="w-full h-24 md:h-32 flex items-center justify-center overflow-hidden py-4 bg-gradient-to-r from-transparent via-amber-500/[0.03] to-transparent rounded-2xl border border-black/[0.02] dark:border-white/[0.03] select-none">
              <TextPressure
                text="Smart. Secure. Scalable."
                fontFamily="Space Grotesk"
                textColor="#f48120"
                className="font-black tracking-tight text-glow-headline"
                minFontSize={36}
                scale={true}
              />
            </div>

            {/* Core vision subtexts and statements */}
            <div className="max-w-4xl space-y-5">
              <h3 className="text-xl md:text-3xl font-display font-black text-amber-500 uppercase tracking-tight text-glow-headline">
                Intelligent Structural Health Monitoring Made Simple
              </h3>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-sans font-light leading-relaxed">
                Connect and sync our advanced active sensor networks to analyze real-time structural health. Access instantly understandable stability formulas, inspect historical logs, and explore our durable, civil-grade hardware options. We help you protect public safety and prevent expensive damage before it starts.
              </p>
            </div>

            {/* Global engineering navigation parameters */}
            <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 py-5 border-y border-black/5 dark:border-white/5 font-mono text-xs sm:text-sm">
              <div className="text-center md:text-left space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block font-bold">SYSTEM STATUS</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold uppercase flex items-center justify-center md:justify-start gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  ACTIVE & COMPLIANT
                </span>
              </div>
              <div className="text-center md:text-left space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block font-bold">SECURITY ENCRYPTION</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold">SSL_SECURE_TUNNEL</span>
              </div>
              <div className="text-center md:text-left space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block font-bold">CONNECTED SENSORS</span>
                <span className="text-slate-900 dark:text-white font-bold">128 ACTIVE DEVICES</span>
              </div>
              <div className="text-center md:text-left space-y-1">
                <span className="text-slate-500 dark:text-slate-400 block font-bold">CALIBRATION GRADE</span>
                <span className="text-slate-900 dark:text-white font-bold">CIVIL GRADE AAA</span>
              </div>
            </div>

            {/* Primary structural redirection buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button 
                onClick={() => scrollToSection('interactive-3d-bridge-showcase-blueprint')}
                className="px-6 py-3.5 rounded-xl border border-slate-200/50 dark:border-white/5 bg-slate-100/30 hover:bg-slate-100/60 dark:bg-slate-950/20 dark:hover:bg-slate-950/40 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <Box className="w-4 h-4 text-amber-500" />
                <span>3D MODEL VIEWER</span>
              </button>

              <button 
                onClick={() => scrollToSection('reflective-hardware-and-sensor-catalog')}
                className="px-6 py-3.5 rounded-xl border border-slate-200/50 dark:border-white/5 bg-slate-100/30 hover:bg-slate-100/60 dark:bg-slate-950/20 dark:hover:bg-slate-950/40 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-amber-500" />
                <span>HARDWARE REGISTRY</span>
              </button>

              <button 
                onClick={() => scrollToSection('case-study-scanner-root')}
                className="px-6 py-3.5 rounded-xl border border-slate-200/50 dark:border-white/5 bg-slate-100/30 hover:bg-slate-100/60 dark:bg-slate-950/20 dark:hover:bg-slate-950/40 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <Activity className="w-4 h-4 text-amber-500" />
                <span>CASE STUDY READER</span>
              </button>

              <button 
                onClick={() => safeOnNavigate('home')}
                className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 cursor-pointer border border-amber-600/20 shadow-lg shadow-amber-500/10 rounded-xl"
              >
                <span>RETURN TO HOME VIEW</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Structural Bridge Engineering Showcase Option */}
      <div className="max-w-6xl mx-auto px-4 relative z-10" id="interactive-3d-bridge-showcase-blueprint">
        <BridgeShowcase />
      </div>

      {/* Advanced, fluid animated SVG section wave transition */}
      <div className="max-w-6xl mx-auto px-4 relative z-10 -my-8 overflow-visible">
        <FluidSectionMask waveColor="#f48120" height={96} />
      </div>

      {/* Advanced 3D Perspective Reflective Product Catalog Deck */}
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <ReflectiveCatalog />
      </div>

      {/* Advanced, fluid animated SVG section wave transition */}
      <div className="max-w-6xl mx-auto px-4 relative z-10 -my-8 overflow-visible">
        <FluidSectionMask waveColor="#f48120" height={96} />
      </div>

      {/* Viewport-Locked Interactive Diagnostic Case Scanner */}
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <CaseStudyScanner />
      </div>

      {/* Advanced, fluid animated SVG section wave transition */}
      <div className="max-w-6xl mx-auto px-4 relative z-10 -my-8 overflow-visible">
        <FluidSectionMask waveColor="#f48120" height={96} />
      </div>

      {/* Asymmetrical Bento Grid of Core Pillars */}
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <SolutionsBento onNavigate={safeOnNavigate} />
      </div>

    </div>
  );
}
