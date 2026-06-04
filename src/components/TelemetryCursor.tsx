import { useEffect, useRef, useState } from 'react';

export function TelemetryCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  
  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  
  // Track currently snapped element
  const hoveredElRef = useRef<HTMLElement | null>(null);

  // Position, velocity, and dimensions using spring physics values
  const physicsRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    width: 32,
    height: 32,
    vw: 0,
    vh: 0,
    borderRadius: 9999,
    vr: 0,
    opacity: 0,
    dotOpacity: 1,
    isSnapped: false
  });

  useEffect(() => {
    // Detect mobile touch capability or absence of accurate hovering pointer
    const detectDeviceType = () => {
      const matchTouch = window.matchMedia('(hover: none)').matches;
      const forceTouch = navigator.maxTouchPoints > 1;
      setIsTouchDevice(matchTouch || forceTouch);
    };

    detectDeviceType();
    window.addEventListener('resize', detectDeviceType);

    if (isTouchDevice) return;

    // Direct DOM CSS insertion to cleanly eliminate default screen cursor globally
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      html, body, a, button, select, input, textarea, [role="button"], .cursor-pointer {
        cursor: none !important;
      }
    `;
    document.head.appendChild(styleEl);

    // Track mouse move coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      physicsRef.current.opacity = 1; // Reveal on move
    };

    // Auto-detect high-fidelity target elements for snapping interactions
    const handleMouseOver = (e: MouseEvent) => {
      let target = e.target as HTMLElement | null;
      while (target && target !== document.body) {
        if (
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.classList.contains('cursor-pointer') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('glass-panel') ||
          target.classList.contains('glass-panel-interactive') ||
          target.classList.contains('interactive-catalog-item')
        ) {
          hoveredElRef.current = target;
          return;
        }
        target = target.parentElement;
      }
    };

    const handleMouseLeave = () => {
      hoveredElRef.current = null;
    };

    const handleWindowLeave = () => {
      physicsRef.current.opacity = 0; // fade out custom cursor if user leaves viewport
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseLeave);
    document.addEventListener('mouseleave', handleWindowLeave);

    // Dynamic Physics render loop operating at maximum system frame rates
    let animId: number;

    const tick = () => {
      const p = physicsRef.current;
      const cursor = cursorRef.current;
      const dot = dotRef.current;
      const hoverEl = hoveredElRef.current;

      let targetX = mouseRef.current.x;
      let targetY = mouseRef.current.y;
      let targetW = 32;
      let targetH = 32;
      let targetR = 9999;
      let targetDotOpacity = 1;

      if (hoverEl) {
        // Elements bounding rect coords recalculation to adapt dynamically on scrolls/resizes
        const rect = hoverEl.getBoundingClientRect();
        targetX = rect.left + rect.width / 2;
        targetY = rect.top + rect.height / 2;
        // Snap padding offset around buttons
        targetW = rect.width + 12;
        targetH = rect.height + 12;
        targetR = 8; // morph into box with rounded corners
        targetDotOpacity = 0; // hide central core dot while snapped
        p.isSnapped = true;
      } else {
        p.isSnapped = false;
      }

      // 1. Position Physics (Spring equations: force = -k * x - c * v)
      const stiffness = p.isSnapped ? 0.28 : 0.14;
      const damping = p.isSnapped ? 0.72 : 0.62;

      const ax = (targetX - p.x) * stiffness;
      p.vx = (p.vx + ax) * damping;
      p.x += p.vx;

      const ay = (targetY - p.y) * stiffness;
      p.vy = (p.vy + ay) * damping;
      p.y += p.vy;

      // 2. Width Physics
      const aw = (targetW - p.width) * 0.26;
      p.vw = (p.vw + aw) * 0.62;
      p.width += p.vw;

      // 3. Height Physics
      const ah = (targetH - p.height) * 0.26;
      p.vh = (p.vh + ah) * 0.62;
      p.height += p.vh;

      // 4. Radius Morph Physics
      const ar = (targetR - p.borderRadius) * 0.22;
      p.vr = (p.vr + ar) * 0.62;
      p.borderRadius += p.vr;

      // 5. Opacity transitions
      p.dotOpacity += (targetDotOpacity - p.dotOpacity) * 0.2;

      // Write styled components properties straight into DOM nodes to avoid React re-render cycles
      if (cursor) {
        cursor.style.transform = `translate3d(${p.x - p.width / 2}px, ${p.y - p.height / 2}px, 0)`;
        cursor.style.width = `${p.width}px`;
        cursor.style.height = `${p.height}px`;
        cursor.style.borderRadius = `${p.borderRadius}px`;
        cursor.style.opacity = `${p.opacity}`;
        
        if (p.isSnapped) {
          cursor.style.borderColor = 'rgba(245, 158, 11, 0.85)';
          cursor.style.background = 'rgba(244, 129, 32, 0.08)';
          cursor.style.boxShadow = '0 0 15px rgba(244, 129, 32, 0.22)';
        } else {
          cursor.style.borderColor = 'rgba(245, 158, 11, 0.45)';
          cursor.style.background = 'none';
          cursor.style.boxShadow = 'none';
        }
      }

      if (dot) {
        dot.style.transform = `translate3d(${mouseRef.current.x - 3}px, ${mouseRef.current.y - 3}px, 0)`;
        dot.style.opacity = `${p.opacity * p.dotOpacity}`;
      }

      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', detectDeviceType);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseLeave);
      document.removeEventListener('mouseleave', handleWindowLeave);
      cancelAnimationFrame(animId);
      if (document.head.contains(styleEl)) {
        document.head.removeChild(styleEl);
      }
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Central Solid Safety-Amber Dot (follows mouse instant) */}
      <div 
        ref={dotRef}
        id="telemetry-cursor-center-dot"
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-amber-500 rounded-full pointer-events-none z-[10000] shadow-[0_0_8px_#f48120] transition-opacity duration-150"
      />

      {/* Trailing Spring Ring / Dynamic Morphing Box */}
      <div 
        ref={cursorRef}
        id="telemetry-cursor-spring-ring"
        className="fixed top-0 left-0 border border-amber-500/40 pointer-events-none z-[9999] transition-all duration-75 ease"
        style={{ willChange: 'transform, width, height, border-radius' }}
      >
        {/* Retractable crosshairs on snaps */}
        <div className="absolute top-0 left-0 w-1 h-[1px] bg-amber-500/25" />
        <div className="absolute top-0 left-0 h-1 w-[1px] bg-amber-500/25" />
        <div className="absolute bottom-0 right-0 w-1 h-[1px] bg-amber-500/25" />
        <div className="absolute bottom-0 right-0 h-1 w-[1px] bg-amber-500/25" />
      </div>
    </>
  );
}
