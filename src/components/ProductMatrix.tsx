import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Radio, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  Sliders, 
  Settings, 
  Sparkles,
  Zap, 
  Network
} from 'lucide-react';

interface ComponentSpec {
  name: string;
  sampling: string;
  connectivity: string;
  power: string;
  features: string[];
  vibrationType: 'vibration' | 'tilt' | 'digital' | 'comms' | 'tension';
  visualLabel: string;
  visualDesc: string;
}

interface TierGroup {
  id: 'edge' | 'wireless' | 'core_wired';
  title: string;
  description: string;
  icon: any;
  items: ComponentSpec[];
}

const CATALOG_TIERS: TierGroup[] = [
  {
    id: "edge",
    title: "Edge Devices",
    description: "High-end secure field digitizers supporting multiplexed legacy and smart structural sensor networks.",
    icon: Cpu,
    items: [
      {
        name: "Vibrating Wire RCR",
        sampling: "50 Hz Sample Frequency",
        connectivity: "RS-485 Modbus / SDI-12 Secure Interface",
        power: "Integrated Solar 12V with backup Li-Ion",
        vibrationType: 'digital',
        visualLabel: "Resonant Frequency Phase",
        visualDesc: "A stable digital square sweep representing precise resonance calibration.",
        features: ["Auto resonant calibration", "Triple-lightning transient isolation safeguards"]
      },
      {
        name: "Digital Data Logger",
        sampling: "250 Hz Continuous Digitization",
        connectivity: "Encrypted USB-C / LTE Secure Uplink",
        power: "Internal battery 5-year operational span",
        vibrationType: 'digital',
        visualLabel: "Data Packet Buffer",
        visualDesc: "A clean digital grid showing optimized payload serialization.",
        features: ["Local SD flash storage [32GB]", "Custom JSON packet encryption formatting"]
      },
      {
        name: "Analog Data Logger",
        sampling: "100 Hz Data Sampling Rate",
        connectivity: "4G Cellular Secure TLS telemetry",
        power: "Mains 24V with persistent UPS battery",
        vibrationType: 'digital',
        visualLabel: "Buffered Sampling Frame",
        visualDesc: "Multiplexed analog-to-digital alignment arrays.",
        features: ["16-channel differential input", "0-10V or 4-20mA loop compatibility"]
      },
      {
        name: "Piconode Data Logger",
        sampling: "20 Hz Dormant Sampling Mode",
        connectivity: "Thread Mesh sub-GHz Protocol",
        power: "Double AA Lithium batteries [Ultra-Low Power]",
        vibrationType: 'digital',
        visualLabel: "Discrete Sleep Tickers",
        visualDesc: "Pristine power-efficient modular packet transmissions.",
        features: ["Waterproof IP68 miniature core", "Ultra-low dormant current [5uA]"]
      }
    ]
  },
  {
    id: "wireless",
    title: "Wireless Sensors",
    description: "Precision wireless telemetry capsules measuring mechanical displacement and orientation.",
    icon: Radio,
    items: [
      {
        name: "Tiltmeter",
        sampling: "10 Hz Static Monitoring",
        connectivity: "Thread Mesh (Wireless Uplink)",
        power: "Wireless Induction Power Cradle",
        vibrationType: 'tilt',
        visualLabel: "Deflection Bubble Angle",
        visualDesc: "Prism level orientation showing zero thermal drift offset.",
        features: ["Sub-arcsecond accuracy", "Dual-axis MEMS inclinometer and gravity sync"]
      },
      {
        name: "Laser Tiltmeter",
        sampling: "5 Hz Deflection Diagnostics",
        connectivity: "Thread Mesh (Encrypted Wireless)",
        power: "Double AA Battery system",
        vibrationType: 'tilt',
        visualLabel: "Laser Reflective Baseline",
        visualDesc: "Coaxial laser alignment beam showing structural clearance.",
        features: ["Coaxial distance measurement", "High-frequency micro-tilt feedback loops"]
      },
      {
        name: "Vibration Meter",
        sampling: "Burst up to 2000 Hz Peak",
        connectivity: "LTE-M Secure Narrowband Uplink",
        power: "High-Density Lithium Thionyl Chloride",
        vibrationType: 'vibration',
        visualLabel: "Peak Particle Velocity Curve",
        visualDesc: "Pristine, smooth sinusoidal wave representing mechanical balance.",
        features: ["PPV (Peak Particle Velocity) auto-calculation", "DIN 4150-3 structural compliant"]
      },
      {
        name: "Event Detection Node",
        sampling: "Triggered 500 Hz Transient Capture",
        connectivity: "Cellular Secure UDP Encapsulation",
        power: "Direct Rail Induction Energy Harvesting",
        vibrationType: 'tension',
        visualLabel: "Transient Shock Profile",
        visualDesc: "A perfectly damped decay curve illustrating shock containment.",
        features: ["g-force accelerometer threshold triggers", "Real-time secure alerts dispatching"]
      },
      {
        name: "GNSS Meter",
        sampling: "1 Hz RTK Differential Sampling",
        connectivity: "Uplink Multi-carrier GSM Modem",
        power: "Heavy Duty Ruggedized Solar Panel",
        vibrationType: 'tension',
        visualLabel: "RTK Positioning Baseline",
        visualDesc: "Stable coordinates showing precise physical orientation.",
        features: ["2mm vertical RTK precision", "Multi-constellation GPS/GLONASS/Galileo satellite sync"]
      }
    ]
  },
  {
    id: "core_wired",
    title: "Core Communications & Wired Sensors",
    description: "Ruggedized high-bandwidth fiber systems and solid-state analog strain probes.",
    icon: Activity,
    items: [
      {
        name: "Gateway Core",
        sampling: "Zero-Latency Packet Routing",
        connectivity: "5G Cellular / Physical Fiber Optic Link",
        power: "Secure PoE (Power over Ethernet)",
        vibrationType: 'comms',
        visualLabel: "Transmission Wavefront",
        visualDesc: "Uniform radio rings representing balanced data relays.",
        features: ["Supports 500+ decentralized edge connections", "On-board local secure data de-duplication"]
      },
      {
        name: "Repeater Link",
        sampling: "Secure Signal Relay Stream",
        connectivity: "High Gian sub-1GHz Dynamic Frequencies",
        power: "Solar 10W direct backup panel",
        vibrationType: 'comms',
        visualLabel: "Secure Relay Cascade",
        visualDesc: "Long-range signal bounce geometry showing signal strength.",
        features: ["Line of sight range up to 12 km", "Automated dynamic frequency hops"]
      },
      {
        name: "Thread Protocol Hub",
        sampling: "IPv6 Mesh Route Packetization",
        connectivity: "802.15.4 IPv6 Embedded Stream",
        power: "Direct bus power from Gateway hub",
        vibrationType: 'comms',
        visualLabel: "Mesh Topology Rings",
        visualDesc: "Self-healing secure node mesh coordination.",
        features: ["Self-healing network routes", "Hardware-accelerated AES-128 crypto"]
      },
      {
        name: "Wired Accelerometer",
        sampling: "5000 Hz Transient Frequency",
        connectivity: "Analog coaxial shield cable",
        power: "Passive structural piezoelectric power",
        vibrationType: 'vibration',
        visualLabel: "Frequency Dynamic Range",
        visualDesc: "High-frequency dynamic vibration curve without noise spikes.",
        features: ["High resonance dynamic range", "Hermetic titanium water-resistant core"]
      },
      {
        name: "Wired Strain Gauge",
        sampling: "1000 Hz Micro-Tension Capture",
        connectivity: "Wheatstone bridge analog signal",
        power: "Direct excitation from secure logger",
        vibrationType: 'tension',
        visualLabel: "Tension Stress Grid",
        visualDesc: "A balanced stress line representing absolute tension equilibrium.",
        features: ["High fatigue lifespan backing matrix", "Internal temperature self-compensating loops"]
      }
    ]
  }
];

