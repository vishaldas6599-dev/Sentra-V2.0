import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../LanguageContext';

interface CinematicRotatingTextProps {
  /**
   * Static prefix text before the rotating word
   */
  staticText?: string;
  /**
   * The list of words that rotate continuously
   */
  rotatingWords?: string[];
  /**
   * The interval between rotation ticks (ms)
   */
  interval?: number;
}

export function CinematicRotatingText({
  staticText = "Engineering Infrastructure which is",
  rotatingWords = ["INTELLIGENT", "SECURE", "SCALABLE", "ACCURATE", "RESILIENT"],
  interval = 3000
}: CinematicRotatingTextProps) {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cycle through the words at the set interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingWords.length);
    }, interval);
    return () => clearInterval(timer);
  }, [rotatingWords, interval]);

  // Keep translations for everything
  const localizedStatic = t(staticText);
  // Get index word translated
  const currentWord = rotatingWords[currentIndex];
  const localizedWord = t(currentWord);

  return (
    <div 
      className="relative w-full bg-transparent py-12 flex items-center justify-center overflow-hidden"
      id="cinematic-rotating-text-module"
    >
      {/* Decorative subtle radar beams */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      {/* Main Flex Flow Container */}
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-y-2 md:gap-x-6 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium leading-tight">
          
          {/* Pillar 3: Massive scale & clean prefix typography */}
          <span className="text-white drop-shadow-2xl select-none font-bold tracking-tight">
            {localizedStatic}
          </span>

          {/* Pillar 4: Width anchoring container preventing surrounding shifts */}
          <span className="inline-block relative h-[1.3em] min-w-[240px] sm:min-w-[340px] md:min-w-[420px] lg:min-w-[500px] text-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentIndex}
                initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -40, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center text-amber-500 font-extrabold tracking-tight drop-shadow-[0_0_25px_rgba(244,129,32,0.6)]"
              >
                {localizedWord}
              </motion.span>
            </AnimatePresence>
          </span>

        </div>
      </div>
    </div>
  );
}
