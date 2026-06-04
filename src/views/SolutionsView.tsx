import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Waves, 
  Compass, 
  Database, 
  Globe, 
  Shield, 
  Cpu, 
  CheckCircle2, 
  Zap, 
  ArrowRight, 
  Box, 
  AlertTriangle,
  Layers3,
  Search,
  RefreshCw,
  Clock
} from 'lucide-react';
import { StructuralBlueprint } from '../components/StructuralBlueprint';
import { ThreeScene } from '../components/ThreeScene';
import { TelemetrySandbox } from '../components/TelemetrySandbox';
import { ProductMatrix } from '../components/ProductMatrix';
import { NdtXrayReveal } from '../components/NdtXrayReveal';
import { PageRoute } from '../types';

interface SolutionsViewProps {
  subRoute: 'shm' | 'ndt' | 'bridge-inspection' | 'asset-monitoring' | 'geotechnical' | 'fatigue-assessment' | 'digital-engineering';
  onNavigate: (page: PageRoute) => void;
}

const SHM_DATA = {
  headline: "Structural Health Monitoring Systems",
  corePremise: "Durable sensors that track mechanical strain, real-time vibration, and micro-deflections continuously. We help infrastructure managers and engineers protect historic assets and secure public safety.",
  integrationSystems: [
    {
      id: "wired",
      title: "Heavy-Duty Sensor Integration",
      desc: "Vibe sensors, strain meters, and ground water gauges installed directly on critical bridge sections to collect real-time movement reports automatically.",
      features: ["Static Load Gauges", "Digital Vibration Trackers", "Multi-Span Wire Sensors", "Waterproof Weather Shielding"]
    },
    {
      id: "wireless",
      title: "Encrypted Wireless Gateways",
      desc: "Low-power radio transmitters that broadcast safety readings continuously over miles. This removes the need for dangerous manual inspections and avoids costly project delays.",
      features: ["Secure Network Protection", "Built-In 10 Year Batteries", "Durable Internal Antennas", "Remote Signal Calibration"]
    },
    {
      id: "predictive",
      title: "Predictive Dashboard Analytics",
      desc: "User-friendly analysis dashboard that highlights historic safety baselines, alerts you to potential structural overload, and plans budget-friendly repair schedules.",
      features: ["Long-Term Load Prediction", "Visual Strain Warnings", "Immediate Stability Alarms", "Automated Security Alerts"]
    },
    {
      id: "applications",
      title: "Public Infrastructure Scenarios",
      desc: "Custom deployment setups optimized for complex engineering structures like flyovers, railway bypass tunnels, deep dams, and heavy-use inner-city bridges.",
      features: ["Support Pillar Load Audits", "Water Pressure Dynamics", "High-Speed Girder Stability", "Continuous Movement Reports"]
    }
  ]
};

const SOLUTIONS_CATEGORIES = [
  {
    id: 'shm',
    title: 'Structural Health (SHM)',
    icon: Activity,
    color: '#00f0ff',
    shadowColor: 'rgba(0, 240, 255, 0.4)'
  },
  {
    id: 'ndt',
    title: 'Non-Destructive Testing (NDT)',
    icon: Waves,
    color: '#38bdf8',
    shadowColor: 'rgba(56, 189, 248, 0.4)'
  },
  {
    id: 'bridge-inspection',
    title: 'Bridge Inspection',
    icon: Compass,
    color: '#0ea5e9',
    shadowColor: 'rgba(14, 165, 233, 0.4)'
  },
  {
    id: 'asset-monitoring',
    title: 'Asset Monitoring',
    icon: Database,
    color: '#00ffc2',
    shadowColor: 'rgba(0, 255, 194, 0.4)'
  },
  {
    id: 'geotechnical',
    title: 'Geotechnical & Soil',
    icon: Globe,
    color: '#a855f7',
    shadowColor: 'rgba(168, 85, 247, 0.4)'
  },
  {
    id: 'fatigue-assessment',
    title: 'Fatigue Assessment',
    icon: Shield,
    color: '#ffb700',
    shadowColor: 'rgba(255, 183, 0, 0.4)'
  },
  {
    id: 'digital-engineering',
    title: 'Digital Engineering / BIM',
    icon: Cpu,
    color: '#ec4899',
    shadowColor: 'rgba(236, 72, 153, 0.4)'
  }
];

