import { useState } from 'react';
import { motion, Variants } from 'motion/react';
import { 
  TrendingUp, 
  Activity, 
  Zap, 
  ShieldAlert, 
  MapPin, 
  Server, 
  RadioTower, 
  Cpu,
  ChevronRight
} from 'lucide-react';

interface ComponentItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  nodeX: number;
  nodeY: number;
  detailLocation: string;
  metricLabel: string;
  metricValue: string;
}

const HARDWARE_ITEMS: ComponentItem[] = [
  {
    id: 'tiltmeters',
    title: 'Wireless Tiltmeters',
    description: 'Tracks high-precision structural tilt angles and shifts in real-time.',
    icon: TrendingUp,
    nodeX: 150,
    nodeY: 170,
    detailLocation: 'West Span Support Base (Pier 3)',
    metricLabel: 'Angular Precision',
    metricValue: '±0.001°'
  },
  {
    id: 'vibration-meters',
    title: 'Vibration Meters',
    description: 'Measures physical span drift and high-frequency structural vibrations continuously.',
    icon: Activity,
    nodeX: 300,
    nodeY: 125,
    detailLocation: 'Bridge Center Mid-Span Arch Support',
    metricLabel: 'Frequency Range',
    metricValue: '0.1 Hz – 500 Hz'
  },
  {
    id: 'laser-sensors',
    title: 'Laser Sensors',
    description: 'Provides ultra-precise, long-range alignment and displacement tracking.',
    icon: Zap,
    nodeX: 450,
    nodeY: 170,
    detailLocation: 'East Arch Abutment Expansion Joint',
    metricLabel: 'Ranging Offset',
    metricValue: 'Sub-millimeter (< 0.5mm)'
  },
  {
    id: 'event-gateways',
    title: 'Event Gateways',
    description: 'Instantly captures sudden structural anomalies and logs immediate alert metrics.',
    icon: ShieldAlert,
    nodeX: 300,
    nodeY: 48,
    detailLocation: 'Main Tower Telemetry Control Enclosure',
    metricLabel: 'Uplink Latency',
    metricValue: '< 12ms Edge-to-Cloud'
  }
];

