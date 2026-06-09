import { motion, useMotionValue, useTransform, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useTranslation } from '../LanguageContext';
import { MoveRight, Sparkles, HelpCircle } from 'lucide-react';

interface PhotoItem {
  id: number;
  caption: string;
  imageUrl: string;
  category: string;
}

interface CinematicPhotoStackProps {
  /**
   * Optional custom payload. If not provided, the default corporate payload is used.
   */
  items?: PhotoItem[];
}

export function CinematicPhotoStack({ items }: CinematicPhotoStackProps) {
  const { t } = useTranslation();

  // Pillar 1 Data Payload: Recent corporate deployments and events with high-quality unsplash images
  const defaultItems: PhotoItem[] = [
    {
      id: 1,
      caption: "GEO Business 2026 - Executive Registration & Floor Showcase",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
      category: "CONFERENCE"
    },
    {
      id: 2,
      caption: "APDTS Summit 2026 - Digital Twin & Scan-to-BIM Implementations",
      imageUrl: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800&auto=format&fit=crop",
      category: "SUMMIT"
    },
    {
      id: 3,
      caption: "JNTUK Kakinada - FEA/FLA Technical Presentation & Slide Management",
      imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
      category: "ACADEMIC"
    },
    {
      id: 4,
      caption: "Internal Training - Scan-to-CAD Workflow Sessions",
      imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop",
      category: "TRAINING"
    }
  ];

  const [stack, setStack] = useState<PhotoItem[]>(() => {
    return items || defaultItems;
  });

  // Track dragging to send top card to back
  const handleSendToBack = (id: number) => {
    setStack((prev) => {
      const newStack = [...prev];
      const index = newStack.findIndex((card) => card.id === id);
      if (index === -1) return prev;
      
      const [card] = newStack.splice(index, 1);
      // Put at the very bottom of the deck array so it renders behind the rest of the cards
      return [card, ...newStack];
    });
  };

  // Drag physics parameters wrapper for the top card
  const sensitivity = 150; // Drag threshold to send to back

  return (
    <div className="flex flex-col items-center justify-center py-10 w-full" id="cinematic-photo-stack-viewport">
      {/* Pillar 1 Container: Center the stack in a responsive wrapper with a perfectly transparent layout */}
      <div className="relative w-full max-w-sm md:max-w-md h-[460px] md:h-[500px] flex items-center justify-center mx-auto bg-transparent select-none p-4">
        
        {stack.map((card, idx) => {
          // The top card is rendered at the end of the array (idx === stack.length - 1)
          const isTop = idx === stack.length - 1;
          const posFromTop = stack.length - 1 - idx; // 0 for top, 1 for next down, 2 etc.

          // Pillar 2: 3D Fan Effect
          // Cards underneath the top card are slightly scaled down & rotated
          const rotationAngle = posFromTop === 0 ? 0 : posFromTop % 2 === 0 ? (posFromTop * 2) : -(posFromTop * 2);
          const targetScale = posFromTop === 0 ? 1 : 1 - posFromTop * 0.05;
          const targetY = posFromTop === 0 ? 0 : posFromTop * 6;

          return (
            <CardWithFramerMotion
              key={card.id}
              card={card}
              isTop={isTop}
              targetScale={targetScale}
              rotationAngle={rotationAngle}
              targetY={targetY}
              sensitivity={sensitivity}
              onSendToBack={() => handleSendToBack(card.id)}
            />
          );
        })}
      </div>

      {/* Pillar 4 Interaction Cue: Subtle, pulsing prompt to notify users it is interactive */}
      <motion.div 
        initial={{ opacity: 0.6 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center gap-3 mt-10 md:mt-12 text-amber-500 text-[10px] md:text-xs font-mono font-extrabold tracking-[0.25em] uppercase px-5 py-2 rounded-full border border-amber-500/10 bg-amber-500/5 select-none"
      >
        <Sparkles className="w-3.5 h-3.5 animate-spin-slow shrink-0" />
        <span>{t("DRAG OR SWIPE CARDS TO CYCLE DECK")}</span>
        <div className="flex items-center ml-1">
          <MoveRight className="w-4 h-4 ml-1 animate-bounce" />
        </div>
      </motion.div>
    </div>
  );
}

interface CardWithFramerMotionProps {
  card: PhotoItem;
  isTop: boolean;
  targetScale: number;
  rotationAngle: number;
  targetY: number;
  sensitivity: number;
  onSendToBack: () => void;
}

function CardWithFramerMotion({
  card,
  isTop,
  targetScale,
  rotationAngle,
  targetY,
  sensitivity,
  onSendToBack
}: CardWithFramerMotionProps) {
  const { t } = useTranslation();
  
  // Create motion values to track coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Pillar 2 swipe tilt: Rotates the top card when user drags it
  const rotateX = useTransform(y, [-200, 200], [20, -20]);
  const rotateY = useTransform(x, [-200, 200], [-25, 25]);
  const dragRotation = useTransform(x, [-300, 300], [-35, 35]);

  // Dynamic opacity when swiped far off-center
  const cardOpacity = useTransform(x, [-350, -200, 0, 200, 350], [0.3, 1, 1, 1, 0.3]);

  const handleDragEnd = (_event: any, info: any) => {
    const draggedFarEnough = 
      Math.abs(info.offset.x) > sensitivity || 
      Math.abs(info.offset.y) > sensitivity;

    if (draggedFarEnough) {
      onSendToBack();
    }
    
    // Reset spring to center
    x.set(0);
    y.set(0);
  };

  // Static styling for cards deep in the deck vs live physics styling on top card
  const style = isTop 
    ? {
        x,
        y,
        rotateX,
        rotateY,
        rotateZ: dragRotation,
        opacity: cardOpacity,
        zIndex: 40,
        cursor: 'grab'
      }
    : {
        rotateZ: rotationAngle,
        scale: targetScale,
        y: targetY,
        zIndex: 10 + targetScale * 10,
        pointerEvents: 'none' as const
      };

  return (
    <motion.div
      drag={isTop ? 'x' : false} // Allow horizontal dragging on top card
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      whileTap={isTop ? { cursor: 'grabbing', scale: 0.98 } : undefined}
      style={style}
      animate={!isTop ? {
        rotateZ: rotationAngle,
        scale: targetScale,
        y: targetY,
        transition: { type: 'spring', stiffness: 220, damping: 25 }
      } : undefined}
      // Pillar 3: Real Glassmorphism Standard Class
      className="absolute w-full h-full bg-slate-950/40 backdrop-blur-3xl border-2 border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.7)] rounded-3xl p-5 flex flex-col justify-between select-none"
    >
      {/* Technical telemetry corner headers */}
      <div className="flex items-center justify-between pointer-events-none pb-2 border-b border-white/5 select-none font-mono text-[8px] sm:text-[9px] tracking-widest text-[#00f0ff]/80 font-bold">
        <span className="flex items-center gap-1.5 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
          {t("SENTRA ARCHIVE NODE")} // {t(card.category)}
        </span>
        <span className="text-white/20">UPLINK_00{card.id}</span>
      </div>

      {/* Pillar 3 Image Treatment: Fully rounded with sheer white overlay */}
      <div className="relative w-full h-[76%] rounded-2xl overflow-hidden mt-2 pointer-events-none shadow-inner border border-white/5 bg-slate-900/40">
        <img
          src={card.imageUrl}
          alt={card.caption}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-2xl pointer-events-none select-none"
        />
        {/* Sheer white overlay to preserve cinematic color grade */}
        <div className="absolute inset-0 bg-white mix-blend-overlay opacity-10 rounded-2xl pointer-events-none" />
        
        {/* Subtle decorative target reticle */}
        <div className="absolute top-4 right-4 w-5 h-5 border border-white/20 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-[#00f0ff] rounded-full animate-ping" />
        </div>
      </div>

      {/* Pillar 4 Caption: display exact event caption */}
      <div className="pt-3 flex flex-col justify-end text-center flex-grow pointer-events-none selection:bg-transparent">
        <h4 className="text-sm sm:text-[15px] font-display font-black text-white hover:text-amber-500 tracking-tight leading-tight line-clamp-1 uppercase">
          {t(card.caption)}
        </h4>
        <div className="flex items-center justify-between text-[8px] sm:text-[9.5px] font-mono text-slate-400 mt-2">
          <span className="uppercase">{t("SENTRA_HQ_FIELD_DOC")}</span>
          <span className="text-amber-500 font-extrabold tracking-wider">{t("VERIFIED SYSTEM RECORD")}</span>
        </div>
      </div>
    </motion.div>
  );
}
