import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Radio, Activity, Network, Sliders, Zap, CheckCircle2 } from 'lucide-react';
import MagnetLines from './MagnetLines';
import TiltedCard from './TiltedCard';

interface CatalogItem {
  name: string;
  specCode: string;
  sampling: string;
  connectivity: string;
  power: string;
  features: string[];
  visualLabel: string;
  visualDesc: string;
}

interface TierCategory {
  id: 'edge' | 'wireless' | 'comms' | 'wired';
  title: string;
  description: string;
  icon: any;
  items: CatalogItem[];
}

const PRODUCTS_DATA: TierCategory[] = [
  {
    id: 'edge',
    title: 'Edge Devices',
    description: 'High-end secure field digitizers supporting legacy and smart structural sensor network signals.',
    icon: Cpu,
    items: [
      {
        name: 'Vibrating Wire RCR',
        specCode: 'PROD_SPEC // EXT_01',
        sampling: '50 Hz Sample Frequency',
        connectivity: 'RS-485 Modbus / SDI-12',
        power: 'Integrated Solar 12V / Li-Ion Backup',
        features: ['Auto resonant phase calibration', 'Lightning isolation transient protection'],
        visualLabel: 'Resonant Phase Sweep',
        visualDesc: 'Pulse tracking representing phase alignment of mechanical wires.'
      },
      {
        name: 'Digital Data Logger',
        specCode: 'PROD_SPEC // EXT_02',
        sampling: '250 Hz Continuous Digitization',
        connectivity: 'Encrypted USB-C / LTE Secure',
        power: 'Internal Battery 5-Year Span',
        features: ['32GB Local SD Flash security', 'Custom JSON dynamic encryption'],
        visualLabel: 'Digital Packet Buffer',
        visualDesc: 'High integrity telemetry buffering before backhaul routing.'
      },
      {
        name: 'Analog Data Logger',
        specCode: 'PROD_SPEC // EXT_03',
        sampling: '100 Hz Data Sampling Rate',
        connectivity: '4G Cellular TLS Telemetry',
        power: 'Mains 24V persistent UPS system',
        features: ['16-channel differential analog ports', '0-10V or 4-20mA standard compatibility'],
        visualLabel: 'Analog Grid Alignment',
        visualDesc: 'Multiplexed hardware coordinate logging frames.'
      },
      {
        name: 'Piconode Data Logger',
        specCode: 'PROD_SPEC // EXT_04',
        sampling: '20 Hz Dormant Duty Cycles',
        connectivity: 'Sub-GHz Thread Protocol Mesh',
        power: 'Low power Lithium AA battery cells',
        features: ['IP68 sub-miniature housing', 'Ultra-low dormant current [5uA]'],
        visualLabel: 'Discrete Duty Sleepers',
        visualDesc: 'Highly optimized low frequency hardware sleep state cycles.'
      }
    ]
  },
  {
    id: 'wireless',
    title: 'Wireless Sensors',
    description: 'Precision wireless telemetry nodes measuring dynamic and micro-deflection mechanical behaviors.',
    icon: Radio,
    items: [
      {
        name: 'Tiltmeter',
        specCode: 'PROD_SPEC // EXT_05',
        sampling: '10 Hz Persistent Tracking',
        connectivity: 'Thread Mesh Wireless Link',
        power: 'Wireless Induction Power Cradle',
        features: ['Sub-arcsecond tilt accuracy', 'Dual-axis high-speed MEMS inclinometers'],
        visualLabel: 'Pitch & Roll Tilt Vector',
        visualDesc: 'Biaxial inclination plane monitoring with persistent zero offset.'
      },
      {
        name: 'Event Detection',
        specCode: 'PROD_SPEC // EXT_06',
        sampling: 'Triggered 500 Hz Transient Rate',
        connectivity: 'Secure UDP Encapsulation Mesh',
        power: 'Rail-Induction Energy Harvester',
        features: ['Threshold peak shock capture triggers', 'Real-time high severity alert broadcasts'],
        visualLabel: 'Shock Absorption Decay',
        visualDesc: 'Transient accelerations from active girder impacts.'
      },
      {
        name: 'Vibration Meter',
        specCode: 'PROD_SPEC // EXT_07',
        sampling: 'Burst 2000 Hz Peak Frequency',
        connectivity: 'LTE-M Secure Narrowband Uplink',
        power: 'High-Density Lithium Thionyl Cells',
        features: ['Peak Particle Velocity PPV logic', 'DIN 4150-3 structural guideline validation'],
        visualLabel: 'Resonant Frequency Curve',
        visualDesc: 'Sinusoidal continuous acceleration representing span balance.'
      },
      {
        name: 'Laser Tiltmeter',
        specCode: 'PROD_SPEC // EXT_08',
        sampling: '5 Hz Distance Evaluation Rate',
        connectivity: 'Thread Mesh Sub-GHz Cryptography',
        power: 'Internal High Capacity Battery Packs',
        features: ['Coaxial baseline distance tracker', 'Micro-rotation angular calculation limits'],
        visualLabel: 'Distance Coaxial Reflection',
        visualDesc: 'Laser reflection diagnostics for structural displacement angles.'
      },
      {
        name: 'GNSS Meter',
        specCode: 'PROD_SPEC // EXT_09',
        sampling: '1 Hz RTK Differential Coordinates',
        connectivity: 'Multi-carrier Encrypted GSM',
        power: 'Ruggedized All-Weather Solar Shield',
        features: ['2mm high precision RTK displacement tracking', 'Multi-constellation GPS/GLONASS/Galileo system'],
        visualLabel: 'Geospatial Satellite Baseline',
        visualDesc: 'Absolute millimeter coordinates mapping active horizontal structural shifts.'
      }
    ]
  },
  {
    id: 'comms',
    title: 'Core Communications',
    description: 'Ruggedized routing nodes and border interfaces linking structural sites with core networks.',
    icon: Network,
    items: [
      {
        name: 'Gateway',
        specCode: 'PROD_SPEC // EXT_10',
        sampling: 'Zero-Latency Signal Forwarding',
        connectivity: 'Physical Dynamic Fiber Optic Uplink',
        power: 'Active Power-over-Ethernet 48V PoE',
        features: ['Backhaul router linking 500+ site nodes', 'Localized database deduplication logic'],
        visualLabel: 'Core Packet Forwarder',
        visualDesc: 'Zero loss signal routing across remote dynamic interfaces.'
      },
      {
        name: 'Repeater',
        specCode: 'PROD_SPEC // EXT_11',
        sampling: 'Encrypted Routing Protocol Relay',
        connectivity: 'High Gain Sub-1GHz Antennas',
        power: '10W Compact Solar Backup Plate',
        features: ['Dynamic signal range expansion up to 12 km', 'Automated fast interference frequency hops'],
        visualLabel: 'Cascaded Signal Booster',
        visualDesc: 'Amplifying packets across physical structural blockages.'
      },
      {
        name: 'Thread Mesh',
        specCode: 'PROD_SPEC // EXT_12',
        sampling: 'IPv6 Subgrid Mesh Packaging',
        connectivity: 'IEEE 802.15.4 Secure Stream',
        power: 'Integrated direct bus gateway supply',
        features: ['Self-healing redundant topological paths', 'Hardware-accelerated AES-128 cryptosystems'],
        visualLabel: 'Mesh Node Connections',
        visualDesc: 'Network graph nodes routing data packets dynamically.'
      }
    ]
  },
  {
    id: 'wired',
    title: 'Wired Sensors',
    description: 'High-frequency analog-to-digital probe cells mapping strain profiles and support resonance.',
    icon: Activity,
    items: [
      {
        name: 'Accelerometer',
        specCode: 'PROD_SPEC // EXT_13',
        sampling: '5000 Hz Seismic Sample Rate',
        connectivity: 'Coaxial High-Shield Solid Cabling',
        power: 'Integrated dynamic tension strain current',
        features: ['High resonance seismic dynamic amplitude', 'Hermetic titanium water-resistant backing'],
        visualLabel: 'Dynamic Acceleration Band',
        visualDesc: 'High sample rate structural vibration tracking sweeps.'
      },
      {
        name: 'Strain Gauge',
        specCode: 'PROD_SPEC // EXT_14',
        sampling: '1000 Hz Sub-micro strain sensors',
        connectivity: 'Wheatstone Bridge direct interface',
        power: 'Excitation charge from data logging unit',
        features: ['High fatigue lifespan backing substrate', 'Localized thermal offset self-compensation'],
        visualLabel: 'Tension Resistance Matrix',
        visualDesc: 'Micro-stress load balance on reinforced concrete steel rebar.'
      }
    ]
  }
];