export function HardwareArrays() {
  const [activeId, setActiveId] = useState<string>('tiltmeters');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const currentId = hoveredId || activeId;
  const activeItem = HARDWARE_ITEMS.find((item) => item.id === currentId) || HARDWARE_ITEMS[0];

  const containerVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section 
      className="bg-transparent text-white py-28 px-4 sm:px-6 lg:px-8 border-t border-b border-white/5 overflow-hidden relative" 
      id="hardware-arrays-enterprise"
    >
      {/* Decorative dark vector accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <motion.div 
        className="max-w-7xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Unified Typography Section Title */}
        <div className="mb-20 max-w-3xl space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f48120]" />
            <span className="text-[#f48120] font-mono text-xs tracking-[0.3em] uppercase font-bold">
              Engineering Excellence
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight">
            Integrated Sensor Systems
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-sans">
            We architect and embed resilient instrumentation networks mapping structural integrity over continental transportation corridors. Hover or tap the controllers below to locate node offsets.
          </p>
        </div>

        {/* Dynamic Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Premium Interactive Cards */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            <div className="space-y-1 mb-2">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold block">
                Platform Instrumentation Index
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {HARDWARE_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === currentId;
                const isSelected = item.id === activeId;

                return (
                  <motion.button
                    key={item.id}
                    variants={itemVariants}
                    onClick={() => setActiveId(item.id)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`p-6 rounded-2xl border text-left transition-all duration-150 cursor-pointer w-full focus:outline-none relative group overflow-hidden ${
                      isActive 
                        ? 'bg-slate-900/90 border-[#f48120] shadow-[0_0_25px_rgba(244,129,32,0.12)]' 
                        : 'bg-neutral-900/30 border-neutral-800 hover:bg-slate-900/50 hover:border-amber-500/40 hover:scale-[1.02]'
                    }`}
                  >
                    {/* Tiny visual feedback accent line on the left of active item */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 transition-transform duration-200 origin-top ${
                      isActive ? 'bg-[#f48120] scale-y-100' : 'bg-transparent scale-y-0'
                    }`} />

                    <div className="flex gap-4 items-start relative z-10">
                      <div className={`p-3 rounded-xl shrink-0 transition-colors duration-200 ${
                        isActive 
                          ? 'bg-[#f48120] text-black shadow-[0_0_12px_rgba(244,129,32,0.35)]' 
                          : 'bg-neutral-850 text-slate-300'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-semibold text-white tracking-wide">
                            {item.title}
                          </h4>
                          <ChevronRight className={`w-4 h-4 transition-all duration-200 ${
                            isActive ? 'text-[#f48120] translate-x-1' : 'text-slate-600 group-hover:text-slate-400'
                          }`} />
                        </div>
                        <p className="text-base text-slate-400 leading-relaxed font-sans font-light">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Glassmorphic Background with Photographic Overlay and SVG bridge Wireframe */}
          <motion.div 
            className="lg:col-span-7 flex"
            variants={itemVariants}
          >
            <div className="w-full bg-slate-900/30 backdrop-blur-md border border-slate-800/50 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group min-h-[500px]" id="hardware-cinematic-blueprint-wrapper">
              
              {/* Cinematic Photographic Bridge Background Frame */}
              <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl opacity-20 transition-transform duration-1000 group-hover:scale-105 pointer-events-none">
                <img 
                  src="https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=1200&q=80" 
                  alt="Modern structural suspension bridge girders backdrop" 
                  className="w-full h-full object-cover filter grayscale contrast-150 brightness-[0.2]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Subtly dynamic wireframe overlay grid matching Hero styles */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40 z-0" />

              {/* System Info Header */}
              <div className="flex justify-between items-start z-10 relative mb-6">
                <div>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold block">
                    Structural Blueprint
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block tracking-wide">
                    Active Geometry Map
                  </span>
                </div>
                <div className="bg-slate-950/80 border border-slate-800 rounded-lg py-1 px-3 text-xs font-mono text-[#f48120] font-bold tracking-wider">
                  TELEMETRY_ONLINE
                </div>
              </div>

              {/* Precise Minimalist Bridge Wireframe (stroke-white/30) */}
              <div className="flex-1 flex items-center justify-center relative w-full my-8 select-none z-10 select-none">
                <svg 
                  className="w-full h-full min-h-[220px] max-h-[280px] overflow-visible" 
                  viewBox="0 0 600 240"
                  fill="none"
                >
                  {/* Waterline dotted support line */}
                  <line x1="20" y1="210" x2="580" y2="210" stroke="#334155" strokeWidth="1" strokeDasharray="5,5" opacity="0.3" />
                  
                  {/* Left Column Support Base (Pier 3) - Wireframe */}
                  <path d="M140,210 L150,140 L170,140 L180,210 Z" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" fill="rgba(15, 23, 42, 0.6)" />
                  {/* Right Column Support Base (Pier 4) - Wireframe */}
                  <path d="M420,210 L430,140 L450,140 L460,210 Z" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" fill="rgba(15, 23, 42, 0.6)" />

                  {/* Main Suspension Arch (stroke-white/30) */}
                  <path 
                    d="M20,210 Q300,10 580,210" 
                    stroke="rgba(255, 255, 255, 0.25)" 
                    strokeWidth="2" 
                    strokeDasharray="1,1" 
                  />
                  <path 
                    d="M20,210 Q300,30 580,210" 
                    stroke="rgba(255, 255, 255, 0.15)" 
                    strokeWidth="1.5" 
                  />

                  {/* Upper Mast Cable tower (Pier Event Gateway focal) */}
                  <line x1="300" y1="30" x2="300" y2="210" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.2" />

                  {/* Main horizontal deck girder */}
                  <line x1="10" y1="138" x2="590" y2="138" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="2.5" />

                  {/* Render node coordinates and tie highlights cleanly */}
                  {HARDWARE_ITEMS.map((item) => {
                    const isNodeActive = item.id === currentId;
                    
                    return (
                      <g 
                        key={item.id} 
                        className="cursor-pointer"
                        onClick={() => setActiveId(item.id)}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        {/* Glowing node aura */}
                        {isNodeActive && (
                          <>
                            <circle
                              cx={item.nodeX}
                              cy={item.nodeY}
                              r="22"
                              fill="none"
                              stroke="rgba(244,129,32,0.4)"
                              strokeWidth="1"
                              className="animate-ping"
                              style={{ transformOrigin: `${item.nodeX}px ${item.nodeY}px` }}
                            />
                            <circle
                              cx={item.nodeX}
                              cy={item.nodeY}
                              r="11"
                              fill="none"
                              stroke="rgba(244,129,32,0.3)"
                              strokeWidth="2"
                              className="animate-pulse"
                            />
                          </>
                        )}

                        {/* Interactive Data Node (bg-amber-500) */}
                        <motion.circle
                          cx={item.nodeX}
                          cy={item.nodeY}
                          r={isNodeActive ? 8.5 : 5}
                          fill={isNodeActive ? '#f48120' : '#1e293b'}
                          stroke={isNodeActive ? '#ffffff' : '#475569'}
                          strokeWidth={isNodeActive ? 2 : 1}
                          className="transition-colors duration-150 shadow-[0_0_20px_rgba(244,129,32,0.8)]"
                          animate={{
                            scale: isNodeActive ? 1.4 : 1,
                          }}
                        />

                        {/* Fine reticle HUD target pointer line linking node to simple label dynamically */}
                        {isNodeActive && (
                          <g>
                            <line 
                              x1={item.nodeX} 
                              y1={item.nodeY < 120 ? item.nodeY + 10 : item.nodeY - 10} 
                              x2={item.nodeX} 
                              y2={item.nodeY < 120 ? item.nodeY + 32 : item.nodeY - 32} 
                              stroke="#f48120" 
                              strokeWidth="1" 
                              strokeDasharray="2,2"
                              opacity="0.8"
                            />
                            <circle 
                              cx={item.nodeX} 
                              cy={item.nodeY < 120 ? item.nodeY + 32 : item.nodeY - 32} 
                              r="2" 
                              fill="#f48120" 
                            />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Bottom Diagnostics Details Panel (Plain english layout replacing technical systems) */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5 text-left relative z-10 backdrop-blur-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 mb-4 border-b border-neutral-850">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block col-span-2">
                      Telemetry Physical Mount Location
                    </span>
                    <span className="text-sm font-semibold text-white mt-0.5 block">
                      {activeItem.detailLocation}
                    </span>
                  </div>
                  <div className="flex justify-start md:justify-end items-center">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] font-mono text-[#f48120] uppercase tracking-widest font-bold block">
                        {activeItem.metricLabel}
                      </span>
                      <span className="text-sm font-mono text-white font-semibold mt-0.5 block">
                        {activeItem.metricValue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white tracking-wide">
                    {activeItem.title} Configuration
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-sans font-light">
                    This high-durability telemetric array executes low-power spatial sampling and continuously broadcasts structural shift indicators directly to on-site gateways over a redundant industrial mesh pathway.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </motion.div>
    </section>
  );
}
