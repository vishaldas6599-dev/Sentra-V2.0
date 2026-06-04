import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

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

interface TiltedCardProps {
  item: CatalogItem;
  isSelected: boolean;
  onSelect: () => void;
  index?: number;
}

export default function TiltedCard({
  item,
  isSelected,
  onSelect,
  index = 0
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [sheenX, setSheenX] = useState(50);
  const [sheenY, setSheenY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  // Generate a distinct serial hex ID from index for the hardware node
  const serialID = `HW_NODE // 0x${(126 + index).toString(16).toUpperCase()}`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Exact cursor coordinate offsets from the element's top-left
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize coordinates from -0.5 to 0.5 relative to the center
    const xNormalized = (x / width) - 0.5;
    const yNormalized = (y / height) - 0.5;

    // Direct tilt angles up to 20 degrees for an extra deep 3D effect
    setRotateX(-yNormalized * 20);
    setRotateY(xNormalized * 20);

    // Dynamic light sheen movement
    setSheenX((x / width) * 100);
    setSheenY((y / height) * 100);
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      onClick={onSelect}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-48 cursor-pointer select-none ${
        isSelected
          ? 'bg-white/90 dark:bg-slate-900/90 border-amber-500 shadow-[0_10px_35px_-10px_rgba(244,129,32,0.25)]'
          : 'bg-white/40 dark:bg-slate-950/20 border-slate-200/60 dark:border-slate-800/80 hover:border-slate-350 dark:hover:border-slate-700'
      }`}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.02 : 1})`,
        transformStyle: 'preserve-3d',
        transition: isHovered 
          ? 'transform 100ms cubic-bezier(0.25, 1, 0.5, 1), border-color 300ms, background-color 300ms'
          : 'transform 400ms cubic-bezier(0.25, 1, 0.5, 1), border-color 300ms, background-color 300ms'
      }}
    >
      {/* Specular premium glass-sheen refraction layer */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 ease-out z-0"
        style={{
          background: `radial-gradient(circle 160px at ${sheenX}% ${sheenY}%, rgba(244, 129, 32, ${isSelected ? 0.22 : 0.12}) 0%, rgba(255, 255, 255, 0) 70%)`,
          opacity: isHovered ? 1 : 0.4,
          mixBlendMode: 'screen'
        }}
      />

      {/* Embedded subtle grid overlay representing localized sensory fields */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.015] dark:opacity-[0.03] z-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(244,129,32,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244,129,32,0.3) 1px, transparent 1px)',
          backgroundSize: '12px 12px'
        }}
      />

      {/* Header section with absolute 3D depth separation */}
      <div 
        className="relative z-10 w-full flex justify-between items-start mb-2" 
        style={{ transform: 'translateZ(25px)' }}
      >
        <div className="space-y-0.5">
          {/* Hardware Serial Monospace Key */}
          <span className="text-xs font-mono text-slate-450 dark:text-slate-500 tracking-wider font-bold block select-none">
            {serialID}
          </span>
          <h4 className={`text-sm font-display font-black uppercase tracking-tight transition-colors ${
            isSelected ? 'text-amber-500 text-glow-headline' : 'text-slate-950 dark:text-white'
          }`}>
            {item.name}
          </h4>
        </div>

        {/* Pulsing Safety-Amber Indicator Status node */}
        <div className="relative flex items-center justify-center shrink-0 w-4 h-4 mr-1">
          <span className="absolute w-2.5 h-2.5 rounded-full bg-amber-500 opacity-60 animate-ping" />
          <span className={`relative w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f48120]`} />
        </div>
      </div>

      {/* Main specification statement layout */}
      <p 
        className="text-xs text-slate-500 dark:text-slate-450 font-sans font-light leading-relaxed line-clamp-2 relative z-10 my-1 font-medium" 
        style={{ transform: 'translateZ(15px)' }}
      >
        {item.features[0] || 'High stability dynamic infrastructure telemetry support system.'}
      </p>

      {/* Monospace bottom telemetry stat dashboard metadata layout */}
      <div 
        className="w-full border-t border-black/5 dark:border-white/5 pt-2 flex justify-between items-center text-xs font-mono text-slate-450 dark:text-slate-500 uppercase tracking-widest relative z-10" 
        style={{ transform: 'translateZ(10px)' }}
      >
        <span className="font-semibold">RATE: {item.sampling.split(' ')[0]}</span>
        <span className={isSelected ? 'text-amber-600 dark:text-amber-400 font-bold text-glow-amber' : ''}>
          {isSelected ? 'ACTIVE_TRANS_OK' : 'DISPATCH_CMD'}
        </span>
      </div>
    </div>
  );
}
