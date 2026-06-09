import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PageRoute } from '../types';
import { Sparkles, ArrowRight, ShieldCheck, Database, Server, Radio } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  // Scattered reference
  floatX: number;
  floatY: number;
  floatAngle: number;
  floatSpeed: number;
  // Target Shield placement
  shieldX: number;
  shieldY: number;
  // Render styling
  size: number;
  color: string;
  alpha: number;
}

interface ParticleConvergenceCtaProps {
  onNavigate: (route: PageRoute) => void;
}

export function ParticleConvergenceCta({ onNavigate }: ParticleConvergenceCtaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0, active: false });
  const [convergeProgress, setConvergeProgress] = useState(0); // 0 (chaotic) to 1 (fully snapped shield)

  // Track dynamic window dimensions safely
  const [dimensions, setDimensions] = useState({ width: 1200, height: 500 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight || 500
        });
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    // Re-check after small delays to ensure layout settles
    const timer1 = setTimeout(handleResize, 100);
    const timer2 = setTimeout(handleResize, 500);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Monitor scroll progression to converge the particles
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Start converging when the top of the card enters the bottom offset of viewport
      const entryPoint = viewportHeight * 0.95;
      const exitPoint = viewportHeight * 0.15;

      const totalActiveScrollDistance = entryPoint - exitPoint;
      const currentElementDistance = rect.top - exitPoint;

      // Calculate progress percentage
      let progress = 1 - (currentElementDistance / totalActiveScrollDistance);
      progress = Math.max(0, Math.min(1, progress));

      // Standardize curve to escalate snap right at the bottom
      const stylizedProgress = Math.pow(progress, 1.35);
      setConvergeProgress(stylizedProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial trigger
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Native HTML5 Canvas particle loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High DPI Retina Scaling
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    ctx.scale(dpr, dpr);

    // Mouse events coordinate tracker
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const m = mouseRef.current;
      m.vx = x - m.lastX;
      m.vy = y - m.lastY;
      m.lastX = x;
      m.lastY = y;
      m.x = x;
      m.y = y;
      m.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Generate pristine math coordinates representing a Shield emblem centered inside canvas bounds
    const generateRelativeShieldPoints = (total: number): { x: number; y: number }[] => {
      const pts: { x: number; y: number }[] = [];
      
      // Outline paths (roughly 40% of points)
      const outlineCount = Math.floor(total * 0.45);
      
      // Top curve
      const topCount = Math.floor(outlineCount * 0.3);
      for (let i = 0; i < topCount; i++) {
        const pct = (i / (topCount - 1)) * 2 - 1; // -1 to 1
        const x = pct * 75;
        const y = -90 + Math.sin(pct * Math.PI) * -8;
        pts.push({ x, y });
      }

      // Vertical left/right edges
      const sideCount = Math.floor(outlineCount * 0.22);
      for (let i = 0; i < sideCount; i++) {
        const pct = i / (sideCount - 1); // 0 to 1
        const y = -90 + pct * 80;
        pts.push({ x: -75, y });
        pts.push({ x: 75, y });
      }

      // Bottom curved sweeper down to point
      const curveCount = Math.floor(outlineCount * 0.26);
      for (let i = 0; i < curveCount; i++) {
        const pct = i / (curveCount - 1); // 0 to 1
        const y = -10 + pct * 115;
        const xOffset = 75 * Math.pow(1 - pct, 0.62);
        pts.push({ x: -xOffset, y });
        if (xOffset > 0) {
          pts.push({ x: xOffset, y });
        }
      }

      // Inner emblem star/chevron (roughly 15% of points)
      const emblemCount = Math.floor(total * 0.15);
      for (let i = 0; i < emblemCount; i++) {
        const pct = (i / (emblemCount - 1)) * 2 - 1; // -1 to 1
        const x = pct * 36;
        const y = -30 + Math.abs(x) * 0.75;
        pts.push({ x, y });
      }
      
      // Inner cross vertical line
      const verticalCount = 10;
      for (let i = 0; i < verticalCount; i++) {
        pts.push({ x: 0, y: -70 + i * 5 });
      }

      // Remaining points form the internal horizontal support ribs/filler
      const remainingCount = total - pts.length;
      let addedFill = 0;
      let attempt = 0;

      while (addedFill < remainingCount && attempt < 1000) {
        attempt++;
        const testY = -85 + Math.random() * 190;
        let maxX = 70;
        if (testY > -10) {
          const t = (testY - (-10)) / 115;
          maxX = 70 * Math.pow(1 - t, 0.62);
        }

        const testX = (Math.random() * 2 - 1) * maxX;
        
        // Ensure some spacing between internal particles
        const minDistanceOk = pts.every(p => {
          const dx = p.x - testX;
          const dy = p.y - testY;
          return (dx * dx + dy * dy) > 12;
        });

        if (minDistanceOk) {
          pts.push({ x: testX, y: testY });
          addedFill++;
        }
      }

      return pts;
    };

    // Instantiate exactly 360 high-fidelity physical nodes
    const particleCount = 380;
    const shieldPoints = generateRelativeShieldPoints(particleCount);
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2 + 10;

    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const shieldPt = shieldPoints[i % shieldPoints.length];
      
      // Create random floating ambient orbits coordinates
      const floatAngle = Math.random() * Math.PI * 2;
      const floatSpeed = Math.random() * 0.3 + 0.12;
      const floatX = Math.random() * dimensions.width;
      const floatY = Math.random() * dimensions.height;

      // Color variation in safety-amber hue range
      const randSeed = Math.random();
      let color = '#f59e0b'; // safety-amber
      if (randSeed > 0.82) color = '#ffedd5'; // bright white amber tint
      else if (randSeed > 0.55) color = '#d97706'; // darker gold/amber
      else if (randSeed > 0.35) color = '#b45309'; // deep core rust

      particles.push({
        x: floatX,
        y: floatY,
        vx: 0,
        vy: 0,
        floatX,
        floatY,
        floatAngle,
        floatSpeed,
        shieldX: shieldPt.x,
        shieldY: shieldPt.y,
        size: Math.random() * 2 + 1.2,
        color,
        alpha: Math.random() * 0.45 + 0.45
      });
    }

    let animationId: number;
    let localScrollAlpha = convergeProgress;

    const render = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      // Interpolate progress smoothly to bypass sudden scroll steps
      localScrollAlpha += (convergeProgress - localScrollAlpha) * 0.12;

      const m = mouseRef.current;
      const time = Date.now() * 0.0012;

      // Breathe scaling factor
      const breatheScale = 1.0 + Math.sin(time * 1.5) * 0.038;

      particles.forEach((p, index) => {
        // Compute dynamic ambient paths
        p.floatAngle += 0.005;
        p.floatX += Math.cos(p.floatAngle) * p.floatSpeed;
        p.floatY += Math.sin(p.floatAngle) * p.floatSpeed * 0.5;

        // Wrap floating orbits
        if (p.floatX < 0) p.floatX = dimensions.width;
        if (p.floatX > dimensions.width) p.floatX = 0;
        if (p.floatY < 0) p.floatY = dimensions.height;
        if (p.floatY > dimensions.height) p.floatY = 0;

        // Form actual absolute targets according to scroll converge percentage
        const sX = centerX + p.shieldX * breatheScale;
        const sY = centerY + p.shieldY * breatheScale;

        const targetX = p.floatX * (1 - localScrollAlpha) + sX * localScrollAlpha;
        const targetY = p.floatY * (1 - localScrollAlpha) + sY * localScrollAlpha;

        // Dynamic Magnet physics calculation pulled to target
        const stiffness = localScrollAlpha > 0.15 ? 0.08 : 0.03;
        const damping = 0.88;

        const ax = (targetX - p.x) * stiffness;
        p.vx = (p.vx + ax) * damping;

        const ay = (targetY - p.y) * stiffness;
        p.vy = (p.vy + ay) * damping;

        // Tactile cursor velocity shatter logic
        let dx = m.x - p.x;
        let dy = m.y - p.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120 && m.active) {
          const pushForce = ((120 - dist) / 120);
          const angle = Math.atan2(p.y - m.y, p.x - m.x);
          
          // Shatter push away from mouse based on user swipe speed
          const rawSpeed = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
          const speedMultiplier = Math.max(1.5, Math.min(10, rawSpeed * 0.28));

          p.vx += Math.cos(angle) * pushForce * speedMultiplier * 1.5;
          p.vy += Math.sin(angle) * pushForce * speedMultiplier * 1.5;
        }

        // Apply updated coordinates
        p.x += p.vx;
        p.y += p.vy;

        // Render point
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // High intensity connections on converged states to draw structure lines
        if (localScrollAlpha > 0.45 && index < particles.length - 1) {
          // Connect closer snapped nodes in shield layout to draw metallic framing wires
          const nextP = particles[index + 1];
          const ldx = p.x - nextP.x;
          const ldy = p.y - nextP.y;
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy);

          if (ldist < 22) {
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.15)';
            ctx.lineWidth = 0.4;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(nextP.x, nextP.y);
            ctx.stroke();
          }
        }
      });

      // Reset global opacity
      ctx.globalAlpha = 1.0;

      // Render overlay indicator stats for high tech decoration
      if (localScrollAlpha > 0.1) {
        ctx.font = '8px monospace';
        ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.textAlign = 'center';
        
        const convergencePercent = Math.round(localScrollAlpha * 100);
        ctx.fillText(`SHIELD_STATE: ${convergencePercent}% ALIGNED`, centerX, centerY + 130);
        
        ctx.fillStyle = 'rgba(100, 116, 139, 0.4)';
        ctx.fillText(`MAPPED_NODES: ${particleCount} // STATIC_CONVERGED_OK`, centerX, centerY - 120);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [dimensions, convergeProgress]);

  return (
    <section 
      ref={containerRef}
      id="sentra-particle-convergence-cta"
      className="relative py-20 px-6 bg-transparent border-t border-white/5 overflow-hidden min-h-[580px] flex items-center justify-center"
    >
      {/* Dynamic Grid Strata Behind */}
      <div className="absolute inset-0 cyber-grid-fine opacity-[0.015] pointer-events-none" />

      {/* Underlaying physics particle simulation canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{ width: '100%', height: '100%', display: 'block' }}
      />

      {/* Foreground copy - absolutely centered floating ultra-glassmorphic HUD card */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 p-8 md:p-14 bg-slate-950/30 backdrop-blur-3xl border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] rounded-[2rem]">
        
        <div className="inline-flex items-center gap-3 justify-center">
          <span className="p-1 px-2.5 rounded bg-amber-500/10 border border-amber-500/20 font-mono text-[8.5px] uppercase tracking-[0.3em] text-amber-500 font-black animate-pulse flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-amber-500 animate-pulse" />
            SECURE INFRASTRUCTURE CONVERGENCE NODE
          </span>
        </div>

        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight leading-none text-glow-headline select-none">
            Ready to Secure <br />
            <span className="text-amber-500 text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600">
              Your Infrastructure?
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-sans font-light max-w-xl mx-auto leading-relaxed normal-case first-letter:uppercase">
            Deploy secure, military-grade sensing grids monitored by real-time digital twins. Maximize structural longevity, audit concrete fatigue, and predict environmental strain automatically.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 select-none">
          <button 
            onClick={() => onNavigate('contact')}
            className="px-8 py-3.5 bg-amber-500 text-white font-mono text-xs font-black uppercase tracking-wider rounded-xl hover:bg-amber-400 hover:shadow-[0_0_25px_rgba(244,129,32,0.45)] transition-all duration-300 flex items-center gap-2 cursor-pointer focus:outline-none shrink-0"
          >
            <span>Schedule Technical Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => onNavigate('products')}
            className="px-8 py-3.5 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-amber-500 font-mono text-xs font-black uppercase tracking-wider rounded-xl border border-amber-500/30 hover:border-amber-400 transition-all duration-300 flex items-center gap-2 cursor-pointer focus:outline-none shrink-0"
          >
            <span>Explore Sensor Catalog</span>
          </button>
        </div>

        {/* Live System Log Ticker */}
        <div className="flex justify-center items-center gap-6 pt-10 font-mono text-[8px] text-slate-600 uppercase select-none">
          <span className="flex items-center gap-1.5 font-bold text-slate-500">
            <Database className="w-3.5 h-3.5 text-amber-500/60" />
            DATA_LOGS_ONLINE
          </span>
          <span>●</span>
          <span className="flex items-center gap-1.5 font-bold text-slate-500">
            <Server className="w-3.5 h-3.5 text-amber-500/60" />
            TELEMETRY GATEWAY COMPLIANT
          </span>
        </div>

      </div>
    </section>
  );
}
