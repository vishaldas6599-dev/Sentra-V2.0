import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Train, Activity, FileText, CheckCircle2, Cpu, ChevronUp, ChevronDown } from 'lucide-react';
import ShinyText from './ShinyText';
import { Waves as InteractiveWaves } from './Waves';
import MagnetLines from './MagnetLines';

interface CaseStudyConfig {
  id: 'bridgepulse' | 'railways' | 'chenab';
  title: string;
  location: string;
  badge: string;
  metrics: {
    label: string;
    value: string;
    desc: string;
  }[];
  strings: string[];
}

const CASES_DATA: CaseStudyConfig[] = [
  {
    id: 'bridgepulse',
    title: 'BridgePulse AI & Drone Photogrammetry',
    location: 'Andhra Pradesh Highway Coordinates // South Span',
    badge: 'PILAR_RECON_LEVEL_AAA // COMPLIANT',
    metrics: [
      {
        label: 'Drone Scan Accuracy',
        value: '±0.04 mm Limit',
        desc: 'Precision laser telemetry rating'
      },
      {
        label: 'Active Micro-Fissures Mapped',
        value: '2.4 mm Depth',
        desc: 'Depth resolution dynamic tracking limits'
      },
      {
        label: 'Steel Core Corrosion',
        value: '14.5% Ratio',
        desc: 'Reinforcement support integrity assessment'
      }
    ],
    strings: [
      "For the Andhra Pradesh highway network, we deployed autonomous high-resolution drones to scan massive concrete pillars from every single angle.",
      "When the drone flies near the bridge supports, its built-in artificial intelligence instantly identifies micro-fissures and rust spots that are completely invisible to the human eye.",
      "Our system then translates these scans into millimeter-accurate 3D maps of absolute crack depth, width, and concrete degradation.",
      "If any fissure deepens over time, the network instantly alerts maintenance teams to execute targeted repairs before a structural fracture can occur, keeping our highways completely safe."
    ]
  },
  {
    id: 'railways',
    title: 'Indian Railways IoT Integration Network',
    location: 'Indian Railways Grid / Zonal Division Core',
    badge: 'ZONAL_SLA_SECURE // LEVEL_1A',
    metrics: [
      {
        label: 'Structural Wave Deflection',
        value: '0.42 mm Max',
        desc: 'Dynamic girder tension displacement limits'
      },
      {
        label: 'Girder Monitor Grid',
        value: '48 Spans Connected',
        desc: 'Active high velocity bridge crossings'
      },
      {
        label: 'Wireless SLA Reliability',
        value: '99.99% Uptime',
        desc: 'Sub-GHz mesh telemetry redundancy'
      }
    ],
    strings: [
      "For the Indian Railways, we installed wireless sensors that track bridge stress and heavy steel girder vibration 24/7.",
      "When a heavy train passes over our active channels, our smart sensors instantly analyze the physical deflection of the track girders.",
      "The system instantly alerts railway engineers if the bridge bends past safe limits, preventing catastrophic derailments.",
      "By sending wireless warning dispatches straight to state control rooms, field crews can make immediate, proactive decisions to guarantee passenger safety."
    ]
  },
  {
    id: 'chenab',
    title: 'Chenab Gorge Seismic Surveillance',
    location: 'Chenab Bridge Arch Segment, Jammu & Kashmir',
    badge: 'SEISMIC_EMISSION_LEVEL_III // ONLINE',
    metrics: [
      {
        label: 'Arch Angle Stability Limit',
        value: '±0.015° Limit',
        desc: 'Continuous dual-axis inclinometer surveillance'
      },
      {
        label: 'Wind Shear Telemetry Threshold',
        value: '120 km/h SLA',
        desc: 'Automatic speed-gate velocity override trigger'
      },
      {
        label: 'High-Velocity Acoustic Nodes',
        value: '32 Active Sensors',
        desc: 'Seismic pre-emptive alert array modules'
      }
    ],
    strings: [
      "For the colossal Chenab River Gorge arch bridge in Jammu & Kashmir, we mounted dual-axis digital strain sensors onto the massive steel structure.",
      "Hanging hundreds of meters above the mountain riverbed, our devices monitor violent winds and tectonic micro-shifts in real time.",
      "Using optical fiber Bragg sensors aligned with digital tilt sensors, we capture structural deflection down to extreme sub-millimeter scales.",
      "The moment a severe storm hits or a sudden tremor shakes the cliffs, our seismic alarms trigger safety protocols and secure operations across the entire valley."
    ]
  }
];

