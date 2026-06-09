import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Train, Cpu, FileSpreadsheet } from 'lucide-react';

const MAX_OVERFLOW = 40;

const CASE_STUDIES = [
  {
    id: "railways",
    title: "Indian Railway Projects",
    category: "Freight Corridors Monitor",
    focus: "Technical presentation management, structural analysis, and railway telemetry",
    description: "Deployed continuous high-frequency rail strain telemetry and fatigue sensors across supportive railway spans to capture dynamic load distribution under peak freight capacity.",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1200",
    icon: Train,
    specs: [
      { label: "Sensors Deployed", value: "48 Spans" },
      { label: "Relay Uptime", value: "99.99%" },
      { label: "Deflection SLA", value: "0.42 mm" }
    ]
  },
  {
    id: "digital-twin",
    title: "Digital Twin Implementation",
    category: "Infrastructure Digitization",
    focus: "Real-time 3D mapping and infrastructure digitization",
    description: "Integrated high-fidelity digital twin simulation models with live sensor backends, creating actionable 3D stress-load maps and predictive degradation charts.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200",
    icon: Cpu,
    specs: [
      { label: "Digital Model", value: "3D Mesh" },
      { label: "Sample Rate", value: "240 Hz" },
      { label: "Sync Latency", value: "< 12ms" }
    ]
  },
  {
    id: "scan-to-cad",
    title: "Scan-to-CAD Workflows",
    category: "Millimeter Engineering",
    focus: "High-fidelity point cloud processing for commercial structures",
    description: "Reconstructed physically weathered support structures into fully compliant, millimeter-precise CAD wireframes utilizing high-speed LiDAR scans.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200",
    icon: FileSpreadsheet,
    specs: [
      { label: "Laser Range", value: "120 Meters" },
      { label: "Scan Points", value: "4.5 Billion" },
      { label: "Tolerance", value: "±2 mm" }
    ]
  }
];

const cardVariants = {
  active: {
    scale: 1,
    opacity: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)"
  },
  inactive: {
    scale: 0.92,
    opacity: 0.45,
    borderColor: "rgba(255, 255, 255, 0.04)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0)"
  },
  hover: {
    scale: 1.015,
    borderColor: "rgba(244, 129, 32, 0.4)",
    boxShadow: "0 30px 70px rgba(244, 129, 32, 0.18)"
  }
};

const imageVariants = {
  hover: {
    scale: 1.08,
    filter: "brightness(0.32) contrast(1.1)"
  },
  initial: {
    scale: 1.01,
    filter: "brightness(0.22) contrast(1.05)"
  }
};

interface CinematicElasticSliderProps {
  onSelectCase?: (id: string) => void;
  className?: string;
  activeFilter?: string;
}

