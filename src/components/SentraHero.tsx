import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { ArrowRight, Cpu, Radio, Network, Activity, Zap, Layers, Shield, RefreshCw, Thermometer, Compass, Signal, Gauge } from 'lucide-react';

interface SentraHeroProps {
  onNavigate: (page: string) => void;
}

// ============================================================================
// High-Performance custom SplitText designed using motion/react
// ============================================================================
interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number; // Delay in milliseconds between characters
  duration?: number;
  from?: { opacity: number; y: number };
  to?: { opacity: number; y: number };
  textAlign?: 'left' | 'center' | 'right';
  tag?: keyof React.JSX.IntrinsicElements;
  onLetterAnimationComplete?: () => void;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 25,
  duration = 0.8,
  from = { opacity: 0, y: 35 },
  to = { opacity: 1, y: 0 },
  textAlign = 'center',
  tag = 'p',
  onLetterAnimationComplete
}) => {
  const words = text.split(" ");
  const Tag = tag as any;

  useEffect(() => {
    if (onLetterAnimationComplete) {
      const timer = setTimeout(onLetterAnimationComplete, (words.length * delay) + (duration * 1000));
      return () => clearTimeout(timer);
    }
  }, [text, delay, duration, onLetterAnimationComplete, words.length]);

  return (
    <Tag 
      style={{ textAlign, display: 'inline-block', width: '100%', willChange: 'transform, opacity' }} 
      className={`split-parent ${className}`}
    >
      {words.map((word, wordIdx) => (
        <span 
          key={wordIdx} 
          className="inline-block whitespace-nowrap mr-[0.25em]"
        >
          {word.split("").map((char, charIdx) => {
            // Unify indices across all words for serial stagger timing
            const indexInText = words.slice(0, wordIdx).join("").length + charIdx;
            return (
              <motion.span
                key={charIdx}
                className="inline-block"
                initial={from}
                animate={to}
                transition={{
                  duration: duration,
                  delay: (indexInText * delay) / 1000,
                  ease: [0.215, 0.61, 0.355, 1] // cubic bezier representing power3.out
                }}
                style={{ willChange: 'transform, opacity' }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
};

// ============================================================================
// High-Performance custom SpotlightCard designed using dynamic radial gradients
// ============================================================================
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(245, 129, 32, 0.15)'
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden bg-slate-900/60 border border-slate-800 rounded-2xl p-6 transition-all duration-300 ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 ease-out z-0"
        style={{
          background: `radial-gradient(circle 240px at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 80%)`,
          opacity: opacity
        }}
      />
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// Primary SentraHero Component
// ============================================================================
export function SentraHero({ onNavigate }: SentraHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Monitor vertical mouse movement coordinates across the hero region
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMouseOver, setIsMouseOver] = useState(false);

  // Mocked real-time dynamic dashboard metrics
  const [liveMetrics, setLiveMetrics] = useState({
    strain: 112.4,
    temp: 24.8,
    acousticEmissions: 14,
    signalStrength: -72,
    gpsDriftX: 0.42,
    gpsDriftY: -0.21,
    gpsDriftZ: 1.15,
    packetRate: 124,
    voltage: 3.62
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        strain: Number((prev.strain + (Math.random() - 0.5) * 0.8).toFixed(1)),
        temp: Number((prev.temp + (Math.random() - 0.5) * 0.1).toFixed(2)),
        acousticEmissions: Math.max(0, prev.acousticEmissions + (Math.random() > 0.8 ? (Math.random() > 0.5 ? 1 : -1) : 0)),
        signalStrength: Math.min(-60, Math.max(-90, prev.signalStrength + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        gpsDriftX: Number((prev.gpsDriftX + (Math.random() - 0.5) * 0.02).toFixed(3)),
        gpsDriftY: Number((prev.gpsDriftY + (Math.random() - 0.5) * 0.02).toFixed(3)),
        gpsDriftZ: Number((prev.gpsDriftZ + (Math.random() - 0.5) * 0.03).toFixed(3)),
        packetRate: Math.max(100, Math.min(150, prev.packetRate + Math.round((Math.random() - 0.5) * 6))),
        voltage: Number((3.60 + Math.random() * 0.04).toFixed(3)),
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Capture viewport scroll percentage
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Inertia filter scroll physics for silky 60fps scrolling
  const smoothedProgress = useSpring(scrollYProgress, {
    stiffness: 28,
    damping: 24,
    mass: 1.2
  });

  const [scrollPercent, setScrollPercent] = useState(0);
  useEffect(() => {
    const unsubscribe = smoothedProgress.on("change", (latest) => {
      setScrollPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [smoothedProgress]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY,
    });
  };

  // Parallax background scale and fade transformations
  // As user scroll reaches the bottom boundary, the image scales up and fades safely
  const imageScale = useTransform(smoothedProgress, [0, 1], [1.05, 1.25]);
  const imageOpacity = useTransform(smoothedProgress, [0, 0.5, 1], [0.45, 0.25, 0.12]);
  
  // Parallax element translations (Z-space passing effect)
  const heroContentY = useTransform(smoothedProgress, [0, 1], [0, -180]);
  const heroContentOpacity = useTransform(smoothedProgress, [0, 0.8, 1], [1, 0.25, 0]);

  // Floating hardware cards scroll coordinate shifts
  const c1X = useTransform(smoothedProgress, [0, 1], ["-25vw", "-32vw"]);
  const c1Y = useTransform(smoothedProgress, [0, 1], ["62vh", "-45vh"]);
  const c1Opacity = useTransform(smoothedProgress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);

  const c2X = useTransform(smoothedProgress, [0, 1], ["24vw", "30vw"]);
  const c2Y = useTransform(smoothedProgress, [0, 1], ["80vh", "-35vh"]);
  const c2Opacity = useTransform(smoothedProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  // Secondary floating telemetry widgets shifts (high spatial density)
  const c3X = useTransform(smoothedProgress, [0, 1], ["-32vw", "-38vw"]);
  const c3Y = useTransform(smoothedProgress, [0, 1], ["-24vh", "-110vh"]);
  const c3Opacity = useTransform(smoothedProgress, [0, 0.08, 0.88, 1], [0, 1, 1, 0]);

  const c4X = useTransform(smoothedProgress, [0, 1], ["28vw", "34vw"]);
  const c4Y = useTransform(smoothedProgress, [0, 1], ["-22vh", "-105vh"]);
  const c4Opacity = useTransform(smoothedProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  const c5X = useTransform(smoothedProgress, [0, 1], ["-34vw", "-41vw"]);
  const c5Y = useTransform(smoothedProgress, [0, 1], ["18vh", "-70vh"]);
  const c5Opacity = useTransform(smoothedProgress, [0, 0.12, 0.85, 1], [0, 1, 1, 0]);

  const c6X = useTransform(smoothedProgress, [0, 1], ["34vw", "40vw"]);
  const c6Y = useTransform(smoothedProgress, [0, 1], ["24vh", "-65vh"]);
  const c6Opacity = useTransform(smoothedProgress, [0, 0.08, 0.86, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsMouseOver(true)}
      onMouseLeave={() => setIsMouseOver(false)}
      id="immersive-sentra-hero"
      className="relative w-full h-[240vh] bg-slate-950 text-white overflow-visible select-none"
    >
      {/* Sticky viewport content controller */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-slate-950 flex flex-col items-center justify-center z-10">
        
        {/* Parallax Bridge/Infrastructure Base Image layer */}
        <motion.div 
          style={{ 
            scale: imageScale, 
            opacity: imageOpacity,
            backgroundImage: `url("https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=2000&auto=format&fit=crop")`
          }}
          className="absolute inset-0 bg-cover bg-center z-0 filter saturate-50 contrast-125"
        />

        {/* Global Film Grain Noise Overlap */}
        <div
          className="absolute inset-0 pointer-events-none opacity-15 z-40 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Interactive Radial Spotlight cursor illumination across entire Hero background */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out z-10"
          style={{
            background: `radial-gradient(circle 480px at ${mousePos.x}px ${mousePos.y}px, rgba(245, 129, 32, 0.12), transparent 85%)`,
            opacity: isMouseOver ? 1 : 0.4
          }}
        />

        {/* Technical grids coordinates overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(244,129,32,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(244,129,32,0.02)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 z-0" />

        {/* ====================================================================== */}
        {/* CENTRAL HERO TYPOGRAPHY & CTA WRAPPER SECTION (Z-horizon references)    */}
        {/* ====================================================================== */}
        <motion.div
          style={{
            y: heroContentY,
            opacity: heroContentOpacity,
            willChange: 'transform, opacity'
          }}
          className="relative z-20 flex flex-col items-center justify-center text-center max-w-5xl px-6 md:px-12 pointer-events-auto"
        >
          {/* Dynamic Safety Compliance Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs uppercase tracking-[0.22em] font-extrabold mb-8 shadow-[0_0_20px_rgba(245,158,11,0.12)]"
          >
            <Shield className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            <span>Infrastructure Health Intelligence</span>
          </motion.div>

          {/* Epic Parallax Split Headline */}
          <div className="overflow-visible select-none max-w-4xl mx-auto mb-6">
            <SplitText
              text="Ensuring Structural Integrity and Safety."
              className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tight text-white leading-[1.08] uppercase"
              delay={30}
              duration={0.9}
              from={{ opacity: 0, y: 45 }}
              to={{ opacity: 1, y: 0 }}
            />
          </div>

          {/* Hero Subtext - Preserved exactly from target specifications */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: "easeOut" }}
            className="text-sm sm:text-lg text-slate-300 font-sans font-light leading-relaxed max-w-2xl mx-auto mb-10 normal-case tracking-normal"
          >
            We specialize in Structural Health Monitoring of critical infrastructure using advanced IoT sensors, real-time wireless telemetry, and predictive integrity analytics to prolong lifespans and protect public safety.
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => onNavigate('solutions/shm')}
              className="group relative px-7 py-4 bg-amber-600 hover:bg-amber-500 text-white font-mono font-bold uppercase tracking-[0.18em] text-xs items-center rounded-lg shadow-[0_4px_22px_rgba(245,158,11,0.3)] hover:scale-[1.02] transition-all cursor-pointer focus:outline-none border border-amber-500/20 flex items-center gap-2"
            >
              Access Solutions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('products')}
              className="px-7 py-4 border border-slate-800 hover:border-amber-500/30 text-slate-400 hover:text-white bg-slate-950/45 hover:bg-amber-500/5 font-mono font-bold uppercase tracking-[0.18em] text-xs rounded-lg transition-all"
            >
              Hardware Registry
            </button>
          </motion.div>
        </motion.div>

        {/* ====================================================================== */}
        {/* PARALLAX FLOATING HARDWARE SENSING UNITS (Z-plane coordinate movement)   */}
        {/* ====================================================================== */}
        
        {/* Left Peripheral Node: Smart Vibration Meter */}
        <motion.div
          style={{
            x: c1X,
            y: c1Y,
            opacity: c1Opacity,
            willChange: 'transform, opacity'
          }}
          className="absolute z-30 hidden lg:block"
        >
          <SpotlightCard className="w-[280px] border-slate-800 bg-slate-900/80 backdrop-blur-xl">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                <div className="space-y-0.5">
                  <span className="text-xs font-mono text-slate-500 font-bold uppercase block">NODE // 0xFA4</span>
                  <span className="text-xs font-display font-black text-white uppercase">VIBRATION MONITOR</span>
                </div>
                <div className="relative flex items-center justify-center w-2.5 h-2.5 shrink-0">
                  <span className="absolute w-2 h-2 rounded-full bg-amber-500 opacity-75 animate-ping" />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f48120]" />
                </div>
              </div>
              
              <p className="text-xs text-slate-300 font-sans font-light leading-relaxed">
                Pinpoints high-frequency joint vibrations and tracks immediate safety shifts in real time.
              </p>

              <div className="h-14 w-full rounded bg-slate-950/60 border border-slate-900 flex flex-col justify-end p-1.5 overflow-hidden">
                <div className="flex-1 flex items-end gap-0.5">
                  {[25, 45, 65, 30, 80, 50, 40, 70, 95, 60, 45, 75, 40, 85, 30].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-amber-500/80"
                      animate={{ height: [`${h}%`, `${h > 50 ? h - 20 : h + 15}%`, `${h}%`] }}
                      transition={{ repeat: Infinity, duration: 1.2 + (i * 0.04), ease: "easeInOut" }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase">
                <span>COMMS: RS-485</span>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  ONLINE
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right Peripheral Node: Precision Angle Tilt Node */}
        <motion.div
          style={{
            x: c2X,
            y: c2Y,
            opacity: c2Opacity,
            willChange: 'transform, opacity'
          }}
          className="absolute z-30 hidden lg:block"
        >
          <SpotlightCard className="w-[280px] border-slate-800 bg-slate-900/80 backdrop-blur-xl">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                <div className="space-y-0.5">
                  <span className="text-xs font-mono text-slate-500 font-bold uppercase block">NODE // 0xB72</span>
                  <span className="text-xs font-display font-black text-white uppercase">PRECISION ANGLE NODE</span>
                </div>
                <div className="relative flex items-center justify-center w-2.5 h-2.5 shrink-0">
                  <span className="absolute w-2 h-2 rounded-full bg-amber-500 opacity-75 animate-ping" />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f48120]" />
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans font-light leading-relaxed">
                Tracks tiny changes in bridge incline to catch foundation shifts before they cause damage.
              </p>

              {/* Inclinometer coordinates overlay simulation */}
              <div className="h-14 w-full rounded bg-slate-950/60 border border-slate-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,129,32,0.02),transparent_70%)]" />
                <div className="absolute inset-x-0 h-[0.5px] bg-slate-800" />
                <div className="absolute inset-y-0 w-[0.5px] bg-slate-800" />
                <motion.div 
                  className="w-2.5 h-2.5 rounded-full border border-amber-550 bg-amber-500/20 absolute shadow-[0_0_5px_rgba(244,129,32,0.4)]"
                  animate={{ 
                    x: [-3, 4, -1, 2, -3],
                    y: [2, -3, 3, -1, 2]
                  }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase">
                <span>Z_PLANE: HORIZON</span>
                <span className="text-amber-500 font-bold">BIAX_OK</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Secondary Node 3: Thermal Expansion Transducer */}
        <motion.div
          style={{
            x: c3X,
            y: c3Y,
            opacity: c3Opacity,
            willChange: 'transform, opacity'
          }}
          className="absolute z-30 hidden lg:block text-left"
        >
          <SpotlightCard className="w-[250px] border-slate-800 bg-slate-900/80 backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">NODE // 0xDE5</span>
                  <span className="text-[11px] font-display font-black text-white uppercase flex items-center gap-1">
                    <Thermometer className="w-3 h-3 text-amber-500" />
                    THERMAL STRAIN
                  </span>
                </div>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <span className="absolute w-1.5 h-1.5 rounded-full bg-amber-500 opacity-75 animate-ping" />
                  <span className="relative w-1 h-1 bg-amber-500 rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">AMB_TEMP:</span>
                  <span className="text-white font-bold">{liveMetrics.temp}°C</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">EXP_COEFF:</span>
                  <span className="text-amber-400 font-extrabold">{liveMetrics.strain} µε</span>
                </div>
              </div>

              {/* Progress bar illustrating load index */}
              <div className="h-1.5 w-full bg-slate-950/80 rounded-full overflow-hidden border border-slate-900">
                <motion.div 
                  className="h-full bg-gradient-to-r from-amber-600 to-amber-400"
                  style={{ width: `${Math.min(100, Math.max(10, (liveMetrics.strain / 200) * 100))}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 uppercase">
                <span>INDEX_SYS: TH_99</span>
                <span className="text-emerald-500 font-bold">CALIBRATED</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Secondary Node 4: Vector Displacement Radar */}
        <motion.div
          style={{
            x: c4X,
            y: c4Y,
            opacity: c4Opacity,
            willChange: 'transform, opacity'
          }}
          className="absolute z-30 hidden lg:block text-left"
        >
          <SpotlightCard className="w-[250px] border-slate-800 bg-slate-900/80 backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">NODE // 0xCC1</span>
                  <span className="text-[11px] font-display font-black text-white uppercase flex items-center gap-1">
                    <Compass className="w-3 h-3 text-amber-500" />
                    GNSS DISPLACEMENT
                  </span>
                </div>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <span className="absolute w-1.5 h-1.5 rounded-full bg-amber-500 opacity-75 animate-ping" />
                  <span className="relative w-1 h-1 bg-amber-500 rounded-full" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1">
                <div className="bg-slate-950/60 p-1.5 rounded border border-slate-900 text-center">
                  <div className="text-[9px] font-mono text-slate-500 uppercase">ΔX</div>
                  <div className="text-[11px] font-mono text-white font-bold">{liveMetrics.gpsDriftX > 0 ? '+' : ''}{liveMetrics.gpsDriftX}mm</div>
                </div>
                <div className="bg-slate-950/60 p-1.5 rounded border border-slate-900 text-center">
                  <div className="text-[9px] font-mono text-slate-500 uppercase">ΔY</div>
                  <div className="text-[11px] font-mono text-white font-bold">{liveMetrics.gpsDriftY > 0 ? '+' : ''}{liveMetrics.gpsDriftY}mm</div>
                </div>
                <div className="bg-slate-950/60 p-1.5 rounded border border-slate-900 text-center">
                  <div className="text-[9px] font-mono text-slate-500 uppercase">ΔZ</div>
                  <div className="text-[11px] font-mono text-amber-400 font-extrabold">{liveMetrics.gpsDriftZ > 0 ? '+' : ''}{liveMetrics.gpsDriftZ}mm</div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 uppercase">
                <span>DOP: GP_1.12</span>
                <span className="text-amber-500 font-bold">STATION_REF</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Secondary Node 5: Acoustic Waveform Sensor */}
        <motion.div
          style={{
            x: c5X,
            y: c5Y,
            opacity: c5Opacity,
            willChange: 'transform, opacity'
          }}
          className="absolute z-30 hidden lg:block text-left"
        >
          <SpotlightCard className="w-[250px] border-slate-800 bg-slate-900/80 backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">NODE // 0xAED</span>
                  <span className="text-[11px] font-display font-black text-white uppercase flex items-center gap-1">
                    <Activity className="w-3 h-3 text-amber-500" />
                    ACOUSTIC EMISSION
                  </span>
                </div>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <span className="absolute w-1.5 h-1.5 rounded-full bg-amber-500 opacity-75 animate-ping" />
                  <span className="relative w-1 h-1 bg-amber-500 rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">EVENT_RATE:</span>
                  <span className="text-white font-bold">{liveMetrics.acousticEmissions} Hz</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">AMPLITUDE:</span>
                  <span className="text-amber-400 font-extrabold">34.6 dB</span>
                </div>
              </div>

              {/* Graphical level indicator */}
              <div className="h-6 w-full rounded bg-slate-950/60 border border-slate-900 flex items-center justify-between p-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((id) => (
                  <motion.div 
                    key={id}
                    className="w-1.5 rounded-sm bg-amber-500/80" 
                    animate={{ height: [`${20 + Math.random() * 80}%`, `${30 + Math.random() * 50}%`, `${20 + Math.random() * 80}%`] }}
                    transition={{ repeat: Infinity, duration: 0.8 + (id * 0.05), ease: "easeOut" }}
                  />
                ))}
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 uppercase">
                <span>THRESHOLD: OK</span>
                <span className="text-emerald-500 font-bold">SENS_ARMED</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Secondary Node 6: RF Tech Uplink Comms */}
        <motion.div
          style={{
            x: c6X,
            y: c6Y,
            opacity: c6Opacity,
            willChange: 'transform, opacity'
          }}
          className="absolute z-30 hidden lg:block text-left"
        >
          <SpotlightCard className="w-[250px] border-slate-800 bg-slate-900/80 backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">NODE // 0x07F</span>
                  <span className="text-[11px] font-display font-black text-white uppercase flex items-center gap-1">
                    <Signal className="w-3 h-3 text-amber-500" />
                    RF TRANSMISSION
                  </span>
                </div>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <span className="absolute w-1.5 h-1.5 rounded-full bg-amber-500 opacity-75 animate-ping" />
                  <span className="relative w-1 h-1 bg-amber-500 rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">SIGNAL:</span>
                  <span className="text-white font-black">{liveMetrics.signalStrength} dBm</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">PKT_RATE:</span>
                  <span className="text-amber-400 font-bold">{liveMetrics.packetRate} P/S</span>
                </div>
              </div>

              {/* Grid cell binary communication packet stream animation */}
              <div className="grid grid-cols-8 gap-0.5 p-1 rounded bg-slate-950/60 border border-slate-900">
                {Array.from({ length: 16 }).map((_, i) => (
                  <motion.div 
                    key={i}
                    className="aspect-square rounded-[1px]"
                    animate={{
                      backgroundColor: Math.random() > 0.5 ? "rgba(245, 158, 11, 0.75)" : "rgba(255, 255, 255, 0.05)"
                    }}
                    transition={{ repeat: Infinity, duration: 1.0 + (i * 0.05), repeatType: "reverse" }}
                  />
                ))}
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 uppercase">
                <span>VOLTAGE: {liveMetrics.voltage}V</span>
                <span className="text-emerald-400 font-bold">FHSS_LIVE</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Scroll down mouse cue alignment indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-30 opacity-70 pointer-events-none">
          <span className="text-xs font-mono text-slate-400 tracking-[0.25em] uppercase font-bold">
            {scrollPercent < 90 ? "Scroll to deploy parallax layers" : "Sensing systems converged"}
          </span>
          <div className="w-[1.5px] h-3.5 border border-slate-800 rounded-full flex items-start justify-center p-[1px]">
            <motion.div 
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-[2px] h-[3.5px] bg-amber-500 rounded-full"
            />
          </div>
        </div>

        {/* Dynamic footer status telemetry specs bar */}
        <div className="absolute bottom-0 left-0 right-0 z-30 px-6 py-[14px] flex flex-row justify-between items-center bg-gradient-to-t from-slate-950 to-transparent border-t border-slate-900/40 text-slate-500 font-mono text-xs tracking-wider uppercase font-bold">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>SENTRA INTUITION FRAMEWORK // V5.2</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-amber-550">PARALLAX STABILITY: OPTIMAL</span>
            <span>INDEX_LVL: {scrollPercent}%</span>
          </div>
        </div>

      </div>
    </div>
  );
}