interface CaseStudyScannerProps {
  selectedId?: 'bridgepulse' | 'railways' | 'chenab';
  onBack?: () => void;
}

export function CaseStudyScanner({ selectedId, onBack }: CaseStudyScannerProps) {
  const initialIndex = selectedId ? CASES_DATA.findIndex(c => c.id === selectedId) : 0;
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(initialIndex >= 0 ? initialIndex : 0);
  const activeCase = CASES_DATA[activeCaseIndex];

  useEffect(() => {
    if (selectedId) {
      const idx = CASES_DATA.findIndex(c => c.id === selectedId);
      if (idx >= 0) {
        setActiveCaseIndex(idx);
      }
    }
  }, [selectedId]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const stringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [centeredIndex, setCenteredIndex] = useState<number>(0);

  const handleContainerScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    stringRefs.current.forEach((el, index) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const elCenter = rect.top + rect.height / 2;
      const dist = Math.abs(elCenter - containerCenter);

      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = index;
      }
    });

    setCenteredIndex(closestIndex);
  };

  const scrollToSentence = (idx: number) => {
    setCenteredIndex(idx);
    const el = stringRefs.current[idx];
    if (el && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const targetScroll = el.offsetTop - (container.clientHeight / 2) + (el.clientHeight / 2);
      container.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    setCenteredIndex(0);
    // Reset scroll positions of original layout
    const timer = setTimeout(() => {
      scrollToSentence(0);
    }, 100);
    return () => clearTimeout(timer);
  }, [activeCaseIndex]);

  // Render highlighted segments on text storyboards
  const renderHighlightedString = (text: string, isFocused: boolean) => {
    const terms = [
      'Andhra Pradesh', 'highway network', 'drones', 'artificial intelligence', 'micro-fissures', 'rust spots', '3D maps', 'concrete degradation', 'targeted repairs',
      'Indian Railways', 'wireless sensors', 'bridge stress', 'girder vibration', 'deflection', 'track girders', 'railway engineers', 'derailments', 'passenger safety',
      'Chenab River Gorge', 'dual-axis digital strain sensors', 'steel structure', 'violent winds', 'tectonic micro-shifts', 'optical fiber Bragg sensors', 'digital tilt sensors', 'seismic alarms', 'safety protocols'
    ];
    
    const regex = new RegExp(`\\b(${terms.join('|')})\\b`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) => {
      const isTerm = terms.some(t => t.toLowerCase() === part.toLowerCase());
      if (isTerm && isFocused) {
        return (
          <span 
            key={i} 
            className="text-amber-400 font-display font-extrabold border-b-2 border-amber-500/30 px-1 rounded bg-amber-500/10 transition-all duration-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]"
          >
            {part}
          </span>
        );
      }
      if (isTerm) {
        return (
          <span key={i} className="font-display font-medium text-slate-400 transition-all duration-300">
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div 
      className="backdrop-blur-xl bg-slate-955/90 md:bg-slate-950/90 border border-slate-800 shadow-[0_25px_60px_rgba(0,0,0,0.85)] rounded-[32px] p-6 md:p-10 text-slate-100 flex flex-col relative overflow-hidden transition-all duration-300 w-full"
      id="case-study-scanner-root"
    >
      {/* Interactive MagnetLines background vector particles */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15] overflow-hidden select-none z-0">
        <MagnetLines
          rows={10}
          columns={22}
          containerSize="100%"
          lineColor="#475569"
          lineWidth="1.5px"
          lineHeight="20px"
        />
      </div>

      {/* Header section with Return / Title Block */}
      <div className="w-full flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8 pb-6 border-b border-white/5 relative z-10">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {onBack && (
              <button
                onClick={onBack}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-amber-500/30 hover:border-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-mono uppercase font-black cursor-pointer mr-2 transition-all duration-300"
              >
                ← Return to Horizontal Track
              </button>
            )}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-amber-500/15 bg-amber-500/5 text-amber-400 text-xs font-mono tracking-widest uppercase font-bold">
              <Activity className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>STORY-DRIVEN VENDOR MONITOR VALIDATOR</span>
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight text-glow-headline leading-none mt-1">
            FIELD SCROLL PERFORMANCE STORY
          </h2>
        </div>
        
        {/* Case Switcher Tabs */}
        <div className="relative flex flex-wrap p-1.5 rounded-full bg-slate-950/60 border border-white/5 z-20">
          {CASES_DATA.map((cs, idx) => {
            const getIcon = () => {
              if (cs.id === 'bridgepulse') return <FileText className="w-3.5 h-3.5" />;
              if (cs.id === 'railways') return <Train className="w-3.5 h-3.5" />;
              return <Cpu className="w-3.5 h-3.5" />;
            };
            const getLabel = () => {
              if (cs.id === 'bridgepulse') return 'DRONE_SCAN';
              if (cs.id === 'railways') return 'RAIL_MESH';
              return 'SEISMIC_GRID';
            };
            return (
              <button
                key={cs.id}
                onClick={() => setActiveCaseIndex(idx)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer z-10 ${
                  activeCaseIndex === idx
                    ? 'text-amber-400 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1.5 align-middle">
                  {getIcon()}
                  <span>{getLabel()}</span>
                </span>
                {activeCaseIndex === idx && (
                  <motion.div
                    layoutId="scannerCaseTabUnderline"
                    className="absolute inset-0 rounded-full bg-[#111827] shadow-sm border border-slate-800 -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location / Identifier Card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-[#0a0f1d]/60 border border-slate-800 p-5 rounded-2xl relative z-10">
        <div>
          <span className="text-[11px] font-mono text-slate-500 block uppercase font-bold tracking-widest mb-1">
            LOCATION NODE COORDINATE SPECIFICATION:
          </span>
          <span className="text-base sm:text-lg font-display font-black text-[#00ffc2] uppercase tracking-wide">
            {activeCase.location}
          </span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/25 text-amber-400 font-mono text-xs font-bold rounded">
          <Shield className="w-3.5 h-3.5 shrink-0 text-amber-500/80 animate-pulse" />
          <span>{activeCase.badge}</span>
        </div>
      </div>

      {/* Main split dashboard scroller layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-stretch">
        
        {/* Left column: VIEWPORT LOCKED ACTIVE COGNITIVE SCROLL STORY SCANNER */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-[#030611]/80 border border-slate-800/80 p-6 md:p-8 relative overflow-hidden min-h-[460px]">
          
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-black block">
                DIAGNOSTIC TELEMETRY PORTAL
              </span>
              <span className="text-xs font-mono text-slate-400 block leading-relaxed mt-0.5">
                SCROLL INSIDE THE CONTAINER TO DEBLUR INDIVIDUAL SENTENCES // COMPREHEND FEEDBACK STORY:
              </span>
            </div>
            
            {/* Scroll Navigation arrows */}
            <div className="flex gap-1">
              <button 
                onClick={() => centeredIndex > 0 && scrollToSentence(centeredIndex - 1)}
                disabled={centeredIndex === 0}
                className="p-1 px-2.5 rounded border border-slate-800 bg-slate-900/60 hover:bg-slate-850 text-slate-400 hover:text-white transition-all disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button 
                onClick={() => centeredIndex < activeCase.strings.length - 1 && scrollToSentence(centeredIndex + 1)}
                disabled={centeredIndex === activeCase.strings.length - 1}
                className="p-1 px-2.5 rounded border border-slate-800 bg-slate-900/60 hover:bg-slate-850 text-slate-400 hover:text-white transition-all disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive automated text masking scroll window container */}
          <div 
            ref={scrollContainerRef}
            onScroll={handleContainerScroll}
            className="h-[340px] overflow-y-auto pr-3 space-y-16 scroll-smooth scrollbar-thin scrollbar-thumb-slate-800 relative py-32 snap-y snap-mandatory"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent, white 20%, white 80%, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent, white 20%, white 80%, transparent)',
            }}
          >
            {/* Added spacer at the top to let indices easily align to the vertical center */}
            <div className="h-6" />

            {activeCase.strings.map((str, idx) => {
              const isFocused = centeredIndex === idx;
              
              return (
                <div
                  key={idx}
                  ref={(el) => { stringRefs.current[idx] = el; }}
                  onClick={() => scrollToSentence(idx)}
                  className="snap-center transform transition-all duration-500 cursor-pointer py-4 flex items-center min-h-[140px]"
                >
                  <p 
                    className={`font-display transition-all duration-500 leading-loose ${
                      isFocused
                        ? 'text-white text-xl sm:text-2xl font-semibold opacity-100 scale-100 blur-0'
                        : 'text-slate-600 text-lg sm:text-xl font-light opacity-20 scale-[0.96] blur-[4px]'
                    }`}
                  >
                    {renderHighlightedString(str, isFocused)}
                  </p>
                </div>
              );
            })}

            {/* Added spacer at bottom so final sentences can reach center focus cleanly */}
            <div className="h-24" />
          </div>

          {/* Manual bulleted navigation dots with dynamic highlight */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              {activeCase.strings.map((_, idx) => (
                <button
                   key={idx}
                  onClick={() => scrollToSentence(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    centeredIndex === idx 
                      ? 'w-8 bg-amber-500 shadow-[0_0_8px_#f59e0b]' 
                      : 'w-2 bg-slate-800 hover:bg-slate-700'
                  }`}
                  title={`Focus sentence ${idx + 1}`}
                />
              ))}
            </div>
            <span className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider">
              Sentence {centeredIndex + 1} of {activeCase.strings.length}
            </span>
          </div>
        </div>

        {/* Right column: Dynamic Wave Tracking + Key metallic shimmer ratings */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          
          {/* Waves graphics analyzer view-cell */}
          <div className="h-44 rounded-3xl overflow-hidden relative border border-slate-800 flex items-center justify-center bg-black/60 shadow-inner">
            <InteractiveWaves
              studyId={activeCase.id}
              title={activeCase.title}
              metrics={activeCase.metrics}
              location={activeCase.location}
            />
          </div>

          {/* Premium Metallic Shimmer Metrics Assessment card */}
          <div className="bg-[#040815]/80 border border-slate-800/80 p-6 rounded-3xl space-y-6">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Cpu className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest font-black">
                METRIC PERFORMANCE ASSESSMENT
              </span>
            </div>

            <div className="space-y-5">
              {activeCase.metrics.map((met, mIdx) => (
                <div key={mIdx} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0 last:pb-0">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-slate-400 font-bold block uppercase tracking-wider leading-none mb-1">
                      {met.label}
                    </span>
                    <span className="text-xs text-slate-500 block font-light leading-snug">
                      {met.desc}
                    </span>
                  </div>
                  <div className="text-right">
                    {/* Premium Metallic Light Shimmer text overlay */}
                    <div className="font-mono text-lg sm:text-xl font-extrabold tracking-wide">
                      <ShinyText 
                        text={met.value} 
                        color="#94a3b8" 
                        shineColor="#ffffff" 
                        speed={1.5}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer statistics HUD diagnostics */}
      <div className="w-full mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-slate-500 relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse animate-duration-1000" />
          <span className="uppercase tracking-widest font-semibold">
            VETTED BY CLOVE TECHNOLOGIES SYSTEM VERDICT // ALL OK
          </span>
        </div>
        <div className="flex items-center gap-3 font-semibold text-slate-400">
          <span>COOPERATIVE_TELEMETRY // L1_SECURE</span>
          <span className="text-emerald-400 font-black tracking-wider uppercase">
            SECURE_VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
}