export function ReflectiveCatalog() {
  const [activeTier, setActiveTier] = useState<'edge' | 'wireless' | 'comms' | 'wired'>('edge');
  const [selectedProduct, setSelectedProduct] = useState<CatalogItem>(PRODUCTS_DATA[0].items[0]);

  const activeCategory = PRODUCTS_DATA.find((cat) => cat.id === activeTier) || PRODUCTS_DATA[0];

  return (
    <div 
      className="backdrop-blur-xl bg-white/70 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-2xl rounded-[32px] p-6 md:p-10 text-slate-900 dark:text-slate-100 flex flex-col relative overflow-hidden transition-all duration-300 w-full"
      id="reflective-hardware-and-sensor-catalog"
    >
      {/* Background cyber grid replaced with advanced interactive MagnetLines particle attraction kinetic vector layer */}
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

      {/* Header section */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-6 border-b border-black/5 dark:border-white/5 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-amber-500/15 bg-amber-500/5 text-amber-600 dark:text-amber-400 text-xs font-mono tracking-widest uppercase font-bold">
            <Sliders className="w-3 h-3 text-amber-500 animate-pulse" />
            <span>AUTHENTIC INFRASTRUCTURE CATALOG</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-black text-slate-950 dark:text-white uppercase tracking-tight">
            SECURE PRODUCT HARDWARE INDEX
          </h2>
        </div>
        <div className="text-left md:text-right font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="block tracking-wider font-semibold">
            SECURE CALIBRATION ENVIRONMENT
          </span>
          <span className="text-amber-700 dark:text-amber-405 block mt-0.5">
            NODE_REGISTRY // <strong className="font-extrabold uppercase">VALIDATED</strong>
          </span>
        </div>
      </div>

      {/* Fluid Gliding Underline Menu Bar */}
      <div className="w-full flex justify-start mb-8 overflow-x-auto no-scrollbar relative z-10">
        <div className="relative flex p-1.5 rounded-full bg-slate-100/80 dark:bg-slate-950/40 backdrop-blur-md border border-slate-200/50 dark:border-white/5 shrink-0">
          {PRODUCTS_DATA.map((tier) => {
            const TierIcon = tier.icon;
            const isSelected = activeTier === tier.id;

            return (
              <button
                key={tier.id}
                onClick={() => {
                  setActiveTier(tier.id);
                  setSelectedProduct(tier.items[0]);
                }}
                className={`relative px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-2 cursor-pointer z-10 ${
                  isSelected
                    ? 'text-amber-700 dark:text-amber-400 font-bold'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
                id={`pill-tab-${tier.id}`}
              >
                <TierIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{tier.title}</span>
                {isSelected && (
                  <motion.div
                    layoutId="reflectiveTabUnderline"
                    className="absolute inset-0 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-200/50 dark:border-white/10 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtitle description */}
      <div className="text-xs text-slate-500 dark:text-slate-400 font-sans font-light mb-8 max-w-3xl relative z-10">
        {activeCategory.description}
      </div>

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-stretch">
        
        {/* Left Grid: Clickable list containing Product Cards with 3D Perspective Rotation & Reflection */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnimatePresence mode="wait">
            {activeCategory.items.map((item, index) => {
              const isSelected = selectedProduct.name === item.name;
              return (
                <TiltedCard
                  key={item.name}
                  item={item}
                  isSelected={isSelected}
                  onSelect={() => setSelectedProduct(item)}
                  index={index}
                />
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right Pane: Speci-Blueprint Inspector */}
        <div className="lg:col-span-5 backdrop-blur-md bg-slate-50/50 dark:bg-slate-955/20 border border-slate-250/50 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between overflow-hidden">
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-black/5 dark:border-white/5">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-widest font-black">
                FIELD CALIBRATION BLUEPRINT
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded font-black inline-block">
                {selectedProduct.specCode}
              </span>
              <h3 className="text-xl font-display font-black text-slate-950 dark:text-white uppercase tracking-tight pt-2">
                {selectedProduct.name}
              </h3>
            </div>

            {/* Spec parameters */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-450 dark:text-slate-500 uppercase tracking-wider block font-bold mb-1">
                  Telemetry Speed Cadence
                </span>
                <div className="p-3 bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 font-mono text-xs text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-between shadow-inner">
                  <span>{selectedProduct.sampling}</span>
                  <Activity className="w-3.5 h-3.5 shrink-0" />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-450 dark:text-slate-500 uppercase tracking-wider block font-bold mb-1">
                  Interface Connectivity Mode
                </span>
                <div className="p-3 bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 font-mono text-xs text-slate-700 dark:text-slate-300 rounded-xl flex items-center justify-between shadow-inner">
                  <span>{selectedProduct.connectivity}</span>
                  <Network className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-450 dark:text-slate-500 uppercase tracking-wider block font-bold mb-1">
                  Site Secure Power Profile
                </span>
                <div className="p-3 bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 font-mono text-xs text-slate-700 dark:text-slate-300 rounded-xl flex items-center justify-between shadow-inner">
                  <span>{selectedProduct.power}</span>
                  <Zap className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                </div>
              </div>
            </div>

            {/* Calibration Waveform Visualizer simulation */}
            <div className="bg-slate-100/60 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 p-4 rounded-xl space-y-3">
              <div className="flex items-center justify-between pb-1.5 border-b border-black/5 dark:border-white/5 text-xs font-mono">
                <span className="text-slate-500 uppercase">CALIBRATION WAVEFORM VECTOR</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold uppercase">{selectedProduct.visualLabel}</span>
              </div>
              <div className="h-20 flex items-center justify-center relative overflow-hidden bg-slate-50 dark:bg-slate-900 rounded-lg">
                <MockOscilloscope />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center leading-snug italic font-sans font-light">
                {selectedProduct.visualDesc}
              </p>
            </div>

            {/* Unique product safeguards features */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-mono text-slate-450 dark:text-slate-500 uppercase tracking-wider block font-bold">
                Advanced Protections
              </span>
              <div className="space-y-2">
                {selectedProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex gap-2 items-center text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-sans font-light leading-none">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs font-mono text-slate-420 dark:text-slate-500 mt-6">
            <span>STABILITY PROTOCOL: SAFE</span>
            <span className="flex items-center gap-1.5 font-bold uppercase text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AUTHENTICATION OK
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

// Simple dynamic background simulation for Oscilloscope wave tracking
function MockOscilloscope() {
  return (
    <svg className="w-full h-full text-amber-500/20" viewBox="0 0 200 80">
      {/* Grid gridlines */}
      <line x1="0" y1="40" x2="200" y2="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="100" y1="0" x2="100" y2="80" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
      <motion.path 
        d="M 0,40 Q 25,10 50,40 T 100,40 T 150,40 T 200,40"
        fill="none"
        stroke="rgba(245,158,11,0.8)"
        strokeWidth="1.5"
        animate={{
          d: [
            "M 0,40 Q 25,10 50,40 T 100,40 T 150,40 T 200,40",
            "M 0,40 Q 25,70 50,40 T 100,40 T 150,20 T 200,40",
            "M 0,40 Q 25,10 50,40 T 100,40 T 150,40 T 200,40"
          ]
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut"
        }}
      />
    </svg>
  );
}
