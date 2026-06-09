import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { 
  Radio, 
  Activity, 
  Layers, 
  Cpu, 
  Flame, 
  LineChart, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { useTranslation } from '../LanguageContext';

interface WorkflowCard {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  metricValue: string;
  icon: any;
  glowColor: string;
}

interface ScrollStackCardProps {
  card: WorkflowCard;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function ScrollStackCard({ card, index, total, scrollYProgress }: ScrollStackCardProps) {
  const { t } = useTranslation();
  const IconComponent = card.icon;

  // Multi-step math to dynamically calculate scale, opacity, and blur transforms for overlapping stacked cards.
  // We want each card to remain at full scale and opacity until the next card starts overlapping it.
  const stepRatio = 1 / total;
  const startRatio = index * stepRatio;
  const endRatio = (index + 1) * stepRatio;

  // Dynamically generate the keyframes for scale, opacity, and blur transformation
  const inputValues: number[] = [];
  const scaleValues: number[] = [];
  const opacityValues: number[] = [];
  const blurValues: number[] = [];

  // Generate continuous progression mapping loops
  for (let s = 0; s <= total; s++) {
    const ratio = s * stepRatio;
    inputValues.push(ratio);

    if (s <= index) {
      // The card is on top, active, or entering
      scaleValues.push(1);
      opacityValues.push(1);
      blurValues.push(0);
    } else {
      // The card has been overlapped by subsequent steps
      const depth = s - index;
      const targetScale = Math.max(0.88, 1 - depth * 0.04);
      const targetOpacity = Math.max(0.12, 1 - depth * 0.28);
      const targetBlur = depth * 4;
      
      scaleValues.push(targetScale);
      opacityValues.push(targetOpacity);
      blurValues.push(targetBlur);
    }
  }

  // Bind transforms directly to motion hook
  const scale = useTransform(scrollYProgress, inputValues, scaleValues);
  const opacity = useTransform(scrollYProgress, inputValues, opacityValues);
  const blurValue = useTransform(scrollYProgress, inputValues, blurValues);
  const filter = useTransform(blurValue, (v) => v > 0 ? `blur(${v}px)` : 'none');

  return (
    <div 
      className="sticky top-28 sm:top-36 w-full flex items-center justify-center py-6 pointer-events-auto"
      style={{
        zIndex: 10 + index,
      }}
    >
      <motion.div
        style={{
          scale,
          opacity,
          filter,
          transformPerspective: 1200,
        }}
        // Pillar 3: High-end True Glassmorphism Styling Card Class
        className="group relative bg-slate-950/25 backdrop-blur-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.65)] rounded-[2rem] w-full max-w-5xl min-h-[460px] md:min-h-[480px] p-8 md:p-12 overflow-hidden flex flex-col justify-between transition-colors duration-300 select-none"
      >
        {/* Subtle radial inner glow background anchor */}
        <div 
          className="absolute -top-16 -left-16 w-48 h-48 rounded-full blur-[60px] opacity-10 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none"
          style={{ backgroundColor: card.glowColor }}
        />

        {/* Pillar 4: Massive Ultra-Faint Background Workflow Index Number */}
        <span className="absolute right-8 md:right-12 top-2 md:top-4 pointer-events-none font-display font-black text-8xl md:text-[11rem] text-white/[0.03] group-hover:text-white/[0.05] transition-colors duration-500 select-none">
          {card.index}
        </span>

        {/* Card Header and Badge row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:border-amber-500/30 group-hover:scale-105 transition-all duration-300 shadow-inner">
              <IconComponent className="w-6 h-6 text-amber-500 drop-shadow-[0_0_15px_rgba(244,129,32,0.5)]" />
            </div>
            <div className="space-y-0.5">
              <span className="block font-mono text-[9px] tracking-[0.25em] text-amber-500 drop-shadow-[0_0_15px_rgba(244,129,32,0.5)] font-extrabold uppercase">
                {t(card.subtitle)}
              </span>
              <span className="block font-sans text-xs text-white/40">
                {t("AXIS XD OPERATIONAL BLOCK")} {card.index}
              </span>
            </div>
          </div>

          {/* Connected state telemetry indicator badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[8px] text-emerald-400 font-extrabold tracking-wider uppercase">
              {t("LIVE NODE ONTIME")}
            </span>
          </div>
        </div>

        {/* Card Main Body */}
        <div className="py-8 space-y-4 flex-1 flex flex-col justify-center">
          <h3 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight leading-tight group-hover:text-amber-500 group-hover:drop-shadow-[0_0_15px_rgba(244,129,32,0.5)] transition-all duration-300">
            {t(card.title)}
          </h3>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans font-light max-w-3xl">
            {t(card.description)}
          </p>
        </div>

        {/* High quality metrics telemetry section */}
        <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-6 mt-auto">
          <div className="flex items-center gap-8">
            <div className="space-y-1">
              <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest leading-none">
                {t(card.metric)}
              </span>
              <span className="block text-lg font-extrabold text-amber-500 drop-shadow-[0_0_15px_rgba(244,129,32,0.5)] tracking-tight">
                {t(card.metricValue)}
              </span>
            </div>
            
            <div className="space-y-1 hidden sm:block">
              <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest leading-none">
                {t("STREAM TELEMETRY GATEWAY")}
              </span>
              <span className="block text-xs font-mono text-amber-500 drop-shadow-[0_0_15px_rgba(244,129,32,0.3)]">
                node-xxd-{card.index}.sentra-shm.in
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider font-bold">
              {t("SYSTEM ONLINE")}
            </span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
        </div>

      </motion.div>
    </div>
  );
}

export function CinematicScrollStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  // Pillar 2: useScroll linking offset across overall scrolling track height
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Pillar 1: Mapped Array of AXIS XD workflow payload
  const cards: WorkflowCard[] = [
    {
      index: "01",
      title: "Edge Hardware Integration",
      subtitle: "AXIS XD BASE STATION",
      description: "Deploying military-grade dynamic structural hardware strain nodes with multi-decade battery lifetimes, multi-channel high-frequency Analog-to-Digital Converters (ADCs), and extreme climate-shielded enclosures designed to capture micro-stresses on steel structures continuously.",
      metric: "DEPLOYMENT STATUS",
      metricValue: "COMPLETED (SLA 100%)",
      icon: Cpu,
      glowColor: "rgba(245, 158, 11, 0.35)"
    },
    {
      index: "02",
      title: "Spatial Telemetry Capture",
      subtitle: "COGNITIVE FREQUENCY LOGS",
      description: "Unicast high-frequency streaming of bridge deflection parameters, concrete mass internal pressure fluctuations, and wind velocity impacts into a secure global telemetry platform. Fully protected against transmission dropouts using local non-volatile cache arrays.",
      metric: "TELEMETRY CARRIER",
      metricValue: "8,250 NODES ACTIVE",
      icon: Radio,
      glowColor: "rgba(14, 165, 233, 0.35)"
    },
    {
      index: "03",
      title: "Real-Time Digital Twin Rendering",
      subtitle: "IMMERSIVE SPATIAL 3D DESK",
      description: "Dynamically mapping high-frequency real-time scalar sensor values right onto highly detailed interactive 3D structures (BIM Models). Utilizing custom shader layers to render intuitive color stresses on specific beams dynamically.",
      metric: "VIRTUAL TWIN MODEL",
      metricValue: "HIGH FEED RATIO (1:1)",
      icon: Layers,
      glowColor: "rgba(168, 85, 247, 0.35)"
    },
    {
      index: "04",
      title: "Predictive AI Diagnostics",
      subtitle: "MATRIC RESIDUAL LIFE ESTIMATIONS",
      description: "Custom deep neural network pipelines processing multi-year seismic trends, historical load stresses, and micro-fissure expansion rates. Delivering highly accurate predictive alerts to forecast structural maintenance cycles up to 180 days before failures materialize.",
      metric: "FORECAST INTEGRAL",
      metricValue: "CONFIDENCE RATE 99.4%",
      icon: LineChart,
      glowColor: "rgba(236, 72, 153, 0.35)"
    }
  ];

  return (
    <section 
      ref={containerRef} 
      // Pillar 1: high-height track wrapper inherited from parent
      className="relative w-full h-full bg-transparent flex flex-col pointer-events-none mt-16 mb-24"
      id="cinematic-products-scroll-stack"
    >
      {/* Scroll track top section info headers */}
      <div className="absolute top-0 inset-x-0 h-[20vh] max-w-4xl mx-auto text-center px-6 pt-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 select-none">
          <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span className="text-amber-500 font-mono text-[9px] font-extrabold tracking-[0.25em] uppercase">
            {t("AXIS XD OPERATIONAL PIPELINE")}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5vw font-display font-black text-white uppercase tracking-tight">
          {t("System Core Architecture")}
        </h2>
        <p className="text-slate-350 text-sm md:text-base font-light font-sans max-w-2xl mx-auto leading-relaxed">
          {t("Follow the journey of bridge physical data, tracked automatically, analyzed dynamically, and visualized via immersive spatial rendering.")}
        </p>
      </div>

      {/* The sticky tracking flow layout container */}
      <div className="w-full relative px-4 md:px-8 max-w-6xl mx-auto pt-[25vh]">
        {cards.map((card, idx) => (
          <ScrollStackCard
            key={card.index}
            card={card}
            index={idx}
            total={cards.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Scrolling guide footnote banner */}
      <div className="absolute bottom-12 inset-x-0 text-center flex flex-col items-center gap-2 select-none opacity-40">
        <HelpCircle className="w-4 h-4 text-slate-400" />
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">
          {t("KEEP SCROLLING FOR MORE ARCHITECTURAL BLOCKS")}
        </span>
      </div>
    </section>
  );
}