export function ProductMatrix() {
  const [activeTab, setActiveTab] = useState<'edge' | 'wireless' | 'core_wired'>('edge');
  const [selectedProduct, setSelectedProduct] = useState<ComponentSpec>(CATALOG_TIERS[0].items[0]);

  const activeGroup = CATALOG_TIERS.find(t => t.id === activeTab) || CATALOG_TIERS[0];

  // Abstract Vector wave graphics renderer based on type
  const renderAbstractVector = (type: string) => {
    switch (type) {
      case 'vibration':
        return (
          <svg className="w-full h-24 overflow-visible" viewBox="0 0 300 100">
            {/* Smooth reference grid */}
            <path d="M 0 50 L 300 50" stroke="rgba(255,255,255,0.06)" strokeDasharray="5 5" strokeWidth="1" />
            <motion.path 
              d="M 0 50 C 30 20, 45 80, 75 50 C 105 20, 120 80, 150 50 C 180 20, 195 80, 225 50 C 255 20, 270 80, 300 50" 
              fill="none" 
              stroke="#00ffc2" 
              strokeWidth="2.5"
              filter="drop-shadow(0 0 8px rgba(0,255,194,0.4))"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
          </svg>
        );
      case 'tilt':
        return (
          <div className="flex items-center justify-center py-4">
            <svg className="w-24 h-24 overflow-visible" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="3 3" />
              {/* Level indicator needle */}
              <motion.line 
                x1="50" 
                y1="50" 
                x2="78" 
                y2="30" 
                stroke="#00f0ff" 
                strokeWidth="2.5" 
                strokeLinecap="round"
                filter="drop-shadow(0 0 6px rgba(0,240,255,0.5))"
                initial={{ rotate: -10 }}
                animate={{ rotate: [10, -10, 10] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              />
              <circle cx="50" cy="50" r="3" fill="#00f0ff" />
              <circle cx="78" cy="30" r="4" fill="#00f0ff" />
            </svg>
          </div>
        );
      case 'digital':
        return (
          <svg className="w-full h-24 overflow-visible" viewBox="0 0 300 100">
            <path d="M 0 50 L 300 50" stroke="rgba(255,255,255,0.06)" strokeDasharray="5 5" strokeWidth="1" />
            <motion.path 
              d="M 5 50 L 35 50 L 35 25 L 75 25 L 75 75 L 115 75 L 115 25 L 155 25 L 155 50 L 195 50 L 195 25 L 235 25 L 235 75 L 275 75 L 295 50" 
              fill="none" 
              stroke="#fbbf24" 
              strokeWidth="2"
              filter="drop-shadow(0 0 8px rgba(251,191,36,0.3))"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
            />
          </svg>
        );
      case 'comms':
        return (
          <div className="flex items-center justify-center py-4">
            <svg className="w-24 h-24 overflow-visible" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="10" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="1.5" />
              <motion.circle 
                cx="50" 
                cy="50" 
                r="25" 
                fill="none" 
                stroke="#a855f7" 
                strokeWidth="1.5"
                opacity="0.6"
                animate={{ r: [15, 35], opacity: [0.8, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
              />
              <motion.circle 
                cx="50" 
                cy="50" 
                r="40" 
                fill="none" 
                stroke="#a855f7" 
                strokeWidth="1"
                opacity="0.3"
                animate={{ r: [25, 45], opacity: [0.5, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: 1, ease: "easeOut" }}
              />
            </svg>
          </div>
        );
      case 'tension':
      default:
        return (
          <svg className="w-full h-24 overflow-visible" viewBox="0 0 300 100">
            <line x1="0" y1="50" x2="300" y2="50" stroke="#00ffc2" strokeWidth="1.5" opacity="0.3" />
            {/* Micro stress curves */}
            <motion.path 
              d="M 10 50 Q 80 40 150 50 T 290 50" 
              fill="none" 
              stroke="#00ffc2" 
              strokeWidth="2.5" 
              filter="drop-shadow(0 0 6px rgba(0,255,194,0.4))"
              animate={{ d: [
                "M 10 50 Q 80 40 150 50 T 290 50",
                "M 10 50 Q 80 60 150 50 T 290 50",
                "M 10 50 Q 80 40 150 50 T 290 50"
              ]}}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            />
          </svg>
        );
    }
  };

  return (
    <section id="hardware" className="relative py-40 px-6 bg-[#04060a] border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header HUD */}
        <div className="mb-24 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-brand-teal" />
            <span className="text-brand-teal font-mono text-[9px] tracking-[0.5em] uppercase font-bold">Secure Hardware Catalog</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black font-display tracking-tighter uppercase leading-none text-white">
            Node<span className="text-brand-teal">.</span>Hub
          </h2>
          <p className="text-lg text-white/40 max-w-xl font-light font-sans tracking-wide leading-relaxed">
            Highly-specialized industrial IoT components optimized for absolute system integrity and public safety.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-4 mb-16">
          {CATALOG_TIERS.map((tier) => {
            const TierIcon = tier.icon;
            return (
              <button
                key={tier.id}
                onClick={() => {
                  setActiveTab(tier.id);
                  setSelectedProduct(tier.items[0]);
                }}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl text-[10px] font-mono uppercase tracking-[0.25em] transition-all border ${
                  activeTab === tier.id 
                    ? 'bg-brand-teal text-onyx-950 border-brand-teal font-bold shadow-[0_0_30px_rgba(0,255,194,0.35)]' 
                    : 'bg-white/[0.02] border-white/5 text-white/45 hover:border-white/10 hover:text-white'
                }`}
              >
                <TierIcon className="w-4 h-4" />
                <span>{tier.title}</span>
              </button>
            );
          })}
        </div>

        {/* Grid layout of list & preview details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: Product List within active Tab */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-4">
              <div className="text-[10px] font-mono text-white/25 uppercase tracking-widest pl-2">Available Infrastructure System Modules</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeGroup.items.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setSelectedProduct(item)}
                    className={`text-left p-6 rounded-2xl border transition-all duration-300 relative group/card flex flex-col justify-between h-40 ${
                      selectedProduct.name === item.name 
                        ? 'bg-[#0a0f1d] border-brand-teal/50 shadow-[0_0_20px_rgba(0,255,194,0.1)]' 
                        : 'bg-[#06080d]/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className={`text-base font-black uppercase tracking-tight transition-colors ${
                          selectedProduct.name === item.name ? 'text-brand-teal' : 'text-white/70 group-hover/card:text-white'
                        }`}>
                          {item.name}
                        </h4>
                        <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          selectedProduct.name === item.name ? 'bg-brand-teal shadow-[0_0_8px_#00ffc2]' : 'bg-white/10'
                        }`} />
                      </div>
                      <p className="text-xs text-white/40 leading-relaxed font-sans line-clamp-2">{item.features[0]}</p>
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-mono text-white/20 uppercase tracking-widest border-t border-white/5 pt-3">
                      <span>{item.sampling.split(' ')[0]} RATE</span>
                      <span>100% Calibrated</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Glassmorphic Specs Inspector */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 rounded-[2rem] border-brand-teal/20 bg-[#060911]/90 shadow-[0_0_80px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <div className="scanline opacity-[0.03] pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {selectedProduct ? (
                <motion.div
                  key={selectedProduct.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="space-y-8 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                      <Sliders className="w-4 h-4 text-brand-teal" />
                      <span className="text-[10px] font-mono text-brand-teal uppercase tracking-widest font-black">Secure Spec Blueprint Inspector</span>
                    </div>

                    <div>
                      <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight leading-none">
                        {selectedProduct.name}
                      </h3>
                      <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest mt-2">
                        HARDWARE CORE ID: STR-IoT-{selectedProduct.name.split(' ')[0].toUpperCase()}
                      </p>
                    </div>

                    {/* Technical spec fields */}
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-xs font-mono text-white/30 uppercase tracking-widest font-semibold">Digital Sample Cadence</span>
                        <div className="p-3 bg-white/[0.02] border border-white/5 font-mono text-xs text-white uppercase tracking-wider rounded-xl flex items-center justify-between">
                          <span>{selectedProduct.sampling}</span>
                          <Activity className="w-3.5 h-3.5 text-brand-teal" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs font-mono text-white/30 uppercase tracking-widest font-semibold">Interface Topology</span>
                        <div className="p-3 bg-white/[0.02] border border-white/5 font-mono text-xs text-white uppercase tracking-wider rounded-xl flex items-center justify-between">
                          <span>{selectedProduct.connectivity}</span>
                          <Network className="w-3.5 h-3.5 text-brand-blue" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs font-mono text-white/30 uppercase tracking-widest font-semibold">Secure Power Profile</span>
                        <div className="p-3 bg-white/[0.02] border border-white/5 font-mono text-xs text-white uppercase tracking-wider rounded-xl flex items-center justify-between">
                          <span>{selectedProduct.power}</span>
                          <Zap className="w-3.5 h-3.5 text-brand-teal" />
                        </div>
                      </div>
                    </div>

                    {/* Abstract Vector Graphic */}
                    <div className="glass-panel p-4 rounded-xl border-white/5 bg-black/40 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-white/5 text-xs font-mono font-bold text-white/30">
                        <span className="text-white/45 uppercase tracking-wider">Calibration Vector</span>
                        <span className="text-[#00ffc2] font-black">{selectedProduct.visualLabel}</span>
                      </div>
                      
                      {renderAbstractVector(selectedProduct.vibrationType)}
                      
                      <p className="text-xs text-white/55 font-light italic text-center font-sans tracking-wide leading-relaxed">
                        {selectedProduct.visualDesc}
                      </p>
                    </div>

                    {/* Safeguards Features */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono text-white/30 uppercase tracking-widest block font-semibold">Signal Integration Protections</span>
                      <div className="flex flex-col gap-2">
                        {selectedProduct.features.map((feat, fidx) => (
                          <div key={fidx} className="flex gap-2.5 items-center text-xs text-white/60">
                            <CheckCircle2 className="w-4 h-4 text-brand-teal/80 shrink-0" />
                            <span className="font-sans leading-none">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/35 font-bold">
                    <span>STABILITY PROFILE: OPTIMAL</span>
                    <span className="flex items-center gap-1 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                      Validated Secure V2
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-white/5 rounded-2xl">
                  <Cpu className="w-8 h-8 text-white/10 mb-2" />
                  <p className="text-xs text-white/30 lowercase font-mono">Select a system module from the products array to review secure technical attributes.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
