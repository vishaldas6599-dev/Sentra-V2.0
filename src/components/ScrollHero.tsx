import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { ArrowRight, Cpu, Radio, Network, Activity, Zap, Layers, RefreshCw } from 'lucide-react';

interface ScrollHeroProps {
  onNavigate: (page: string) => void;
}

export function ScrollHero({ onNavigate }: ScrollHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Raw scroll progress of the viewport container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Heavy, deliberate, cinematic inertia scroll physics
  const smoothedProgress = useSpring(scrollYProgress, {
    stiffness: 24,
    damping: 22,
    mass: 1.4,
    restDelta: 0.0001
  });

  // Monitor active scroll state to update HUD metrics
  const [scrollPercent, setScrollPercent] = useState(0);
  useEffect(() => {
    const unsubscribe = smoothedProgress.on("change", (latest) => {
      setScrollPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [smoothedProgress]);

  // 1. Tagline Transformations
  // As user scrolls, tagline text slightly scales down, fades slightly for readability, compresses vertically
  const taglineScale = useTransform(smoothedProgress, [0, 0.7, 1], [1.1, 0.8, 0.75]);
  const taglineOpacity = useTransform(smoothedProgress, [0, 0.25, 0.75, 0.95], [1, 0.15, 0.15, 0.95]);
  const taglineLineGap = useTransform(smoothedProgress, [0, 1], [24, -12]); // vertical space compression
  const taglineLetterSpacing = useTransform(smoothedProgress, [0, 1], ["0.15em", "-0.03em"]); // character compression

  // 2. CTA / HUD Element Crossfades
  // The immediate CTA fades out quickly when scroll begins and returns at the very end as a converged command suite
  const initialCtaOpacity = useTransform(smoothedProgress, [0, 0.15], [1, 0]);
  const initialCtaY = useTransform(smoothedProgress, [0, 0.15], [0, -20]);
  const convergedCtaOpacity = useTransform(smoothedProgress, [0.8, 0.95], [0, 1]);
  const convergedCtaY = useTransform(smoothedProgress, [0.8, 0.95], [40, 0]);

  // 3. Floating 3D Parallax Hardware Cards Coordinates (Translating through Z-planes)
  // Card 1: Edge Logger Unit 0x7F (Left, Deep -> ultra close passing)
  const x1 = useTransform(smoothedProgress, [0, 1], ["-26vw", "-34vw"]);
  const y1 = useTransform(smoothedProgress, [0, 1], ["65vh", "-65vh"]);
  const z1 = useTransform(smoothedProgress, [0, 1], [-600, 500]);
  const rotX1 = useTransform(smoothedProgress, [0, 1], [-18, 25]);
  const rotY1 = useTransform(smoothedProgress, [0, 1], [-15, 20]);
  const op1 = useTransform(smoothedProgress, [0, 0.08, 0.88, 1], [0, 1, 1, 0]);

  // Card 2: Biaxial Tilt Node 0x7B (Right, Midground -> high forward passing)
  const x2 = useTransform(smoothedProgress, [0, 1], ["24vw", "30vw"]);
  const y2 = useTransform(smoothedProgress, [0, 1], ["85vh", "-45vh"]);
  const z2 = useTransform(smoothedProgress, [0, 1], [-300, 700]);
  const rotX2 = useTransform(smoothedProgress, [0, 1], [15, -30]);
  const rotY2 = useTransform(smoothedProgress, [0, 1], [12, -20]);
  const op2 = useTransform(smoothedProgress, [0, 0.12, 0.82, 1], [0, 1, 1, 0]);

  // Card 3: Backhaul Router Gateway 0x8F (Central-Left, Deep backdrop-passing)
  const x3 = useTransform(smoothedProgress, [0, 1], ["-6vw", "-12vw"]);
  const y3 = useTransform(smoothedProgress, [0, 1], ["105vh", "-95vh"]);
  const z3 = useTransform(smoothedProgress, [0, 1], [-800, -50]);
  const rotX3 = useTransform(smoothedProgress, [0, 1], [8, -12]);
  const rotY3 = useTransform(smoothedProgress, [0, 1], [-10, 8]);
  const op3 = useTransform(smoothedProgress, [0, 0.18, 0.78, 1], [0, 1, 1, 0]);

  // Card 4: Resonant Tensile Stress 0x5A (Lower-Right, Super-Foreground clipping)
  const x4 = useTransform(smoothedProgress, [0, 1], ["10vw", "18vw"]);
  const y4 = useTransform(smoothedProgress, [0, 1], ["40vh", "-105vh"]);
  const z4 = useTransform(smoothedProgress, [0, 1], [100, 1100]);
  const rotX4 = useTransform(smoothedProgress, [0, 1], [-25, 35]);
  const rotY4 = useTransform(smoothedProgress, [0, 1], [20, -25]);
  const op4 = useTransform(smoothedProgress, [0, 0.05, 0.68, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={containerRef}
      id="scroll-hero-3d-spaced"
      className="relative w-full h-[300vh] bg-slate-950 text-white overflow-visible select-none"
    >
      {/* Dynamic Sticky Inner Viewport Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-slate-950 flex flex-col items-center justify-center z-10">
        
        {/* Continuous High-End Analog Film Grain Texture Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20 z-40 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Cinematic Backdrop Lighting Matrix */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#020408]" />
          {/* Subtle moving telemetry alignment nodes with dark-navy gradient */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.15)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
          
          {/* Elite Radial Glowing Spheres */}
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[90vw] max-w-[1240px] h-[55vh] bg-[radial-gradient(circle_at_center,rgba(244,129,32,0.065)_0%,rgba(15,23,42,0.15)_45%,transparent_75%)] blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[10%] left-[20%] w-[350px] h-[350px] bg-sky-950/15 rounded-full blur-[130px] pointer-events-none" />
        </div>

        {/* 3D Stereoscopic Stage Container */}
        <div 
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none z-10"
          style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
        >
          
          {/* ========================================================== */}
          {/* Tagline Layer: SMART. SECURE. SCALABLE. (Centered Z-depth) */}
          {/* ========================================================== */}
          <motion.div
            style={{
              scale: taglineScale,
              gap: taglineLineGap,
              opacity: taglineOpacity,
              letterSpacing: taglineLetterSpacing,
              transformStyle: "preserve-3d",
              transform: "translateZ(0px)" // acts as reference horizon
            }}
            className="flex flex-col items-center justify-center text-center font-display leading-[0.85] z-20"
          >
            <h1 className="text-4xl sm:text-7xl md:text-[8vw] lg:text-[10vw] font-black tracking-tight text-white select-none relative">
              SMART.
            </h1>
            <h1 
              className="text-4xl sm:text-7xl md:text-[8vw] lg:text-[10vw] font-black tracking-tight text-transparent select-none relative uppercase"
              style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.85)" }}
            >
              SECURE.
            </h1>
            <h1 className="text-4xl sm:text-7xl md:text-[8vw] lg:text-[10vw] font-black tracking-tight text-amber-500 drop-shadow-[0_0_25px_rgba(244,129,32,0.25)] select-none relative">
              SCALABLE.
            </h1>

            {/* Introductory CTA (on land, fades out quickly when you begin scrolling) */}
            <motion.div
              style={{ opacity: initialCtaOpacity, y: initialCtaY }}
              className="absolute top-[102%] w-full flex flex-col items-center gap-5 pointer-events-auto mt-6"
            >
              <p className="text-base text-slate-300 font-sans leading-relaxed text-center max-w-lg px-4 font-light">
                Smart wireless sensors and real-time safety tracking for bridges, tunnels, and deep foundations.
              </p>
              
              <button
                onClick={() => onNavigate('solutions/shm')}
                className="group relative px-6 py-4 bg-amber-600 hover:bg-amber-500 text-white font-mono font-bold uppercase tracking-[0.18em] text-xs items-center rounded-lg shadow-[0_4px_22px_rgba(245,158,11,0.3)] hover:scale-[1.02] transition-all cursor-pointer focus:outline-none border border-amber-500/20 flex items-center gap-2"
              >
                Access Solutions
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>


          {/* ========================================================== */}
          {/* FLOATING HARDWARE DEVICES (Moving through 3D Z-axis space)   */}
          {/* ========================================================== */}

          {/* Device 1: EDGE COMPLIANCE DIGITIZER (0x7F) */}
          <HeroFloatingDeviceCard
            x={x1}
            y={y1}
            z={z1}
            rotateX={rotX1}
            rotateY={rotY1}
            opacity={op1}
            serial="HW_NODE // 0x7F"
            title="Smart Vibration Sensor"
          >
            <div className="w-full flex-1 flex flex-col justify-between mt-3">
              <p className="text-xs sm:text-sm text-slate-300 font-sans font-light leading-relaxed">
                Pinpoints high-frequency joint vibrations and tracks immediate safety shifts in real time.
              </p>
              
              {/* Circuit Micro Trace Lines & Analog Stream */}
              <div className="h-16 w-full rounded bg-slate-950/60 border border-slate-900 overflow-hidden relative p-1.5 flex flex-col justify-between my-2">
                <div className="flex justify-between items-center text-xs font-mono text-amber-500/60 uppercase font-semibold">
                  <span>RES_PHASE_CAL</span>
                  <span>RATE: 250 Hz</span>
                </div>
                <div className="flex-1 flex items-end gap-[1.5px] pb-1">
                  {[20, 60, 45, 80, 55, 30, 40, 75, 90, 60, 25, 45, 70, 50, 35, 80, 65, 40, 55, 90].map((h, i) => (
                    <motion.div 
                      key={i}
                      className="flex-1 bg-amber-500"
                      style={{ height: `${h}%` }}
                      animate={{ height: [`${h}%`, `${h > 50 ? h - 20 : h + 25}%`, `${h}%`] }}
                      transition={{ repeat: Infinity, duration: 1.5 + (i * 0.05), ease: "easeInOut" }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 uppercase">
                <span>CONN: RS-485/SDI-12</span>
                <span className="text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  STABLE
                </span>
              </div>
            </div>
          </HeroFloatingDeviceCard>

          {/* Device 2: BIAXIAL TILT NODE (0x7B) */}
          <HeroFloatingDeviceCard
            x={x2}
            y={y2}
            z={z2}
            rotateX={rotX2}
            rotateY={rotY2}
            opacity={op2}
            serial="HW_NODE // 0x7B"
            title="Precision Angle Monitor"
          >
            <div className="w-full flex-1 flex flex-col justify-between mt-3">
              <p className="text-xs sm:text-sm text-slate-300 font-sans font-light leading-relaxed">
                Tracks tiny changes in bridge incline to catch foundation shifts before they cause damage.
              </p>
              
              {/* Interactive Inclinometer Coordinate bubble */}
              <div className="h-20 w-20 mx-auto rounded-full border border-slate-900 bg-slate-950/60 flex items-center justify-center relative my-2 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,129,32,0.03),transparent_70%)]" />
                {/* Coordinate Gridlines */}
                <div className="absolute inset-x-0 h-[0.5px] bg-slate-900" />
                <div className="absolute inset-y-0 w-[0.5px] bg-slate-900" />
                <div className="absolute w-12 h-12 rounded-full border border-slate-900/40" />
                {/* Pulsating bubble node drifts representing micro roll */}
                <motion.div 
                  className="w-3.5 h-3.5 rounded-full border border-amber-500 bg-amber-500/15 flex items-center justify-center absolute shadow-[0_0_8px_rgba(244,129,32,0.4)]"
                  animate={{ 
                    x: [-4, 6, -2, 3, -4],
                    y: [3, -5, 4, -1, 3]
                  }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                  <div className="w-1 h-1 bg-amber-500 rounded-full" />
                </motion.div>
              </div>

              <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 uppercase">
                <span>REF: OPT_Z_HORIZON</span>
                <span className="text-amber-500 font-bold uppercase">BIAX_OK</span>
              </div>
            </div>
          </HeroFloatingDeviceCard>

          {/* Device 3: TELEMETRIC ROUTER GATEWAY (0x8F) */}
          <HeroFloatingDeviceCard
            x={x3}
            y={y3}
            z={z3}
            rotateX={rotX3}
            rotateY={rotY3}
            opacity={op3}
            serial="HW_NODE // 0x8F"
            title="Secure Data Gateway"
          >
            <div className="w-full flex-1 flex flex-col justify-between mt-3">
              <p className="text-xs sm:text-sm text-slate-300 font-sans font-light leading-relaxed">
                Safely transmits all structural data to cloud servers without any data loss.
              </p>
              
              {/* Dynamic Cascading IP Hex Stream */}
              <div className="h-16 w-full rounded bg-slate-950/80 border border-slate-900 flex flex-col justify-start relative p-2 my-2 overflow-hidden font-mono text-[10px] text-amber-500/50 leading-tight">
                <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-slate-950 to-transparent z-10" />
                <span>[LOG_OK] PIN_TX_OK_PACKET: 512B</span>
                <span className="text-slate-500">IP: 10.122.40.1 // SSL_SECURE</span>
                <motion.span 
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="font-bold text-emerald-500"
                >
                  &gt; GATEWAY_SYNC // SUCCESSFUL
                </motion.span>
                <span className="text-slate-600">DEDUPLICATION ENG: STANDBY</span>
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-slate-500 uppercase font-semibold">
                <span>PORT: GL_FIBER_WAN</span>
                <span className="text-amber-500/80 animate-pulse text-xs">48V POE_ON</span>
              </div>
            </div>
          </HeroFloatingDeviceCard>

          {/* Device 4: STRAIN COMPLIANCE SENSOR (0x5A) */}
          <HeroFloatingDeviceCard
            x={x4}
            y={y4}
            z={z4}
            rotateX={rotX4}
            rotateY={rotY4}
            opacity={op4}
            serial="HW_NODE // 0x5A"
            title="Smart Strain Sensor"
            isStressNode={true}
          >
            <div className="w-full flex-1 flex flex-col justify-between mt-3">
              <p className="text-xs sm:text-sm text-slate-300 font-sans font-light leading-relaxed">
                Measures tension loads dynamically to pinpoint structural damage instantly.
              </p>
              
              {/* Oscilloscope undulations */}
              <div className="h-16 w-full rounded bg-slate-950/60 border border-slate-900 items-center justify-center p-1.5 relative overflow-hidden my-2 flex">
                <svg className="w-full h-full text-amber-500/20" viewBox="0 0 200 80">
                  <line x1="0" y1="40" x2="200" y2="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
                  <motion.path 
                    d="M 0,40 Q 25,10 50,40 T 100,40 T 150,40 T 200,40"
                    fill="none"
                    stroke="rgba(244,129,32,0.85)"
                    strokeWidth="1.5"
                    animate={{
                      d: [
                        "M 0,40 Q 25,15 50,40 T 100,40 T 150,40 T 200,40",
                        "M 0,40 Q 25,65 50,40 T 100,40 T 150,20 T 200,40",
                        "M 0,40 Q 25,15 50,40 T 100,40 T 150,40 T 200,40"
                      ]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut"
                    }}
                  />
                </svg>
              </div>

              <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 uppercase">
                <span>LOAD: 48.2 kN // TEMP_CAL</span>
                <span className="text-amber-500 animate-pulse font-extrabold uppercase">1000Hz</span>
              </div>
            </div>
          </HeroFloatingDeviceCard>

          {/* ========================================================== */}
          {/* Tagline final convergence details & bottom CTA Suite         */}
          {/* ========================================================== */}
          <motion.div
            style={{
              opacity: convergedCtaOpacity,
              y: convergedCtaY,
              transformStyle: "preserve-3d",
              transform: "translateZ(80px)"
            }}
            className="absolute bottom-20 w-full max-w-2xl text-center flex flex-col items-center gap-6 z-30 pointer-events-auto px-4"
          >
            <div className="border border-slate-900 bg-slate-950/60 backdrop-blur-md rounded-2xl p-6 w-full flex flex-col gap-4 relative">
              <div className="absolute -top-[1px] left-8 w-6 h-[1px] bg-amber-500/30" />
              <div className="absolute -top-[1px] right-8 w-6 h-[1px] bg-amber-500/30" />
              
              <div className="flex items-center justify-center gap-2 font-mono text-sm text-amber-500 font-black uppercase">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Structural Monitoring Stream Connected</span>
              </div>
              
              <p className="text-base text-slate-300 font-sans leading-relaxed text-center">
                Link active high-precision sensors directly to your main dashboard. Get instant warnings about ground shifts, track load strains, and preview safety reports to protect your infrastructure portfolios successfully.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                <button
                  onClick={() => onNavigate('solutions/shm')}
                  className="group relative px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-mono font-bold uppercase tracking-[0.18em] text-xs items-center rounded-lg shadow-[0_4px_22px_rgba(245,158,11,0.25)] hover:scale-[1.02] transition-all cursor-pointer focus:outline-none flex items-center gap-2"
                >
                  Configure Platform
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => onNavigate('products')}
                  className="px-6 py-3.5 border border-slate-800 hover:border-amber-500/30 text-slate-400 hover:text-white bg-slate-950/20 hover:bg-amber-500/5 font-mono font-bold uppercase tracking-[0.18em] text-xs rounded-lg transition-all"
                >
                  Hardware Registry
                </button>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Floating Scroll Cue aligned beautifully */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-30 opacity-70 pointer-events-none">
          <span className="text-xs font-mono text-slate-450 tracking-[0.25em] uppercase font-semibold">
            {scrollPercent < 90 ? "Scroll down to plunge into Z-space" : "Overlook of Sentra convergence"}
          </span>
          <div className="w-[1.5px] h-3.5 border border-slate-800 rounded-full flex items-start justify-center p-[1px]">
            <motion.div 
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-[2px] h-[3.5px] bg-amber-500 rounded-full"
            />
          </div>
        </div>

        {/* Minimal dynamic bottom status telemetry indicators */}
        <div className="absolute bottom-0 left-0 right-0 z-30 px-6 py-[14px] flex flex-row justify-between items-center bg-gradient-to-t from-slate-950 to-transparent border-t border-slate-900/40 text-slate-500 font-mono text-xs tracking-wider uppercase font-semibold">
          <div className="flex items-center gap-1.5 font-black">
            <Layers className="w-3 h-3 text-amber-500 animate-pulse" />
            <span>SENTRA PERSPECTIVE CORE // EN_DEPL_2026</span>
          </div>
          <div className="flex items-center gap-4 font-semibold">
            <span className="hidden sm:inline text-amber-500/80">3D_Z_COORD // MESH_ACTIVE_REGISTRY</span>
            <span>INDEX_NAV: {scrollPercent}%</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// Sub-component rendering individual floating device card with 3D translation & pointer-tilt interaction
function HeroFloatingDeviceCard({
  x,
  y,
  z,
  rotateX,
  rotateY,
  opacity,
  serial,
  title,
  children,
  isStressNode = false
}: {
  x: any;
  y: any;
  z: any;
  rotateX: any;
  rotateY: any;
  opacity: any;
  serial: string;
  title: string;
  children: React.ReactNode;
  isStressNode?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Local micro pointer interactive state
  const [localRotY, setLocalRotY] = useState(0);
  const [localRotX, setLocalRotX] = useState(0);
  const [sheenCoords, setSheenCoords] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const cursorX = e.clientX - rect.left;
    const cursorY = e.clientY - rect.top;

    const normX = (cursorX / width) - 0.5;
    const normY = (cursorY / height) - 0.5;

    // Organic hover tilt tilt up to 18 degrees on hover
    setLocalRotY(normX * 18);
    setLocalRotX(-normY * 18);

    setSheenCoords({
      x: (cursorX / width) * 100,
      y: (cursorY / height) * 100
    });
  };

  const handlePointerLeave = () => {
    setLocalRotY(0);
    setLocalRotX(0);
    setIsHovered(false);
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      style={{
        x,
        y,
        z,
        rotateX,
        rotateY,
        opacity,
        transformStyle: "preserve-3d"
      }}
      className="absolute w-[220px] sm:w-[260px] h-[270px] pointer-events-auto"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerEnter={handlePointerEnter}
        animate={{
          rotateX: localRotX,
          rotateY: localRotY,
          scale: isHovered ? 1.04 : 1
        }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`w-full h-full p-5 rounded-2xl border bg-slate-900/80 backdrop-blur-xl transition-colors duration-300 relative overflow-hidden flex flex-col justify-between ${
          isStressNode
            ? 'border-amber-500/40 shadow-[0_8px_30px_rgba(244,129,32,0.15)] bg-slate-900/90'
            : 'border-slate-800/80 hover:border-amber-500/20 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
        }`}
      >
        {/* Specular fluid polished glass-sheen matrix overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 ease-out z-0"
          style={{
            background: `radial-gradient(circle 140px at ${sheenCoords.x}% ${sheenCoords.y}%, rgba(244, 129, 32, ${isStressNode ? 0.22 : 0.12}) 0%, transparent 70%)`,
            opacity: isHovered ? 1 : 0.45
          }}
        />

        {/* Intricate circuitry blueprint background graph overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.015] z-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(244,129,32,0.2) 1.2px, transparent 1.2px), linear-gradient(90deg, rgba(244,129,32,0.2) 1.2px, transparent 1.2px)',
            backgroundSize: '16px 16px'
          }}
        />

        {/* Card Header with high-fidelity monospace and amber glow pulse status node */}
        <div 
          className="relative z-10 w-full flex justify-between items-start border-b border-white/5 pb-2.5"
          style={{ transform: "translateZ(18px)" }}
        >
          <div className="space-y-0.5 text-left">
            <span className="text-xs font-mono text-slate-500 tracking-wider block font-bold uppercase select-none">
              {serial}
            </span>
            <h3 className="text-xs font-display font-black text-white tracking-wide uppercase select-none">
              {title}
            </h3>
          </div>

          {/* safety-amber pulsing indicator node */}
          <div className="relative flex items-center justify-center shrink-0 w-3 h-3 self-center mt-0.5">
            <span className="absolute w-2 h-2 rounded-full bg-amber-500 opacity-75 animate-ping" />
            <span className="relative w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f48120]" />
          </div>
        </div>

        {/* Main nested blueprint simulation children layer (e.g. sparklines, oscilloscope grid lines) */}
        <div 
          className="relative z-10 flex-1 flex flex-col justify-between"
          style={{ transform: "translateZ(10px)" }}
        >
          {children}
        </div>

      </motion.div>
    </motion.div>
  );
}
