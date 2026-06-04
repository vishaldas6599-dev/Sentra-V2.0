import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  ox: number; // original X reference
  oy: number; // original Y reference
  vx: number;
  vy: number;
  r: number;
  speedFactor: number;
  intensity: number;
}

export function NetworkMeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Track mouse coordinate
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // High DPI Canvas Scaling adjustment
    const dpr = window.devicePixelRatio || 1;
    canvas.width = windowSize.width * dpr;
    canvas.height = windowSize.height * dpr;
    ctx.scale(dpr, dpr);

    // Build adaptive grid node layout depending on screen size
    const particles: Particle[] = [];
    const nodeCount = Math.min(110, Math.floor((windowSize.width * windowSize.height) / 14000));
    
    for (let i = 0; i < nodeCount; i++) {
      const rx = Math.random() * windowSize.width;
      const ry = Math.random() * windowSize.height;
      particles.push({
        x: rx,
        y: ry,
        ox: rx,
        oy: ry,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 2 + 1,
        speedFactor: Math.random() * 0.08 + 0.02,
        intensity: 0
      });
    }

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, windowSize.width, windowSize.height);

      const m = mouseRef.current;
      const maxPullDistance = 220;
      const connectionDistance = 115;

      // Update Particle Coordinates
      particles.forEach((p) => {
        // Continuous organic base micro-drift
        p.ox += p.vx;
        p.oy += p.vy;

        // Wrap around boundaries
        if (p.ox < 0) p.ox = windowSize.width;
        if (p.ox > windowSize.width) p.ox = 0;
        if (p.oy < 0) p.oy = windowSize.height;
        if (p.oy > windowSize.height) p.oy = 0;

        // Magnetic Pull Math
        let dx = m.x - p.ox;
        let dy = m.y - p.oy;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxPullDistance && m.active) {
          // Bending force factor: higher closer to the actual cursor
          const pullFactor = (maxPullDistance - dist) / maxPullDistance;
          const targetX = p.ox + dx * pullFactor * 0.28;
          const targetY = p.oy + dy * pullFactor * 0.28;

          // Euler Integration smoothing node transition
          p.x += (targetX - p.x) * 0.15;
          p.y += (targetY - p.y) * 0.15;
          
          // Elevate glow opacity intensity
          p.intensity += (pullFactor - p.intensity) * 0.1;
        } else {
          // Return smoothly to base coordinates
          p.x += (p.ox - p.x) * p.speedFactor;
          p.y += (p.oy - p.y) * p.speedFactor;
          p.intensity += (0 - p.intensity) * 0.05;
        }
      });

      // Render lines connecting close nodes
      ctx.lineWidth = 0.65;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const ldx = p1.x - p2.x;
          const ldy = p1.y - p2.y;
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy);

          if (ldist < connectionDistance) {
            const alphaFactor = (connectionDistance - ldist) / connectionDistance;
            const avgIntensity = (p1.intensity + p2.intensity) / 2;

            if (avgIntensity > 0.08) {
              // Glimmering amber network line segment
              ctx.strokeStyle = `rgba(245, 158, 11, ${alphaFactor * (0.04 + avgIntensity * 0.22)})`;
            } else {
              // Ultra subtle base network mapping
              ctx.strokeStyle = `rgba(71, 85, 105, ${alphaFactor * 0.075})`;
            }

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Render nodes as precise circuit junction markers
      particles.forEach((p) => {
        if (p.intensity > 0.1) {
          // Glow and render node in safety-amber
          ctx.shadowBlur = p.intensity * 6;
          ctx.shadowColor = '#f59e0b';
          ctx.fillStyle = `rgba(255, 255, 255, ${p.intensity * 0.65 + 0.35})`;
          
          // Render as a tiny micro-plus/crosshair instead of simple dot
          ctx.strokeStyle = `rgba(244, 129, 32, ${p.intensity + 0.2})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          const size = 3 + p.intensity * 1.5;
          ctx.moveTo(p.x - size, p.y);
          ctx.lineTo(p.x + size, p.y);
          ctx.moveTo(p.x, p.y - size);
          ctx.lineTo(p.x, p.y + size);
          ctx.stroke();

          // Small core node dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = '#f59e0b';
          ctx.fill();
        } else {
          // Standard cold-state nodes
          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(71, 85, 105, 0.22)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Remove shadow offsets for subsequent passes
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [windowSize]);

  return (
    <canvas 
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen"
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