export function CinematicElasticSlider({ onSelectCase, className = "", activeFilter }: CinematicElasticSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const x = useMotionValue(0);

  // Sync activeIndex with external activeFilter changes
  useEffect(() => {
    if (!activeFilter) return;
    if (activeFilter === "Railways") {
      setActiveIndex(0);
    } else if (activeFilter === "BIM Integration") {
      setActiveIndex(1);
    } else if (activeFilter === "Structural Health") {
      setActiveIndex(2);
    }
  }, [activeFilter]);

  // Track parent slider bounds using a high-fidelity ResizeObserver
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        if (width > 0) {
          setContainerWidth(width);
        }
      }
    });
    
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Synchronize dynamic position on activeIndex updates
  useEffect(() => {
    if (containerWidth === 0) return;
    animate(x, -activeIndex * containerWidth, {
      type: "spring",
      stiffness: 260,
      damping: 28
    });
  }, [activeIndex, containerWidth, x]);

  // Handle direct slide horizontal drag releases
  const handleDragEnd = (_event: any, info: any) => {
    const threshold = containerWidth * 0.18; // Swipe threshold (18%)
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    let targetIndex = activeIndex;
    if (offset < -threshold || (offset < -50 && velocity < -400)) {
      targetIndex = Math.min(activeIndex + 1, CASE_STUDIES.length - 1);
    } else if (offset > threshold || (offset > 50 && velocity > 400)) {
      targetIndex = Math.max(activeIndex - 1, 0);
    }

    setActiveIndex(targetIndex);
  };

  const handleNext = () => {
    setActiveIndex(prev => Math.min(prev + 1, CASE_STUDIES.length - 1));
  };

  const handlePrev = () => {
    setActiveIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <div className={`w-full flex flex-col items-center gap-8 ${className}`} id="cinematic-elastic-slider-container">
      
      {/* PILLAR 1: Letterbox Responsive Layout | Zero Solid Backgrounds */}
      <div 
        ref={containerRef} 
        className="w-full h-[60vh] md:h-[70vh] relative overflow-hidden flex items-center bg-transparent rounded-[2.5rem] border border-white/5"
        id="elastic-slider-viewport"
      >
        <div className="absolute inset-0 bg-cyber-grid opacity-[0.015] pointer-events-none" />

        {/* PILLAR 2: Elastic slide-track carriage */}
        <motion.div
          style={{ x, width: `${CASE_STUDIES.length * 100}%` }}
          drag="x"
          dragElastic={0.8}
          dragConstraints={{ left: -(CASE_STUDIES.length - 1) * containerWidth, right: 0 }}
          onDragEnd={handleDragEnd}
          className="flex h-full items-center cursor-grab active:cursor-grabbing"
          id="elastic-slides-track"
        >
          {CASE_STUDIES.map((slide, idx) => {
            const isActive = activeIndex === idx;
            const IconComponent = slide.icon;

            return (
              <div 
                key={slide.id}
                className="h-full relative overflow-hidden flex items-center justify-center p-4 sm:p-6"
                style={{ width: containerWidth || "100%" }}
              >
                {/* PILLAR 3: True Glassmorphism Image Mask (scales down/unfocused when inactive) */}
                <motion.div
                  variants={cardVariants}
                  initial="inactive"
                  animate={isActive ? "active" : "inactive"}
                  whileHover={isActive ? "hover" : ""}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  onTap={() => {
                    if (isActive && onSelectCase) {
                      onSelectCase(slide.id);
                    }
                  }}
                  className={`absolute inset-4 rounded-[23px] sm:rounded-[2.5rem] overflow-hidden w-[96%] h-[94%] bg-slate-950/45 backdrop-blur-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.7)] ${
                    isActive ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <motion.img 
                    src={slide.image} 
                    alt={slide.title} 
                    variants={imageVariants}
                    initial="initial"
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                    transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20 pointer-events-none" />
                </motion.div>

                {/* PILLAR 3/4: Elegant Floating Info Panel */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 30 }}
                  transition={{ delay: 0.12, duration: 0.5, ease: "easeOut" }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="bg-slate-950/45 backdrop-blur-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8)] rounded-3xl p-6 md:p-8 absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-sm md:max-w-lg text-left"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="p-2 bg-amber-500/10 border border-amber-500/25 rounded-lg text-amber-500">
                      <IconComponent className="w-5 h-5" />
                    </span>
                    <span className="text-amber-500 font-mono text-xs tracking-widest uppercase font-bold">
                      {slide.category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
                    {slide.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed text-xs md:text-sm mb-6 font-light">
                    {slide.description}
                  </p>

                  {/* Spec Row Grid */}
                  <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-4 mb-6">
                    {slide.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="space-y-0.5">
                        <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 block">
                          {spec.label}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#00ffc2] block">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Accent Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectCase) {
                        onSelectCase(slide.id);
                      } else {
                        // Default hash-based transition fallback
                        window.location.hash = `#case-studies`;
                      }
                    }}
                    className="group text-amber-500 uppercase tracking-widest text-[11px] font-bold hover:text-white transition-colors duration-300 flex items-center gap-2 cursor-pointer focus:outline-none"
                  >
                    <span>View Deployment Specs</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                  </button>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* PILLAR 2 Integration: Interactive Elastic Slider Navigation Controls inspired by React Bits */}
      <div className="w-full max-w-md px-6" id="elastic-range-controls">
        <ElasticIndexSlider 
          value={activeIndex} 
          onChange={setActiveIndex} 
          maxValue={CASE_STUDIES.length - 1} 
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>

    </div>
  );
}

interface ElasticIndexSliderProps {
  value: number;
  onChange: (val: number) => void;
  maxValue: number;
  onPrev: () => void;
  onNext: () => void;
}

