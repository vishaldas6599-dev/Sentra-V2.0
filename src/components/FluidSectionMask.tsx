import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface FluidSectionMaskProps {
  className?: string;
  waveColor?: string; // e.g. #f48120 or rgba(244, 129, 32, 0.1)
  height?: number; // height of the wave container in px
}

export default function FluidSectionMask({
  className = '',
  waveColor = '#f48120',
  height = 96
}: FluidSectionMaskProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);

  // Measure the scroll position of the window for high-performance parallax offset
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax translation: slide the wave path slightly to create fluid tracking depth
  const parallaxX = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const waveOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.45, 0.25]);

  useEffect(() => {
    let animationFrameId: number;
    const startTime = performance.now();

    const animateWave = (now: number) => {
      // Gentle horizontal wave speed formula
      setTime((now - startTime) / 1800);
      animationFrameId = requestAnimationFrame(animateWave);
    };

    animationFrameId = requestAnimationFrame(animateWave);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Compute a continuous fluid morph path using high-fidelity sine & cosine curves
  const getMorphingPath = () => {
    const waveCount = 3;
    const points: string[] = [];
    const width = 1440; // Virtual coordinate width

    // Start path at bottom-left corner
    points.push(`M 0 ${height}`);

    // Create segments traversing left-to-right
    for (let x = 0; x <= width; x += 30) {
      const angle = (x / width) * Math.PI * waveCount + time;
      // Unique combination of primary and dynamic sub-frequency waveforms
      const primarySin = Math.sin(angle);
      const subCos = Math.cos(angle * 1.7 + time * 0.8) * 0.35;
      
      const waveAmplitude = height * 0.38;
      const waveOffset = height * 0.5;
      const y = waveOffset + (primarySin + subCos) * waveAmplitude;
      
      if (x === 0) {
        points.push(`L 0 ${y}`);
      } else {
        const prevX = x - 30;
        const prevAngle = (prevX / width) * Math.PI * waveCount + time;
        const prevY = waveOffset + (Math.sin(prevAngle) + Math.cos(prevAngle * 1.7 + time * 0.8) * 0.35) * waveAmplitude;
        
        // Compute control points for standard smooth cubic-bezier interpolation
        const cpX1 = prevX + 10;
        const cpY1 = prevY;
        const cpX2 = x - 10;
        const cpY2 = y;
        points.push(`C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`);
      }
    }

    // Complete the closed loop to frame the bottom segment
    points.push(`L 1440 ${height}`);
    points.push(`L 0 ${height}`);
    points.push('Z');

    return points.join(' ');
  };

  // Compute a secondary, slightly delayed wave to create compound visual complexity
  const getSecondaryMorphingPath = () => {
    const waveCount = 2.4;
    const points: string[] = [];
    const width = 1440;
    const delayTime = time + 1.8; // shifted phase

    points.push(`M 0 ${height}`);
    for (let x = 0; x <= width; x += 30) {
      const angle = (x / width) * Math.PI * waveCount + delayTime;
      const primarySin = Math.sin(angle * 1.2);
      const subCos = Math.cos(angle * 2.2 + time * 0.4) * 0.25;
      
      const waveAmplitude = height * 0.25;
      const waveOffset = height * 0.6;
      const y = waveOffset + (primarySin + subCos) * waveAmplitude;
      
      if (x === 0) {
        points.push(`L 0 ${y}`);
      } else {
        const prevX = x - 30;
        const prevAngle = (prevX / width) * Math.PI * waveCount + delayTime;
        const prevY = waveOffset + (Math.sin(prevAngle * 1.2) + Math.cos(prevAngle * 2.2 + time * 0.4) * 0.25) * waveAmplitude;
        
        const cpX1 = prevX + 10;
        const cpY1 = prevY;
        const cpX2 = x - 10;
        const cpY2 = y;
        points.push(`C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`);
      }
    }

    points.push(`L 1440 ${height}`);
    points.push(`L 0 ${height}`);
    points.push('Z');

    return points.join(' ');
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none pointer-events-none ${className}`}
      style={{ height: `${height}px` }}
    >
      <motion.svg
        viewBox={`0 0 1440 ${height}`}
        preserveAspectRatio="none"
        className="absolute bottom-0 left-[-100px] w-[calc(100%+200px)] h-full block"
        style={{ x: parallaxX, opacity: waveOpacity }}
      >
        <defs>
          <linearGradient id="fluid-wave-gradient-primary" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={waveColor} stopOpacity="0.08" />
            <stop offset="60%" stopColor={waveColor} stopOpacity="0.03" />
            <stop offset="100%" stopColor={waveColor} stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="fluid-wave-gradient-secondary" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={waveColor} stopOpacity="0.04" />
            <stop offset="100%" stopColor={waveColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Ambient background highlight path */}
        <path
          d={getSecondaryMorphingPath()}
          fill="url(#fluid-wave-gradient-secondary)"
          className="transition-all duration-150 ease-out"
        />

        {/* Primary sharp foreground highlight path */}
        <path
          d={getMorphingPath()}
          fill="url(#fluid-wave-gradient-primary)"
          stroke={waveColor}
          strokeWidth="1.5"
          strokeOpacity="0.35"
          className="transition-all duration-150 ease-out"
        />
      </motion.svg>
    </div>
  );
}
