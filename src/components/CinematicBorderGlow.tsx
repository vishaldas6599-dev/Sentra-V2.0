import React, { useRef, useCallback, useEffect } from 'react';

// Custom interface schema mapping properties to the premium React Bits glow signature
export interface CinematicBorderGlowProps {
  children: React.ReactNode;
  className?: string;
  edgeSensitivity?: number; // Value 0-100 indicating closeness limit
  glowColor?: string; // HSL formatted string e.g. "24 90 54" for brand orange
  backgroundColor?: string; // Card background overlay color
  borderRadius?: number; // Border-radius corner curve clamp
  glowRadius?: number; // How far the ambient aura light blooms outward
  glowIntensity?: number; // Absolute multiplier for the glow opacity
  coneSpread?: number; // Cone percent spread width
  animated?: boolean; // Run the initial sweeping scan animation on mount
  colors?: string[]; // Array of hexadecimal layout color values
  fillOpacity?: number; // Glow interior background blur overlay index
}

// HSL regex parser to correctly map numeric degrees to the CSS custom property fields
function parseHSL(hslStr: string) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 24, s: 90, l: 54 }; // Fallback default represents #f48120
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

// Build standard modern opacity mappings to satisfy high-definition CSS filters
function buildGlowVars(glowColor: string, intensity: number): Record<string, string> {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10'];
  const vars: Record<string, string> = {};
  for (let i = 0; i < opacities.length; i++) {
    vars[`--glow-color${keys[i]}`] = `hsl(${base} / ${Math.min(opacities[i] * intensity, 100)}%)`;
  }
  return vars;
}

const GRADIENT_POSITIONS = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
const GRADIENT_KEYS = [
  '--gradient-one', 
  '--gradient-two', 
  '--gradient-three', 
  '--gradient-four', 
  '--gradient-five', 
  '--gradient-six', 
  '--gradient-seven'
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors: string[]): Record<string, string> {
  const vars: Record<string, string> = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] = `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`;
  }
  vars['--gradient-base'] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

// Ease calculations for the entrance scan sweeps
function easeOutCubic(x: number) { return 1 - Math.pow(1 - x, 3); }
function easeInCubic(x: number) { return x * x * x; }

interface AnimationProps {
  start?: number;
  end?: number;
  duration?: number;
  delay?: number;
  ease?: (x: number) => number;
  onUpdate: (v: number) => void;
  onEnd?: () => void;
}

function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, ease = easeOutCubic, onUpdate, onEnd }: AnimationProps) {
  const t0 = performance.now() + delay;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  setTimeout(() => requestAnimationFrame(tick), delay);
}

export function CinematicBorderGlow({
  children,
  className = '',
  edgeSensitivity = 25,
  glowColor = '24 90 54', // Represents Sentra orange/#f48120 HSL
  backgroundColor = '#0a0f1d', // Midnight layout color plate
  borderRadius = 24,
  glowRadius = 30,
  glowIntensity = 1.0,
  coneSpread = 25,
  animated = true,
  colors = ['#f48120', '#aa4d0a', '#ffd8bc'], // Highlight core spectrum keys
  fillOpacity = 0.35,
}: CinematicBorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const getCenterOfElement = useCallback((el: HTMLElement) => {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2];
  }, []);

  const getEdgeProximity = useCallback((el: HTMLElement, x: number, y: number) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    let kx = Infinity;
    let ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  }, [getCenterOfElement]);

  const getCursorAngle = useCallback((el: HTMLElement, x: number, y: number) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    const radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  }, [getCenterOfElement]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const edge = getEdgeProximity(card, x, y);
    const angle = getCursorAngle(card, x, y);

    card.style.setProperty('--edge-proximity', `${(edge * 100).toFixed(3)}`);
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`);
  }, [getEdgeProximity, getCursorAngle]);

  // Handle the diagnostic sweep sweep laser on initial load trigger
  useEffect(() => {
    if (!animated || !cardRef.current) return;
    const card = cardRef.current;
    const angleStart = 110;
    const angleEnd = 465;
    card.classList.add('sweep-active');
    card.style.setProperty('--cursor-angle', `${angleStart}deg`);

    animateValue({ duration: 600, onUpdate: v => card.style.setProperty('--edge-proximity', v.toFixed(3)) });
    animateValue({ ease: easeInCubic, duration: 1200, end: 50, onUpdate: v => {
      card.style.setProperty('--cursor-angle', `${((angleEnd - angleStart) * (v / 100) + angleStart).toFixed(3)}deg`);
    }});
    animateValue({ ease: easeOutCubic, delay: 1200, duration: 1800, start: 50, end: 100, onUpdate: v => {
      card.style.setProperty('--cursor-angle', `${((angleEnd - angleStart) * (v / 100) + angleStart).toFixed(3)}deg`);
    }});
    animateValue({ ease: easeInCubic, delay: 2000, duration: 1200, start: 100, end: 0,
      onUpdate: v => card.style.setProperty('--edge-proximity', v.toFixed(3)),
      onEnd: () => card.classList.remove('sweep-active'),
    });
  }, [animated]);

  const glowVars = buildGlowVars(glowColor, glowIntensity);
  const gradientVars = buildGradientVars(colors);

  const cssStyle = {
    '--card-bg': backgroundColor,
    '--edge-sensitivity': String(edgeSensitivity),
    '--border-radius': `${borderRadius}px`,
    '--glow-padding': `${glowRadius}px`,
    '--cone-spread': String(coneSpread),
    '--fill-opacity': String(fillOpacity),
    ...glowVars,
    ...gradientVars,
  } as React.CSSProperties;

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card group ${className}`}
      style={cssStyle}
      id="cinematic-border-glow-interactive-wrap"
    >
      <span className="edge-light" />
      <div className="border-glow-inner">
        {children}
      </div>
    </div>
  );
}
