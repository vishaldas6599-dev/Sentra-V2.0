import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useTranslation } from '../LanguageContext';

interface CinematicScrollFloatProps {
  /**
   * The text prompt/mission statement to render cinematially.
   */
  text?: string;
  /**
   * Custom keywords that should be styled with the fiery amber brand highlight.
   */
  accents?: string[];
}

interface ScrollFloatWordProps {
  word: string;
  index: number;
  total: number;
  scrollYProgress: any;
  isAccent: boolean;
}

function ScrollFloatWord({ word, index, total, scrollYProgress, isAccent }: ScrollFloatWordProps) {
  // Stagger math designed to start after 15% and complete cleanly near 75% scroll depth
  const start = 0.15 + (index / total) * 0.45;
  const end = Math.min(start + 0.16, 0.85);

  // Smooth transforms using Framer Motion
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [90, 0]);
  const rotateX = useTransform(scrollYProgress, [start, end], [-55, 0]);

  return (
    <motion.span
      style={{
        opacity,
        y,
        rotateX,
        transformPerspective: 1000,
      }}
      className={`inline-block mx-2 sm:mx-3 my-1 sm:my-2 origin-bottom select-none ${
        isAccent
          ? 'text-amber-500 font-extrabold drop-shadow-[0_0_20px_rgba(245,158,11,0.45)] drop-shadow-amber'
          : 'text-white font-bold drop-shadow-2xl'
      }`}
    >
      {word}
    </motion.span>
  );
}

export function CinematicScrollFloat({
  text = "Securing the future of global infrastructure, one telemetry node at a time.",
  accents = ["infrastructure", "telemetry", "Securing", "global", "infraestructura", "telemetría", "Asegurando"]
}: CinematicScrollFloatProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  // Pillar 2: Track scroll with target ref and offset array
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Keep it fully localized & responsive
  const localizedText = t(text);
  const words = localizedText.split(/\s+/);

  return (
    <div 
      className="relative w-full h-[200vh] bg-transparent mt-12 mb-12" 
      ref={containerRef}
      id="cinematic-scroll-float-track"
    >
      {/* Sticky anchor tracking the middle layout view */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-transparent z-40">
        
        {/* Cinematic horizontal beam background lines or HUD indicators */}
        <div className="absolute inset-x-0 w-full flex flex-col items-center justify-between h-[30vh] pointer-events-none opacity-20">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          <div className="w-full p-4 flex justify-between items-center text-[8px] font-mono tracking-[0.3em] text-amber-500/60 uppercase">
            <span>[ SYSTEM: STREAMING MISSION STATUS ]</span>
            <span>[ FOCUS: INTERACTION DEPTH ]</span>
          </div>
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
        </div>

        {/* Cinematic Glowing Orb Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

        {/* Main interactive title stack */}
        <div className="px-6 max-w-6xl mx-auto w-full relative">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2 font-mono text-[9px] font-bold tracking-[0.25em] text-amber-500">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              {t("MISSION STATEMENT")}
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-medium text-center max-w-5xl mx-auto leading-[1.12] tracking-tight whitespace-normal break-words">
            {words.map((word, index) => {
              // Extract punctuation to perform clean matching
              const cleanWord = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase();
              const isAccent = accents.some(acc => cleanWord.includes(acc.toLowerCase()));
              return (
                <ScrollFloatWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={words.length}
                  scrollYProgress={scrollYProgress}
                  isAccent={isAccent}
                />
              );
            })}
          </h2>

          {/* Prompt indicating scroll tracking direction */}
          <div className="mt-12 text-center pointer-events-none flex flex-col items-center gap-2">
            <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-slate-400">
              {t("SCROLL TO REVEAL FULL TARGET NODE")}
            </span>
            <div className="w-[1.5px] h-10 bg-gradient-to-b from-amber-500 to-transparent animate-bounce mt-2" />
          </div>
        </div>

      </div>
    </div>
  );
}
