import React, { useRef, useEffect, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { motion, useMotionValue, useSpring, useVelocity, useTransform, AnimatePresence } from 'motion/react';

export interface FlowingMenuItem {
  link?: string;
  text: string;
  image: string;
  sub: string;
}

export interface CinematicFlowingMenuProps {
  items?: FlowingMenuItem[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
  onItemSelect?: (idx: number) => void;
}

export function CinematicFlowingMenu({
  items = [],
  speed = 12,
  textColor = '#cbd5e1', // slate-300
  bgColor = 'transparent',
  marqueeBgColor = '#f48120', // Sentra Orange background for active swipe
  marqueeTextColor = '#ffffff',
  borderColor = 'rgba(255, 255, 255, 0.05)',
  onItemSelect
}: CinematicFlowingMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Framer Motion Cursor Tracking (PILLAR 2)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Physics-based spring config for heavy fluid response
  const springConfig = { stiffness: 100, damping: 20, mass: 0.8 };
  const trailX = useSpring(mouseX, springConfig);
  const trailY = useSpring(mouseY, springConfig);

  // Velocity tracking for aerodynamic tilt (PILLAR 2)
  const xVelocity = useVelocity(mouseX);
  const yVelocity = useVelocity(mouseY);

  // Dynamic parallax skew transforms, capped for safety
  const rotateY = useTransform(xVelocity, [-1200, 1200], [-10, 10]);
  const rotateX = useTransform(yVelocity, [-1200, 1200], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Offset standard floating image slightly to center under pointer
    mouseX.set(e.clientX - rect.left - 160); // 160 is half code of w-80 (320px)
    mouseY.set(e.clientY - rect.top - 192);  // 192 is half code of h-96 (384px)
  };

  const handleMouseLeaveContainer = () => {
    setHoveredIdx(null);
  };

  return (
    <div
      ref={containerRef}
      className="flowing-menu-wrap relative min-h-[400px] flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: bgColor }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeaveContainer}
      id="cinematic-flowing-menu-container"
    >
      {/* Pillar 1 Container Gap */}
      <nav className="flowing-menu w-full max-w-5xl z-10 relative flex flex-col gap-6 md:gap-8">
        {items.map((item, idx) => (
          <MenuItem
            key={idx}
            idx={idx}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
            isParentHovered={hoveredIdx !== null}
            isCurrentHovered={hoveredIdx === idx}
            onMouseEnter={() => {
              setHoveredIdx(idx);
              if (onItemSelect) onItemSelect(idx);
            }}
            onMouseLeave={() => setHoveredIdx(null)}
          />
        ))}
      </nav>

      {/* Floating Image Glass Mask with Top-most z-50 stack (PILLAR 2 & 3) */}
      <AnimatePresence>
        {hoveredIdx !== null && (
          <motion.div
            style={{
              x: trailX,
              y: trailY,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              perspective: 1000
            }}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
            className="bg-slate-950/45 backdrop-blur-md border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.8)] rounded-3xl overflow-hidden w-80 h-96 absolute pointer-events-none z-50 flex items-center justify-center hidden md:flex"
            id="flowing-menu-floating-pane"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/35 to-transparent z-10 pointer-events-none" />
            <img
              src={items[hoveredIdx].image}
              alt={items[hoveredIdx].text}
              className="object-cover w-full h-full mix-blend-luminosity opacity-80"
              referrerPolicy="no-referrer"
            />
            {/* Ambient indicator inside the floating frame */}
            <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1">
              <span className="text-[9px] font-mono tracking-widest text-[#f48120] uppercase font-black">
                PREVIEW CORE NODE // 0{hoveredIdx + 1}
              </span>
              <p className="text-sm font-display font-medium text-white uppercase tracking-tight">
                {items[hoveredIdx].sub}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MenuItemProps extends FlowingMenuItem {
  idx: number;
  speed: number;
  textColor: string;
  marqueeBgColor: string;
  marqueeTextColor: string;
  borderColor: string;
  isParentHovered: boolean;
  isCurrentHovered: boolean;
  onMouseEnter: (ev: React.MouseEvent) => void;
  onMouseLeave: (ev: React.MouseEvent) => void;
}

function MenuItem({
  idx,
  link = '#',
  text,
  sub,
  image,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
  isParentHovered,
  isCurrentHovered,
  onMouseEnter,
  onMouseLeave
}: MenuItemProps) {
  const itemRef = useRef<HTMLAnchorElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(4);

  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return;

      const marqueeContent = marqueeInnerRef.current.querySelector('.flowing-marquee__part') as HTMLElement;
      if (!marqueeContent) return;

      const contentWidth = marqueeContent.offsetWidth;
      const viewportWidth = window.innerWidth;

      const needed = Math.ceil(viewportWidth / (contentWidth || 200)) + 2;
      setRepetitions(Math.max(4, needed));
    };

    calculateRepetitions();
    window.addEventListener('resize', calculateRepetitions);
    return () => window.removeEventListener('resize', calculateRepetitions);
  }, [text, image]);

  useEffect(() => {
    const setupMarquee = () => {
      if (!marqueeInnerRef.current) return;

      const marqueeContent = marqueeInnerRef.current.querySelector('.flowing-marquee__part') as HTMLElement;
      if (!marqueeContent) return;

      const contentWidth = marqueeContent.offsetWidth;
      if (contentWidth === 0) return;

      if (animationRef.current) {
        animationRef.current.kill();
      }

      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: 'none',
        repeat: -1
      });
    };

    const timer = setTimeout(setupMarquee, 60);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [text, image, repetitions, speed]);

  // Lead UI/UX Motion Architect: Coordinate swaps with staggered variants
  const itemVariants = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const textVariants = {
    initial: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
    hover: {
      y: -40,
      opacity: 0,
      scale: 0.96,
      transition: {
        duration: 0.38,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  const marqueeContainerVariants = {
    initial: {
      y: "101%",
      opacity: 0,
    },
    hover: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.44,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  const marqueeInnerVariants = {
    initial: {
      scale: 0.94,
      opacity: 0,
    },
    hover: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        delay: 0.08,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  // PILLAR 4 styling decisions
  // - active transitions to text-white.
  // - unhovered items dim further to text-slate-700 when another is active.
  let textClass = 'text-slate-400';
  if (isParentHovered) {
    textClass = isCurrentHovered ? 'text-white' : 'text-slate-700';
  }

  return (
    <motion.a 
      ref={itemRef}
      href={link}
      className="flowing-menu__item group relative w-full overflow-hidden rounded-2xl border border-white/5 bg-slate-950/20 hover:border-[#f48120]/30 transition-all duration-300 cursor-pointer block" 
      style={{ borderColor }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={(e) => {
        if (link === '#') {
          e.preventDefault();
        }
      }}
      variants={itemVariants}
      initial="initial"
      animate={isCurrentHovered ? "hover" : "initial"}
    >
      {/* PILLAR 1: Dimensions py-6 md:py-8 | PILLAR 2: Foreground Layer Text z-10 pointer-events-none */}
      <motion.div
        variants={textVariants}
        className={`w-full py-6 md:py-8 px-6 md:px-10 relative z-10 pointer-events-none transition-colors duration-300 flex items-center justify-start ${textClass}`}
      >
        <span className="flex items-center gap-4 select-none pl-2 md:pl-4 group-hover:pl-8 transition-all duration-500">
          {/* Pulsing indicator based on Sentra Orange brand color */}
          <span className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#f48120] opacity-0 group-hover:opacity-100 transition-all duration-500 scale-0 group-hover:scale-100 shrink-0" />
          <span className="font-mono text-sm md:text-lg opacity-40 group-hover:opacity-100 mr-2">0{idx + 1}</span>
          <span className="font-display font-bold uppercase tracking-tighter text-2xl sm:text-3xl md:text-5xl">{text}</span>
        </span>
      </motion.div>

      {/* PILLAR 2: Background Layer Marquee z-0 | PILLAR 3: Clipped Marquee rounded-2xl overflow-hidden parent wrapper */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-2xl">
        <motion.div 
          variants={marqueeContainerVariants}
          className="flowing-marquee absolute inset-0 w-full h-full flex items-center" 
          style={{ backgroundColor: marqueeBgColor }}
        >
          <div className="flowing-marquee__inner-wrap w-full h-full flex items-center">
            <motion.div 
              variants={marqueeInnerVariants}
              className="flowing-marquee__inner" 
              ref={marqueeInnerRef} 
              aria-hidden="true"
            >
              {[...Array(repetitions)].map((_, rIdx) => (
                <div className="flowing-marquee__part" key={rIdx} style={{ color: marqueeTextColor }}>
                  <span className="font-display font-black text-xl sm:text-2xl md:text-3xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">{text}</span>
                  <div className="flowing-marquee__img" style={{ backgroundImage: `url(${image})` }} />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.a>
  );
}

export default CinematicFlowingMenu;