export function SolutionsView({ subRoute, onNavigate }: SolutionsViewProps) {
  // Page 2 State: SHM active system
  const [activeShmSystem, setActiveShmSystem] = useState('wired');
  const [activeTab, setActiveTab2] = useState<'edge' | 'wireless' | 'comm' | 'wired'>('edge');
  const [selectedProduct, setSelectedProduct] = useState('Vibrating Wire RCR');

  // Page 3 State: NDT Scan simulation
  const [ndtScanDepth, setNdtScanDepth] = useState<number | null>(null);
  const [isNdtScanning, setIsNdtScanning] = useState(false);
  const [scanTarget, setScanTarget] = useState<'concrete-girder' | 'metallic-hinge' | 'foundation-pile'>('concrete-girder');

  // Page 4 State: Bridge Inspection Sonar echo values
  const [inspectionTarget, setInspectionTarget] = useState<'deck' | 'pier' | 'abutment'>('pier');
  const [activeCameraFeed, setActiveCameraFeed] = useState<'thermal' | 'regular' | 'sonar'>('sonar');

  // Page 5 State: Asset active zone
  const [selectedZone, setSelectedZone] = useState<'north-corridor' | 'delta-span' | 'metropolitan-viaduct'>('north-corridor');

  // Page 6 State: Geotechnical strata load sliders
  const [geotechStrataType, setGeotechStrataType] = useState<'clay' | 'silt' | 'bedrock'>('clay');
  const [porePressureValue, setPorePressureValue] = useState(62); // percentage

  // Page 7 State: Fatigue calculation state
  const [fatigueCycles, setFatigueCycles] = useState(720000);
  const [fatigueFactor, setFatigueFactor] = useState(1.4);

  useEffect(() => {
    if (activeTab === 'edge') setSelectedProduct('Vibrating Wire RCR');
    else if (activeTab === 'wireless') setSelectedProduct('Tiltmeter');
    else if (activeTab === 'comm') setSelectedProduct('Gateway');
    else setSelectedProduct('Accelerometer');
  }, [activeTab]);

  // NDT Scanning Simulation
  const triggerNdtScan = () => {
    setIsNdtScanning(true);
    setNdtScanDepth(null);
    setTimeout(() => {
      setIsNdtScanning(false);
      // Generate some simulated scanning readings
      const baseDepth = scanTarget === 'concrete-girder' ? 420 : scanTarget === 'metallic-hinge' ? 120 : 1550;
      setNdtScanDepth(baseDepth + Math.floor(Math.random() * 40));
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-4 space-y-16">
      
      {/* Immersive Solutions Category HUD Switcher */}
      <div className="bg-slate-950/40 backdrop-blur-md border border-slate-900 rounded-[2rem] p-5 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative z-30">
        <div className="mb-4 px-2 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b border-white/5 pb-3">
          <span className="text-[11px] font-mono tracking-[0.3em] text-slate-400 font-extrabold uppercase">
            Solutions Module Registry // Direct Access Gateway
          </span>
          <span className="text-xs font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded font-bold uppercase w-fit">
            Active Layer: {subRoute.replace('-', ' ')}
          </span>
        </div>
        
        <div className="flex flex-row gap-3 overflow-x-auto no-scrollbar pb-1">
          {SOLUTIONS_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = subRoute === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onNavigate(`solutions/${cat.id}` as PageRoute)}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl border font-mono text-xs md:text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 focus:outline-none ${
                  isSelected 
                    ? 'bg-slate-900/60 border-white/10 text-white font-extrabold shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] font-black' 
                    : 'bg-transparent border-transparent text-slate-500 hover:text-slate-300 hover:border-white/5'
                }`}
              >
                {/* Visual Icon with hover & active subtle scale/glow animation */}
                <motion.div
                  className="w-8 h-8 rounded-xl flex items-center justify-center border transition-all"
                  style={{
                    backgroundColor: isSelected ? `${cat.color}15` : 'rgba(255,255,255,0.02)',
                    borderColor: isSelected ? `${cat.color}30` : 'rgba(255,255,255,0.05)',
                    color: isSelected ? cat.color : 'inherit',
                  }}
                  animate={{
                    scale: isSelected ? 1.05 : 1,
                    // Active glow state
                    boxShadow: isSelected ? `0 0 15px ${cat.shadowColor}` : 'none',
                  }}
                  whileHover={{
                    scale: 1.15,
                    color: cat.color,
                    backgroundColor: `${cat.color}20`,
                    borderColor: `${cat.color}45`,
                    boxShadow: `0 0 20px ${cat.shadowColor}`,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 15
                  }}
                >
                  <Icon className="w-4 h-4" />
                </motion.div>
                
                <span className={`transition-colors duration-250 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-amber-500'}`}>
                  {cat.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------- */}
      {/* 1. STRUCTURAL HEALTH MONITORING (SHM)      */}
      {/* ------------------------------------------- */}
      {subRoute === 'shm' && (
        <div className="space-y-24">
          
          {/* Header */}
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse shrink-0" />
              <span className="text-[#00f0ff] font-mono text-xs tracking-[0.2em] uppercase font-black">
                ACTIVE CIVIL ENGINEERING SYSTEMS // SHM
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              {SHM_DATA.headline}
            </h1>
            <p className="text-lg sm:text-xl text-slate-350 leading-relaxed font-sans font-light tracking-wide border-l-2 border-[#00f0ff]/30 pl-6">
              {SHM_DATA.corePremise}
            </p>
          </div>

          {/* Blueprint Node Interactive Overlay */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <span className="text-[#00ffc2] font-mono text-xs uppercase tracking-widest font-black block">
                  Interactive Spatial Hotspot Mapping
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">
                  Structural Node Overview
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
                  Our live interactive models overlay load sensors, tilt gauges, and wireless transmitters on real physical coordinates. Click on any hotspot to inspect its structural safety purpose.
                </p>
              </div>

              <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl space-y-3">
                <div className="flex gap-3 items-center">
                  <span className="p-1.5 bg-[#00f0ff]/10 border border-[#00f0ff]/20 rounded-lg text-[#00f0ff]">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-mono text-white/90 font-bold uppercase tracking-wide">
                    Live Telemetry Feeds Verified
                  </span>
                </div>
                <p className="text-sm text-slate-400 font-mono leading-relaxed normal-case font-light">
                  Our active sensor networks stream structural shifts from bridge decks, support towers, and deep pillars instantly to our secure data pipeline.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StructuralBlueprint />
            </div>
          </div>

          {/* Core Data Collection Layers Tab Bar */}
          <div className="space-y-12">
            <div className="text-center space-y-3">
              <span className="text-brand-teal font-mono text-xs tracking-[0.4em] uppercase font-bold text-[#00ffc2]">
                SYSTEMS ARCHITECTURE
              </span>
              <h3 className="text-2xl md:text-3xl font-black font-display text-white uppercase tracking-tight">
                END-TO-END DATA COLLECT LAYERS
              </h3>
            </div>

            {/* Selector */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {SHM_DATA.integrationSystems.map((sys) => (
                <button
                  key={sys.id}
                  onClick={() => setActiveShmSystem(sys.id)}
                  className={`px-5 py-3 rounded-xl text-xs font-mono uppercase tracking-wider transition-all focus:outline-none cursor-pointer border ${
                    activeShmSystem === sys.id
                      ? 'bg-[#00ffc2] text-black font-extrabold border-[#00ffc2] shadow-[0_0_15px_rgba(0,255,194,0.3)]'
                      : 'bg-white/5 text-white/40 border-white/10 hover:border-white/20'
                  }`}
                >
                  {sys.title}
                </button>
              ))}
            </div>

            {/* active tab panel */}
            <div className="glass-panel p-6 md:p-10 rounded-3xl border border-white/5 bg-[#05080e]/95 relative overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.85)] max-w-5xl mx-auto">
              <div className="absolute top-0 right-0 p-4 font-mono text-xs text-white/15 uppercase font-bold">
                REF_INDEX: [0{SHM_DATA.integrationSystems.findIndex(s=>s.id === activeShmSystem)+1}]
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-mono text-[#00f0ff] uppercase tracking-widest block font-bold">
                    Technical Layer Overview
                  </span>
                  <h4 className="text-2xl font-display font-extrabold text-white uppercase tracking-tight">
                    {SHM_DATA.integrationSystems.find(s=>s.id === activeShmSystem)?.title}
                  </h4>
                  <p className="text-xs md:text-sm text-white/50 leading-relaxed font-sans font-light">
                    {SHM_DATA.integrationSystems.find(s=>s.id === activeShmSystem)?.desc}
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-mono text-white/25 uppercase tracking-widest block font-bold">
                    Engineered Capabilities Catalog
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SHM_DATA.integrationSystems.find(s=>s.id === activeShmSystem)?.features.map((feat) => (
                      <div key={feat} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]" />
                        <span className="text-xs font-mono text-white/60 uppercase">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Products 3D integration */}
          <div className="pt-6">
            <div className="mb-12 text-center space-y-3">
              <span className="text-[#00f0ff] font-mono text-xs tracking-[0.4em] uppercase font-bold">HARDWARE SYSTEM NODES</span>
              <h3 className="text-2xl md:text-3xl font-extrabold font-display uppercase tracking-tight">SENSING DEVICES CATALOG</h3>
            </div>
            <ProductMatrix />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-[1px] bg-brand-teal" />
                  <span className="text-brand-teal font-mono text-xs uppercase tracking-[0.3em] font-bold">HARDWARE SIMULATOR</span>
                </div>
                <h2 className="text-4xl font-black font-display text-white uppercase leading-none">
                  Node<span className="text-brand-teal text-[#00ffc2]">.</span>Hub
                </h2>
                <p className="text-xs md:text-sm text-white/40 leading-relaxed font-sans font-light max-w-lg">
                  Integrate precise waves directly inside physical structural elements. Choose a telemetry category below to test simulated backhaul signals.
                </p>
              </div>

              {/* category selects */}
              <div className="flex flex-wrap gap-2">
                {['edge', 'wireless', 'comm', 'wired'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab2(tab as any)}
                    className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-widest transition-all focus:outline-none cursor-pointer border ${
                      activeTab === tab 
                        ? 'bg-[#00ffc2] text-black font-black border-[#00ffc2] shadow-[0_0_15px_rgba(0,255,194,0.3)]' 
                        : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Specific specs lists */}
              <div className="glass-panel p-5 rounded-2xl border-white/5 bg-[#05080c]/30">
                <div className="grid grid-cols-2 gap-3">
                  {['Vibrating Wire RCR', 'Digital Data Logger', 'Analog Data Logger', 'Piconode Data Logger', 'Tiltmeter', 'Event Detection', 'Vibration Meter', 'Laser Tiltmeter', 'GNSS Meter', 'Gateway', 'Repeater', 'Thread'].filter(prod => {
                    if (activeTab === 'edge') return ['Vibrating Wire RCR', 'Digital Data Logger', 'Analog Data Logger', 'Piconode Data Logger'].includes(prod);
                    if (activeTab === 'wireless') return ['Tiltmeter', 'Event Detection', 'Vibration Meter', 'Laser Tiltmeter', 'GNSS Meter'].includes(prod);
                    if (activeTab === 'comm') return ['Gateway', 'Repeater', 'Thread'].includes(prod);
                    return ['Vibration Meter', 'Vibrating Wire RCR'].includes(prod) === false;
                  }).map((product) => (
                    <button
                      key={product}
                      onClick={() => setSelectedProduct(product)}
                      className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all font-mono focus:outline-none cursor-pointer ${
                        selectedProduct === product 
                          ? 'bg-brand-teal/10 border-brand-teal/40' 
                          : 'bg-transparent border-white/5 hover:border-white/15'
                      }`}
                    >
                      <span className={`text-xs font-bold uppercase block mb-1 ${selectedProduct === product ? 'text-[#00ffc2]' : 'text-white/60'}`}>
                        {product}
                      </span>
                      <span className="text-[11px] text-white/20">CALIBRATED_NODE</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3D Scene representing actual selected hardware node */}
            <div className="lg:col-span-6 relative aspect-square max-w-lg mx-auto w-full">
              <div className="absolute inset-0 bg-[#00ffc2]/3 rounded-full blur-[100px] pointer-events-none" />
              <div className="relative h-full w-full glass-panel border border-white/10 rounded-[2rem] overflow-hidden flex flex-col justify-between p-6">
                <div className="flex-1 min-h-[200px] relative max-h-[250px]">
                  <ThreeScene model={selectedProduct} />
                </div>
                
                <div className="border-t border-white/5 pt-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-[#00ffc2]/10 border border-[#00ffc2]/20 rounded-lg text-[#00ffc2]">
                      <Box className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-lg font-display font-extrabold text-white uppercase block leading-none">{selectedProduct}</span>
                      <span className="text-xs font-mono text-[#00ffc2] uppercase tracking-widest mt-1 block">Telemetry_Model_Ref: STD_IOT_NODE</span>
                    </div>
                  </div>
                  <TelemetrySandbox selectedProduct={selectedProduct} />
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 2. ADVANCED NON-DESTRUCTIVE TESTING (NDT)   */}
      {/* ------------------------------------------- */}
      {subRoute === 'ndt' && (
        <div className="space-y-16">
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-sky-450 shrink-0" />
              <span className="text-sky-400 font-mono text-xs tracking-[0.2em] uppercase font-black">
                Advanced Safety Diagnostics // NDT
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              Non-Destructive Safety Diagnostics
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 pl-6 border-l-2 border-sky-400/30 font-sans font-light leading-relaxed">
              We inspect the internal steel reinforcement and concrete core of bridges, pillars, and foundations without drilling, scratching, or damaging the physical material.
            </p>
          </div>

          {/* Interactive X-Ray Scan-to-CAD Hero Reveal Space */}
          <NdtXrayReveal onNavigate={onNavigate} />

          {/* Interactive scanner representation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block font-bold">Scanning Configurations</span>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">Surface Scanning Mode</h3>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-mono text-slate-400 tracking-widest block font-bold uppercase">Select Diagnostic Target</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'concrete-girder', name: 'Deep Concrete Scan', freq: "1.2 GHz" },
                      { id: 'metallic-hinge', name: 'Metal Connection Scan', freq: "4.5 MHz" },
                      { id: 'foundation-pile', name: 'Foundation Pile Scan', freq: "400 MHz" }
                    ].map(target => (
                      <button
                        key={target.id}
                        onClick={() => { setScanTarget(target.id as any); setNdtScanDepth(null); }}
                        className={`p-4 rounded-xl border text-left font-mono focus:outline-none cursor-pointer ${
                          scanTarget === target.id ? 'bg-sky-400/10 border-sky-400/40 text-sky-300' : 'bg-transparent border-white/5 text-white/60 hover:border-white/10'
                        }`}
                      >
                        <span className="text-xs font-bold block uppercase">{target.name}</span>
                        <span className="text-[8.5px] text-white/30 block mt-1">FREQ: {target.freq}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 border border-white/5 bg-[#05080f]/80 rounded-2xl space-y-3">
                  <span className="text-xs font-mono text-sky-400 uppercase font-black block">Selected Testing Method</span>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
                    {scanTarget === 'concrete-girder' && 'We use ground-penetrating radar to locate internal reinforcement steel rebar placement, identify hidden voids, and measure concrete core density accurately.'}
                    {scanTarget === 'metallic-hinge' && 'Our team emits ultra-safe sound waves into complex metal connections to detect microscopic metal fatigue cracks, corrosion, and structural joint misalignments early.'}
                    {scanTarget === 'foundation-pile' && 'We inspect the load durability and physical length of deep underground concrete pillars using raw acoustic rebound signals.'}
                  </p>
                </div>
              </div>

              <button
                onClick={triggerNdtScan}
                disabled={isNdtScanning}
                className="w-full py-4 bg-sky-500 hover:bg-sky-400 text-black font-mono font-extrabold uppercase tracking-widest text-xs rounded-xl transition-all h-13 shadow-[0_0_20px_rgba(56,189,248,0.25)] flex items-center justify-center gap-2 cursor-pointer"
              >
                {isNdtScanning ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Scanning Surface Now...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5" />
                    <span>Start Diagnostics Scan</span>
                  </>
                )}
              </button>
            </div>

            {/* Scan Simulation display terminal */}
            <div className="lg:col-span-7 p-6 glass-panel border border-white/10 rounded-[2rem] bg-black/40 min-h-[360px] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 font-mono text-xs text-white/20 uppercase font-bold">PULSE RECTIFICATION MONITOR</div>
              
              <div className="space-y-2">
                <span className="text-xs font-mono text-sky-400 uppercase tracking-widest font-black block">RF WAVE REPRESENTATION</span>
                <span className="text-xl font-display font-medium text-white uppercase tracking-tight block">WAVEFORM INTERCEPT</span>
              </div>

              {/* Dynamic simulated waveform scan lines */}
              <div className="flex-1 min-h-[180px] flex items-center justify-center relative bg-[#040608] rounded-xl my-4 border border-white/5 overflow-hidden">
                {isNdtScanning ? (
                  <div className="space-y-4 text-center">
                    <div className="flex justify-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <motion.div
                          key={idx}
                          className="w-1.5 h-12 bg-sky-400 rounded-full"
                          animate={{ height: [20, 90, 20] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: idx * 0.1 }}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-sky-400 tracking-widest block animate-pulse">TRANSMITTING ACOUSTIC ARRAY</span>
                  </div>
                ) : ndtScanDepth !== null ? (
                  <div className="w-full h-full p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-center bg-sky-950/20 border border-sky-400/10 p-3 rounded-lg">
                      <div className="space-y-0.5">
                        <span className="text-xs font-mono text-sky-400 block font-bold">CALCULATED SURFACE ECHO DEPTH</span>
                        <span className="text-xl font-mono text-white tracking-tight block font-extrabold">{ndtScanDepth} mm</span>
                      </div>
                      <span className="text-xs font-mono bg-[#00ffc2]/10 text-[#00ffc2] border border-[#00ffc2]/20 px-2 py-1 rounded">MATCH VERIFIED</span>
                    </div>

                    {/* Simulated SVG Graph displaying structural density hyperbola */}
                    <div className="h-28 w-full flex items-end justify-between relative mt-4">
                      <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 400 120">
                        {/* Rebar circle overlays */}
                        <circle cx="80" cy="50" r="10" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" />
                        <line x1="80" y1="50" x2="80" y2="120" stroke="rgba(56, 189, 248, 0.2)" strokeDasharray="3 3" />
                        <circle cx="200" cy="60" r="10" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" />
                        <line x1="200" y1="60" x2="200" y2="120" stroke="rgba(56, 189, 248, 0.2)" strokeDasharray="3 3" />
                        <circle cx="320" cy="50" r="10" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" />
                        <line x1="320" y1="50" x2="320" y2="120" stroke="rgba(56, 189, 248, 0.2)" strokeDasharray="3 3" />
                        
                        {/* Scanning signal wave lines mapping concrete aggregate curve */}
                        <path d="M 0 40 Q 80 50 160 30 T 320 50 T 400 40" fill="none" stroke="#38bdf8" strokeWidth="2" />
                      </svg>
                    </div>

                    <div className="flex justify-between text-xs font-mono text-white/30 pt-2 border-t border-white/5">
                      <span>RADAR HYPERBOLA INDEX: SECURE</span>
                      <span>MAX REFRACTIVE COEFFICIENT: 0.88</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-4">
                    <span className="text-xs font-mono text-white/30 block tracking-wide uppercase">DETERMINISTIC DIAGNOSTICS OFFLINE</span>
                    <span className="text-xs font-mono text-white/20 block mt-1 leading-normal uppercase">TRIGGER SURFACE SCAN PROBE TO START RAW WAVEFORM PARSING IN CURRENT TIER</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-white/25">
                <span>SYSTEM REGISTRATION: AP_NDT_BOARD</span>
                <span>ENC DATA ENVELOPE SHIELD: SECURE</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 3. BRIDGE INSPECTION                       */}
      {/* ------------------------------------------- */}
      {subRoute === 'bridge-inspection' && (
        <div className="space-y-16">
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
              <span className="text-cyan-400 font-mono text-xs tracking-[0.2em] uppercase font-black">
                Visual Bridge Inspections
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              Aerial Drone & Underwater Submarine Inspections
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 pl-6 border-l-2 border-cyan-400/30 font-sans font-light leading-relaxed">
              We deploy remote-controlled aerial drones and underwater submarines equipped with thermal cameras and sonar systems. This lets us inspect difficult concrete pillars above water and deep bridge foundations below the surface safely.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            {/* Left selector */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block font-bold">Multispectral Feeds</span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">Camera Feeds</h3>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono text-slate-400 tracking-widest block font-bold uppercase">Select Camera Stream</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'thermal', label: 'Thermal View' },
                    { id: 'regular', label: 'HD Visual View' },
                    { id: 'sonar', label: 'Underwater Sonar' }
                  ].map(feed => (
                    <button
                      key={feed.id}
                      onClick={() => setActiveCameraFeed(feed.id as any)}
                      className={`p-4 text-xs rounded-xl border font-mono font-bold transition-all uppercase focus:outline-none cursor-pointer ${
                        activeCameraFeed === feed.id ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300' : 'bg-transparent border-white/5 text-white/40 hover:border-white/10'
                      }`}
                    >
                      {feed.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 border border-white/5 bg-[#05080f]/90 rounded-2xl space-y-3">
                <span className="text-xs font-mono text-cyan-400 uppercase font-bold block">Current Inspection Focus: {inspectionTarget.toUpperCase()}</span>
                <div className="flex gap-2">
                  {['deck', 'pier', 'abutment'].map(tgt => (
                    <button
                      key={tgt}
                      onClick={() => setInspectionTarget(tgt as any)}
                      className={`px-4 py-2 text-xs font-mono uppercase tracking-widest rounded border focus:outline-none cursor-pointer ${
                        inspectionTarget === tgt ? 'bg-cyan-400 text-black font-black border-cyan-400' : 'bg-white/5 border-white/10 text-white/50 hover:border-white/15'
                      }`}
                    >
                      {tgt}
                    </button>
                  ))}
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light pt-2">
                  {inspectionTarget === 'deck' && 'We inspect the bridge road deck for surface wearing, expansion joint alignment, fracture depth, and structural shifts.'}
                  {inspectionTarget === 'pier' && 'Our equipment scans vertical support pillars and towers, mapping high-elevation rust, cracks, and pressure loads.'}
                  {inspectionTarget === 'abutment' && 'We inspect supporting soil walls and side anchors for backpressure, land shifts, or soil displacement risks.'}
                </p>
              </div>
            </div>

            {/* Simulated Live View screen */}
            <div className="lg:col-span-7 glass-panel p-6 border border-white/10 rounded-[2rem] bg-black/50 flex flex-col justify-between relative overflow-hidden min-h-[360px]">
              <div className="absolute top-0 right-0 p-4 font-mono text-xs text-white/20 uppercase font-bold">LIVE HD MONITOR</div>

              <div className="flex-1 rounded-xl bg-slate-950 border border-white/5 relative overflow-hidden flex items-center justify-center my-3 min-h-[180px]">
                {/* Simulated grid camera noise overlays */}
                <div className="absolute inset-0 bg-cyan-950/10 pointer-events-none opacity-50 z-10" />
                
                {activeCameraFeed === 'thermal' && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-yellow-700/40 via-purple-900/40 to-cyan-800/40 flex flex-col justify-between p-4 z-0">
                    <span className="text-xs font-mono text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded w-fit">FLIR THERMAL ACTIVE</span>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full border border-yellow-500 animate-pulse mx-auto opacity-30 flex items-center justify-center animate-pulse">
                        <span className="text-xs font-mono text-yellow-500 font-bold">22.4°C</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-white/40">TARGET THERMOGRAM STABLE</span>
                  </div>
                )}

                {activeCameraFeed === 'regular' && (
                  <div className="absolute inset-0 bg-zinc-900/50 flex flex-col justify-between p-4 z-0">
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded w-fit">HD VIDEO CALIBRATED</span>
                    <div className="text-center select-none">
                      <span className="text-sm text-white/40 font-mono tracking-widest block font-black">CAMERA CROSSHAIR STABLE</span>
                    </div>
                    <span className="text-xs font-mono text-white/40">GRID RESOLUTION OK</span>
                  </div>
                )}

                {activeCameraFeed === 'sonar' && (
                  <div className="absolute inset-0 bg-[#02050b] flex flex-col justify-between p-4 z-0">
                    <span className="text-xs font-mono text-[#00ffc2] bg-[#00ffc2]/10 border border-[#00ffc2]/20 px-2 py-0.5 rounded w-fit">SUBMARINE SONAR ACTIVE</span>
                    <div className="w-full flex justify-center py-2 h-20">
                      {/* Custom echo curves */}
                      <svg className="h-full overflow-visible" viewBox="0 0 300 80">
                        <path d="M10 40 Q75 10 150 40 T290 40" fill="none" stroke="#00ffc2" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
                      </svg>
                    </div>
                    <span className="text-xs font-mono text-[#00ffc2]">SONAR PILLAR RECON ACTIVE</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-white/20 border-t border-white/5 pt-3.5">
                <span>SOURCE: OUTDOOR STREAMING LINK</span>
                <span>CONNECTED VIA DATA HIGHWAY</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 4. ASSET MONITORING                        */}
      {/* ------------------------------------------- */}
      {subRoute === 'asset-monitoring' && (
        <div className="space-y-16">
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-emerald-450 font-mono text-xs tracking-[0.2em] uppercase font-black">
                Large-Scale Asset Networks
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              City-Scale Infrastructure Safety Networks
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 pl-6 border-l-2 border-emerald-400/30 font-sans font-light leading-relaxed">
              We link multiple bridges, highways, and tunnels into a single central dashboard. This gives public departments and operators a real-time safety rating of their entire structural inventory.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono text-[#00ffc2] uppercase tracking-widest block font-bold">Live Inventory</span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">Active Monitoring Areas</h3>
              </div>

              <div className="space-y-2">
                {[
                  { id: 'north-corridor', label: "Northern Rail Corridor" },
                  { id: 'delta-span', label: "Western Highway Flyover" },
                  { id: 'metropolitan-viaduct', label: "Southern Metro Bypass" }
                ].map(zone => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone.id as any)}
                    className={`w-full text-left p-4 rounded-xl border font-mono tracking-wide focus:outline-none cursor-pointer transition-all ${
                      selectedZone === zone.id ? 'bg-emerald-400/10 border-emerald-400/40 text-[#00ffc2]' : 'bg-transparent border-white/5 text-white/50 hover:border-white/10'
                    }`}
                  >
                    <span className="text-xs font-bold block uppercase">{zone.label}</span>
                    <span className="text-[8.5px] text-white/20 block mt-1 uppercase">Connected Sensors Operating Normally</span>
                  </button>
                ))}
              </div>

              <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl text-sm sm:text-base text-slate-350 leading-relaxed font-sans font-light">
                {selectedZone === 'north-corridor' && 'The Northern Rail Bridge is monitored by 14 wireless tilt sensors that send stability reports every 15 minutes.'}
                {selectedZone === 'delta-span' && 'The Western Highway Flyover is fitted with 36 strain-monitoring gauges measuring vehicle weight and temperature changes.'}
                {selectedZone === 'metropolitan-viaduct' && 'Southern Metro Bypass structures use embedded concrete stress gauges to verify daily safety guidelines.'}
              </div>
            </div>

            {/* Core Telemetry Display Grid */}
            <div className="lg:col-span-7 p-6 glass-panel border border-white/10 rounded-[2rem] bg-black/40 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#00ffc2] uppercase tracking-widest font-black block">Operations Dashboard</span>
                <span className="text-lg font-display font-medium text-white uppercase block">Active Sensor Fleet Status</span>
              </div>

              {/* Grid representation mapping nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-5">
                {[
                  { label: "Wifi Gateways", status: "STABLE", uptime: "100%" },
                  { label: "Tilt Sensors", status: "STABLE", uptime: "99.98%" },
                  { label: "Vibe Meters", status: "ACTIVE", uptime: "100%" },
                  { label: "Data Loggers", status: "ONLINE", uptime: "99.99%" }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[#05080f]/80 border border-white/5 rounded-xl text-center space-y-1">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">{item.label}</span>
                    <span className="text-sm font-mono text-[#00ffc2] font-black block">{item.status}</span>
                    <span className="text-[10px] font-mono text-white/40 block">UPTIME: {item.uptime}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-white/25 pt-3.5 border-t border-white/5">
                <span>SYSTEM STATUS: FLEET SECURE</span>
                <span>NETWORK COHESION: SECURE</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 5. GEOTECHNICAL MONITORING                 */}
      {/* ------------------------------------------- */}
      {subRoute === 'geotechnical' && (
        <div className="space-y-16">
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
              <span className="text-purple-400 font-mono text-xs tracking-[0.2em] uppercase font-black">
                Subsoil & Ground Diagnostics
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              Soil Stability & Rock Pressure Analysis
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 pl-6 border-l-2 border-purple-400/30 font-sans font-light leading-relaxed">
              We track soil movement, rock shifting, and underground water pressure near bridge foundations to prevent landslides, foundation sinking, or soil erosion risks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block font-bold">Ground Strata Calibration</span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">Strata Anchor Values</h3>
              </div>

              <div className="space-y-4">
                <span className="text-xs font-mono text-slate-400 block uppercase tracking-[0.1em] font-black">Adjust Soil Composition</span>
                <div className="flex bg-[#040608]/80 border border-white/5 p-1.5 rounded-xl">
                  {['clay', 'silt', 'bedrock'].map(st => (
                    <button
                      key={st}
                      onClick={() => setGeotechStrataType(st as any)}
                      className={`flex-1 text-center py-3 text-xs rounded-lg font-mono uppercase focus:outline-none cursor-pointer ${
                        geotechStrataType === st ? 'bg-purple-500 text-black font-extrabold' : 'text-white/40 hover:text-white/70'
                      }`}
                    >
                      {st === 'clay' ? 'Clay Soil' : st === 'silt' ? 'Soft Silt' : 'Hard Bedrock'}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>UNDERGROUND WATER PRESSURE</span>
                    <span className="text-purple-400 font-bold">{porePressureValue} kPa</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={porePressureValue}
                    onChange={(e) => setPorePressureValue(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <span className="text-xs font-mono text-white/30 uppercase block leading-normal">Slide to adjust water pressure on subterrain soils</span>
                </div>
              </div>

              <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl text-sm sm:text-base text-slate-350 leading-relaxed font-sans font-light">
                {geotechStrataType === 'clay' && 'Clay soil aggregates absorb water pressure. Higher water weight raises risk of slow foundation shifting.'}
                {geotechStrataType === 'silt' && 'Soft silt aggregates can shift under seismic tremor stress. Our sensors detect movements as small as 0.2mm.'}
                {geotechStrataType === 'bedrock' && 'Rocky bedrock provides dense supportive limits. We track anchorage anchors directly inside bedrock.'}
              </div>
            </div>

            {/* Geological Displacement graphic */}
            <div className="lg:col-span-7 p-6 glass-panel border border-white/10 rounded-[2rem] bg-black/40 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-2">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-black block">Subsoil Stress Metrics</span>
                <span className="text-lg font-display font-medium text-white uppercase block">Movement & Shifting Correlator</span>
              </div>

              {/* Visual Soil Strata Columns */}
              <div className="flex-1 min-h-[160px] flex items-stretch gap-2.5 my-4 bg-slate-950 p-4 rounded-xl border border-white/5 relative">
                <div className="absolute top-2 right-2 p-1.5 bg-purple-950/20 rounded border border-purple-500/10 text-xs font-mono text-purple-400">
                  Safety Limit: 2mm Max Shift
                </div>

                <div className="flex-1 flex flex-col justify-between p-3.5 rounded bg-purple-900/10 border border-purple-500/10 relative">
                  <span className="text-xs font-mono text-slate-400">Upper Soil Shifting Range</span>
                  <div className="h-2.5 w-full bg-purple-500/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-purple-500" 
                      style={{ width: `${porePressureValue}%` }} 
                      transition={{ type: 'spring' }}
                    />
                  </div>
                  <span className="text-xs font-mono text-purple-400 font-bold">Sensing Status: Stable</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-white/20 pt-3.5 border-t border-white/5">
                <span>FOUNDATION SAFETY: VERIFIED</span>
                <span>SECURE SOIL SIGNALS ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 6. FATIGUE ASSESSMENT                      */}
      {/* ------------------------------------------- */}
      {subRoute === 'fatigue-assessment' && (
        <div className="space-y-16">
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#ffb700] shrink-0" />
              <span className="text-[#ffb700] font-mono text-xs tracking-[0.2em] uppercase font-black">
                Lifespan & Fatigue Estimates
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              Structural Stress & Lifespan Estimator
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 pl-6 border-l-2 border-[#ffb700]/30 font-sans font-light leading-relaxed">
              We analyze vehicle weight patterns, cumulative load stress, and micro-vibrations to estimate critical crack development risks and calculate remaining operational lifespan years.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#ffb700] uppercase tracking-widest block font-bold">Calibration Settings</span>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight">Simulate Structural Loads</h3>
                </div>

                <div className="space-y-4 p-6 bg-[#05080f]/90 border border-white/5 rounded-2xl">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-slate-400">
                      <span>Traffic Load Weight Level</span>
                      <span className="text-[#ffb700] font-bold">{fatigueFactor}x</span>
                    </div>
                    <div className="flex gap-2">
                      {[1.0, 1.4, 1.8].map((f) => (
                        <button
                          key={f}
                          onClick={() => setFatigueFactor(f)}
                          className={`flex-1 text-xs font-mono py-2.5 rounded border focus:outline-none cursor-pointer ${
                            fatigueFactor === f ? 'bg-[#ffb700] text-black font-extrabold border-[#ffb700]' : 'bg-white/5 border-white/10 text-white/50 hover:border-white/15'
                          }`}
                        >
                          {f === 1.0 ? 'Standard Traffic' : f === 1.4 ? 'Heavy Trucks' : 'Overloaded Traffic'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-4 border-t border-white/5">
                    <div className="flex justify-between text-xs font-mono text-slate-400">
                      <span>Simulated Annual Vehicle Crossings</span>
                      <span className="text-white font-extrabold">{fatigueCycles.toLocaleString()}</span>
                    </div>
                    <div className="flex gap-1.5">
                      {[100000, 500000, 1000000].map((c) => (
                        <button
                          key={c}
                          onClick={() => setFatigueCycles(c)}
                          className={`flex-1 text-xs font-mono py-2 rounded border focus:outline-none cursor-pointer ${
                            fatigueCycles === c ? 'bg-[#ffb700]/10 border-[#ffb700]/30 text-[#ffb700]' : 'bg-transparent border-white/5 text-white/40 hover:border-white/10'
                          }`}
                        >
                          {c === 100000 ? '100k Crossings' : c === 500000 ? '500k Crossings' : '1M Crossings'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white/[0.01] border border-white/5 rounded-xl text-sm text-slate-400 leading-relaxed font-sans font-light">
                  We measure stress peaks and vehicle count patterns to estimate structural longevity models accurately.
                </div>
              </div>

              <div className="p-4 bg-[#ffb700]/10 border border-[#ffb700]/15 rounded-xl flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-[#ffb700] shrink-0" />
                <span className="text-sm font-mono text-[#ffb700] uppercase font-bold leading-normal">
                  All safety readings are currently verified and fully stable.
                </span>
              </div>
            </div>

            {/* Fatigue Calculator display */}
            <div className="lg:col-span-7 p-6 glass-panel border border-white/10 rounded-[2rem] bg-black/40 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#ffb700] uppercase tracking-widest font-black block">Longevity Predictions</span>
                <span className="text-lg font-display font-medium text-white uppercase block">Estimated Bridge Lifespan</span>
              </div>

              {/* Central Lifespan visual count */}
              <div className="flex-1 flex flex-col justify-center items-center my-4 bg-slate-950 p-6 rounded-xl border border-white/5 space-y-3">
                <span className="text-xs font-mono text-slate-400 tracking-widest uppercase block font-bold text-center">Predicted Safe Operating Years</span>
                
                <h2 className="text-5xl font-mono text-[#ffb700] font-black tracking-tighter sm:text-6xl">
                  {Math.max(12, 50 - Math.round(fatigueCycles * 0.00003 * fatigueFactor))} Years
                </h2>

                <div className="text-center font-mono text-xs text-[#00ffc2] bg-[#00ffc2]/5 border border-[#00ffc2]/10 px-3 py-1 rounded font-bold">
                  SAFETY MODEL AUDITED
                </div>
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-slate-500 pt-3.5 border-t border-white/5">
                <span>MODEL ASSUMPTION: STANDARDIZED B2B RATING</span>
                <span>DATA TRUST INTEGRITY METRIC PASSED</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* ------------------------------------------- */}
      {/* 7. DIGITAL ENGINEERING                     */}
      {/* ------------------------------------------- */}
      {subRoute === 'digital-engineering' && (
        <div className="space-y-16">
          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-400 shrink-0" />
              <span className="text-pink-400 font-mono text-xs tracking-[0.2em] uppercase font-black">
                Digital Modeling & BIM Twins
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline">
              BIM Digital Twins & Reality Capture
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 pl-6 border-l-2 border-pink-400/30 font-sans font-light leading-relaxed">
              We convert laser scans, aerial photogrammetry, and drone photos into full 3D Autodesk Revit models. This creates a highly accurate, interactive digital copy of your physical bridge or highway infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-6">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-white/[0.01] p-6 border border-white/5 rounded-2xl">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-pink-400 uppercase tracking-widest block font-bold">Modeling Workflows</span>
                  <h3 className="text-2xl font-display font-extrabold text-white uppercase">3D Laser Scan Models</h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
                  Our platform takes raw drone scans and laser distance maps, calculates key material stresses, and exports them directly into standard Revit and CAD blueprints.
                </p>

                <div className="space-y-2 pt-3 border-t border-white/5">
                  <span className="text-xs font-mono text-slate-405 tracking-widest block font-black uppercase">Standard BIM Deliverables</span>
                  {[
                    "Detailed 3D Laser Scan Models",
                    "BIM Coordination (LOD 300/400)",
                    "Structural Stress Overlays",
                    "Synced Digital Twins"
                  ].map((del, i) => (
                    <div key={i} className="flex gap-2.5 items-center">
                      <CheckCircle2 className="w-5 h-5 text-[#00ffc2] shrink-0" />
                      <span className="text-xs sm:text-sm font-mono text-white/70 uppercase">{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-pink-950/20 border border-pink-500/10 rounded-xl flex gap-3 text-xs font-mono text-pink-450 uppercase leading-normal">
                <Cpu className="w-5 h-5 shrink-0 animate-spin" />
                <span className="text-slate-305 font-bold">Traceable 3D metadata aligned and checked for BIM compliance.</span>
              </div>
            </div>

            {/* Points cloud scan simulation visual representation */}
            <div className="lg:col-span-7 p-6 glass-panel border border-white/10 rounded-[2rem] bg-black/40 min-h-[360px] flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-xs font-mono text-pink-400 uppercase tracking-widest font-black block">3D Structural Model</span>
                <span className="text-lg font-display font-medium text-white uppercase block">Interoperable As-Built Blueprints</span>
              </div>

              {/* Point Cloud rendering simulated via thin dots layout */}
              <div className="flex-1 min-h-[160px] bg-[#020408] rounded-xl border border-white/10 my-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-cyber-grid-fine opacity-[0.05]" />
                <div className="space-y-2 text-center z-10 p-4">
                  <span className="text-xs sm:text-sm font-mono text-pink-400 uppercase tracking-widest block font-bold animate-pulse">3D MODEL FULLY RENDERING</span>
                  <span className="text-xs sm:text-sm font-mono text-white/40 block leading-normal">All geospatial laser-points aligned cleanly to structural plans</span>
                </div>
                {/* Visual rendering simulation background dots */}
                <div className="absolute top-4 left-6 w-3 h-3 rounded-full bg-pink-500/10 animate-ping" />
                <div className="absolute bottom-6 right-12 w-4 h-4 rounded-full bg-pink-500/5 animate-pulse" />
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-white/20 pt-3.5 border-t border-white/5">
                <span>SYSTEM DELIVERABLE: AS-BUILT BIM TWIN</span>
                <span>SECURE DATABASE IN SYNC</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decorative view back button segment footer */}
      <div className="pt-8 border-t border-white/5 flex justify-between items-center gap-6">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs sm:text-sm font-mono text-white/40 hover:text-cyan-400 uppercase tracking-widest flex items-center gap-2 cursor-pointer focus:outline-none transition-colors"
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
          <span>Back to Main Dashboard</span>
        </button>
        <span className="text-xs font-mono text-white/20 uppercase">
          Sentra Systems Portfolio
        </span>
      </div>

    </div>
  );
}
