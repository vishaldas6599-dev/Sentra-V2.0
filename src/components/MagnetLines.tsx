import { useRef, useEffect, useMemo } from 'react';

interface MagnetLinesProps {
  rows?: number;
  columns?: number;
  containerSize?: string;
  lineColor?: string;
  lineWidth?: string;
  lineHeight?: string;
  baseAngle?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function MagnetLines({
  rows = 9,
  columns = 9,
  containerSize = '100%',
  lineColor = '#475569', // low-contrast slate-grey
  lineWidth = '2px',
  lineHeight = '24px',
  baseAngle = -10,
  className = '',
  style = {}
}: MagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll('span');

    const onPointerMove = (e: PointerEvent) => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.x + rect.width / 2;
        const centerY = rect.y + rect.height / 2;

        const b = e.clientX - centerX;
        const a = e.clientY - centerY;
        const c = Math.sqrt(a * a + b * b) || 1;
        const r = ((Math.acos(b / c) * 180) / Math.PI) * (e.clientY > centerY ? 1 : -1);

        const htmlItem = item as HTMLElement;
        htmlItem.style.setProperty('--rotate', `${r}deg`);

        // Calculate proximity illumination: strands closest to pointer glow in safety amber
        // Max range for amber glow: 130px
        const maxGlowDistance = 140;
        if (c < maxGlowDistance) {
          const factor = 1 - c / maxGlowDistance; // 0 (far) to 1 (close)
          
          // Animate the strand background from slate slate-gray to radiant safety orange/amber (#f48120)
          const rColor = Math.round(71 + (244 - 71) * factor);
          const gColor = Math.round(85 + (129 - 85) * factor);
          const bColor = Math.round(105 + (32 - 105) * factor);
          
          htmlItem.style.backgroundColor = `rgb(${rColor}, ${gColor}, ${bColor})`;
          htmlItem.style.transform = `rotate(var(--rotate)) scale(1.15)`;
          htmlItem.style.opacity = `${0.35 + 0.65 * factor}`;
          htmlItem.style.boxShadow = `0 0 ${12 * factor}px rgba(244, 129, 32, ${0.9 * factor})`;
        } else {
          // Default slate-gray low-contrast style
          htmlItem.style.backgroundColor = lineColor;
          htmlItem.style.transform = `rotate(var(--rotate)) scale(1)`;
          htmlItem.style.opacity = '0.35';
          htmlItem.style.boxShadow = 'none';
        }
      });
    };

    window.addEventListener('pointermove', onPointerMove);

    // Initial position trigger to orient lines
    if (items.length) {
      const middleIndex = Math.floor(items.length / 2);
      const rect = items[middleIndex].getBoundingClientRect();
      onPointerMove({ clientX: rect.x, clientY: rect.y } as any);
    }

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [rows, columns, lineColor]);

  const total = rows * columns;
  const spans = useMemo(() => {
    return Array.from({ length: total }, (_, i) => (
      <span
        key={i}
        style={{
          '--rotate': `${baseAngle}deg`,
          backgroundColor: lineColor,
          width: lineWidth,
          height: lineHeight,
          display: 'block',
          transformOrigin: 'center',
          willChange: 'transform, background-color, box-shadow, opacity',
          transform: 'rotate(var(--rotate))',
          opacity: 0.35,
          transition: 'transform 0.15s ease-out, background-color 0.15s ease-out, opacity 0.15s ease-out'
        } as React.CSSProperties}
      />
    ));
  }, [total, baseAngle, lineColor, lineWidth, lineHeight]);

  return (
    <div
      ref={containerRef}
      className={`magnet-lines-grid ${className}`}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        justifyItems: 'center',
        alignItems: 'center',
        width: containerSize,
        height: containerSize,
        ...style
      }}
    >
      {spans}
    </div>
  );
}
