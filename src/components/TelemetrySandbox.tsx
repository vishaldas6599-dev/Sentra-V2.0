import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Activity, ShieldCheck, Heart, Sliders, CheckSquare } from 'lucide-react';

interface TelemetrySandboxProps {
  selectedProduct: string;
}

export function TelemetrySandbox({ selectedProduct }: TelemetrySandboxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);
  const animationFrameId = useRef<number | null>(null);

  // Derive static marketing-safe wave behavior emphasizing reliability and absolute precision
  const getProductSpecRepresentation = (prod: string) => {
    const p = prod.toLowerCase();
    if (p.includes('vibration') || p.includes('accelerometer')) {
      return {
        type: 'vibration',
        frequency: 0.12,
        amplitude: 25,
        speed: 0.04,
        color: '#00ffc2',
        label: "Damped Sinusoidal Resonance Wave",
        description: "Standard model illustrating continuous harmonic structural compliance without stress fatigue."
      };
    } else if (p.includes('tiltmeter') || p.includes('strain') || p.includes('gauge')) {
      return {
        type: 'tilt',
        frequency: 0.03,
        amplitude: 15,
        speed: 0.015,
        color: '#00f0ff',
        label: "Stable Calibration Baseline",
        description: "Zero-drift micro-deflection tracking showing optimal thermal equilibrium."
      };
    } else if (p.includes('event')) {
      return {
        type: 'event',
        frequency: 0.08,
        amplitude: 30,
        speed: 0.03,
        color: '#ef4444',
        label: "Decaying Shock Response Profile",
        description: "Transient dampening model illustrating rapid absorption of structural impacts."
      };
    } else if (p.includes('gnss')) {
      return {
        type: 'gnss',
        frequency: 0.01,
        amplitude: 8,
        speed: 0.01,
        color: '#fbbf24',
        label: "2mm Precision Positioning Baseline",
        description: "Statistically stabilized high-clarity carrier phase tracking representation."
      };
    } else {
      // Default communication / digital logger profiles
      return {
        type: 'comms',
        frequency: 0.06,
        amplitude: 20,
        speed: 0.035,
        color: '#a855f7',
        label: "Encrypted Data Packet Serialization Wave",
        description: "Pristine binary communication envelope matching TLS 1.3 standards."
      };
    }
  };

  const spec = getProductSpecRepresentation(selectedProduct);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resizeCanvas();

    const handleResize = () => resizeCanvas();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const width = canvas.width / devicePixelRatio;
      const height = canvas.height / devicePixelRatio;

      ctx.clearRect(0, 0, width, height);

      // Stable premium grid pattern
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 20;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Safe baseline line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();
      ctx.setLineDash([]); // reset

      // Render Perfectly Stable Mathematical Curve (With absolutely NO noise jitter)
      ctx.strokeStyle = spec.color;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 8;
      ctx.shadowColor = spec.color;
      ctx.beginPath();

      phaseRef.current += spec.speed;

      for (let x = 0; x < width; x++) {
        const xOffset = x * spec.frequency - phaseRef.current;
        let y = height / 2;

        if (spec.type === 'vibration') {
          // Perfectly clean composite waves with zero jitter noise
          y += Math.sin(xOffset) * spec.amplitude + 
               Math.cos(xOffset * 2.2) * (spec.amplitude / 3);
        } else if (spec.type === 'tilt') {
          // Micro static curve
          y += Math.sin(xOffset) * spec.amplitude;
        } else if (spec.type === 'event') {
          // Smooth decay wave envelope
          const center = width / 2;
          const dist = Math.abs(x - center);
          const envelope = Math.max(0, 1 - dist / 90);
          y += Math.sin(xOffset * 2.5) * spec.amplitude * envelope;
        } else if (spec.type === 'gnss') {
          y += Math.sin(xOffset * 0.5) * spec.amplitude;
        } else {
          // Clean square / digital wave
          const sq = Math.sin(xOffset) > 0 ? 1 : -1;
          y += sq * spec.amplitude;
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Draw stable parameters (No changing numbers or dynamic coordinates)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.font = '8px monospace';
      ctx.fillText(`STATUS: COMPLIANT`, 15, 25);
      ctx.fillText(`BASELINE: CALIBRATED (100% SECURE)`, 15, 38);

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [selectedProduct, spec]);

  return (
    <div className="glass-panel p-5 border border-white/5 rounded-2xl relative overflow-hidden bg-black/40">
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-brand-teal" />
          <span className="text-xs font-mono tracking-widest text-white/55 uppercase font-bold">Calibration Behavior Curve</span>
        </div>
        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded uppercase border" style={{ borderColor: `${spec.color}25`, color: spec.color }}>
          {spec.type.toUpperCase()}_MODEL
        </span>
      </div>

      <div className="relative h-24 w-full my-3">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="flex flex-col gap-1.5 pt-1">
        <span className="text-xs font-mono text-white/30 uppercase tracking-widest font-semibold">Digital Model Representation</span>
        <span className="text-xs text-white/70 uppercase font-display font-black tracking-wide">
          {spec.label}
        </span>
        <p className="text-xs text-white/40 leading-relaxed font-sans font-medium italic">
          "{spec.description}"
        </p>
      </div>
    </div>
  );
}