function ElasticIndexSlider({ value, onChange, maxValue, onPrev, onNext }: ElasticIndexSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [region, setRegion] = useState<'middle' | 'left' | 'right'>('middle');
  const clientX = useMotionValue(0);
  const overflow = useMotionValue(0);
  const scale = useMotionValue(1);

  useMotionValueEvent(clientX, 'change', latest => {
    if (sliderRef.current) {
      const { left, right } = sliderRef.current.getBoundingClientRect();
      let newValue;

      if (latest < left) {
        setRegion('left');
        newValue = left - latest;
      } else if (latest > right) {
        setRegion('right');
        newValue = latest - right;
      } else {
        setRegion('middle');
        newValue = 0;
      }

      overflow.set(decay(newValue, MAX_OVERFLOW));
    }
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.buttons > 0 && sliderRef.current) {
      const { left, width } = sliderRef.current.getBoundingClientRect();
      let newValue = ((e.clientX - left) / width) * maxValue;
      newValue = Math.round(newValue); // Snapping steps indices (0, 1, 2)
      newValue = Math.min(Math.max(newValue, 0), maxValue);
      onChange(newValue);
      clientX.set(e.clientX);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    handlePointerMove(e);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = () => {
    animate(overflow, 0, { type: 'spring', bounce: 0.5 });
  };

  const currentPercent = (value / maxValue) * 100;

  return (
    <div className="flex flex-col items-center gap-3 w-full font-mono text-xs select-none">
      
      {/* Elastic Range component body */}
      <motion.div
        onHoverStart={() => animate(scale, 1.15)}
        onHoverEnd={() => animate(scale, 1)}
        onTouchStart={() => animate(scale, 1.15)}
        onTouchEnd={() => animate(scale, 1)}
        style={{ scale }}
        className="flex items-center gap-4 w-full justify-between"
      >
        {/* Left Arrow with Elastic response */}
        <motion.button
          onClick={onPrev}
          disabled={value === 0}
          animate={{
            scale: region === 'left' ? [1, 1.3, 1] : 1,
            opacity: value === 0 ? 0.25 : 1,
          }}
          transition={{ duration: 0.22 }}
          style={{
            x: useTransform(() => (region === 'left' ? -overflow.get() / scale.get() : 0))
          }}
          className="p-2 rounded-lg bg-slate-950/60 border border-white/5 text-amber-500 hover:text-white hover:border-amber-500/30 transition-colors duration-250 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        {/* Middle stretchable track */}
        <div
          ref={sliderRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
          className="relative flex items-center py-4 flex-grow cursor-grab active:cursor-grabbing touch-action-none"
        >
          <motion.div
            style={{
              scaleX: useTransform(() => {
                if (sliderRef.current) {
                  const { width } = sliderRef.current.getBoundingClientRect();
                  return 1 + overflow.get() / width;
                }
                return 1;
              }),
              scaleY: useTransform(overflow, [0, MAX_OVERFLOW], [1, 0.82]),
              transformOrigin: useTransform(() => {
                if (sliderRef.current) {
                  const { left, width } = sliderRef.current.getBoundingClientRect();
                  return clientX.get() < left + width / 2 ? 'right' : 'left';
                }
                return 'center';
              })
            }}
            className="w-full flex"
          >
            {/* Range slider tracks */}
            <div className="relative h-1.5 w-full bg-slate-900/80 border border-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-amber-500 shadow-[0_0_8px_#f48120]" 
                style={{ width: `${currentPercent}%` }}
              />
            </div>
          </motion.div>
        </div>

        {/* Right Arrow with Elastic response */}
        <motion.button
          onClick={onNext}
          disabled={value === maxValue}
          animate={{
            scale: region === 'right' ? [1, 1.3, 1] : 1,
            opacity: value === maxValue ? 0.25 : 1,
          }}
          transition={{ duration: 0.22 }}
          style={{
            x: useTransform(() => (region === 'right' ? overflow.get() / scale.get() : 0))
          }}
          className="p-2 rounded-lg bg-slate-950/60 border border-white/5 text-amber-500 hover:text-white hover:border-amber-500/30 transition-colors duration-250 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Numerical state metrics */}
      <div className="flex justify-between items-center w-full px-1 text-[11px] text-slate-500">
        <span className="uppercase text-slate-500 tracking-wider">Deployments Slider</span>
        <span className="text-amber-500 font-bold font-mono">
          Slide 0{value + 1} / 0{maxValue + 1}
        </span>
      </div>

    </div>
  );
}

function decay(value: number, max: number) {
  if (max === 0) {
    return 0;
  }
  const entry = value / max;
  const sigmoid = 2 * (1 / (1 + Math.exp(-entry)) - 0.5);
  return sigmoid * max;
}
