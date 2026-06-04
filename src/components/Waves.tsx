import { useEffect, useRef, useState } from 'react';
import { Activity, Radio, Cpu, Target, HelpCircle, HardDrive } from 'lucide-react';
import ShinyText from './ShinyText';

interface MetricAnchor {
  label: string;
  value: string;
  desc: string;
}

interface WavesProps {
  studyId: 'bridgepulse' | 'railways' | 'chenab';
  title: string;
  metrics: MetricAnchor[];
  location: string;
}

export function Waves({ studyId, title, metrics, location }: WavesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef1 = useRef<SVGPathElement | null>(null);
  const pathRef2 = useRef<SVGPathElement | null>(null);
  const pathRef3 = useRef<SVGPathElement | null>(null);
  const peakIndicatorRef = useRef<SVGCircleElement | null>(null);

  const [hoverRipple, setHoverRipple] = useState<number>(0);
  const [activeSensor, setActiveSensor] = useState<string>(
    studyId === 'chenab' ? 'CH_ARC_N12' : (studyId === 'railways' ? 'IR_GIRDER_08' : 'BP_PIER_C1')
  );
  const [hoveredMetricIdx, setHoveredMetricIdx] = useState<number | null>(null);

  // Define structural coordinates and outline paths for each study
  const structuralOutlines = {
    bridgepulse: {
      sensors: [
        { id: 'BP_PIER_C1', x: 80, y: 110, label: 'Pier Concrete Sensor C1', value: '2.4mm Depth' },
        { id: 'BP_SPAN_B3', x: 280, y: 55, label: 'Span Girder Node B3', value: '0.88mm Width' },
        { id: 'BP_DECK_A4', x: 440, y: 110, label: 'Deck Stress Anchor A4', value: '14.5% Rust Ratio' }
      ],
      outlineD: 'M 10,130 L 70,130 L 90,110 L 110,110 L 130,130 L 250,130 L 270,50 L 310,50 L 330,130 L 410,130 L 430,110 L 450,110 L 470,130 L 490,130'
    },
    railways: {
      sensors: [
        { id: 'IR_GIRDER_08', x: 120, y: 125, label: 'Dynamic Girder Span 08', value: '0.42mm Deflect' },
        { id: 'IR_JOINT_V48', x: 250, y: 70, label: 'Joint Stress Var V48', value: 'Sensing: Active' },
        { id: 'IR_DAMPNER_F3', x: 380, y: 125, label: 'Zonal Division Dampner F3', value: '99.99% Reliability' }
      ],
      outlineD: 'M 10,140 L 490,140 M 10,145 L 490,145 M 50,140 L 80,100 L 110,140 M 170,140 L 200,100 L 230,140 M 290,140 L 320,100 L 350,140 M 410,140 L 440,100 L 470,140'
    },
    chenab: {
      sensors: [
        { id: 'CH_ARC_N12', x: 120, y: 55, label: 'Arc Center Node 12', value: '±0.015° Angular' },
        { id: 'CH_WIND_W2', x: 250, y: 110, label: 'Wind Shear Meter W2', value: '120 km/h SLA' },
        { id: 'CH_ACO_S22', x: 380, y: 110, label: 'Acoustic Sensor S22', value: '32 Active Nodes' }
      ],
      outlineD: 'M 10,140 Q 250,30 490,140 M 10,55 L 490,55'
    }
  };

  const currentStructure = structuralOutlines[studyId];

  // Hover listener to amplify ripples inside the 60FPS thread
  const handleMouseMove = () => {
    // Elevate ripple factor smoothly on mouse hover
    setHoverRipple((prev) => Math.min(prev + 0.12, 1.5));
  };

  useEffect(() => {
    let animationFrameId: number;
    let phase = 0;

    // Dampen hover ripple factor over time
    const updateWaves = () => {
      phase += 0.04;
      setHoverRipple((prev) => Math.max(prev - 0.02, 0.2));

      const width = 500;
      const height = 180;
      const midY = height / 2;

      // Render 3 synchronized waves inside SVGs
      // Wave 1: Pure delicate low-contrast slate base wave strand
      let d1 = `M 0,${midY}`;
      // Wave 2: Slower offset wave
      let d2 = `M 0,${midY}`;
      // Wave 3: Safety-amber highlighted path with peak frequency amplification near the center
      let d3 = `M 0,${midY}`;

      // Pick localized coordinates of peak frequency representation (around x = 200 - 300)
      let peakX = 250;
      let peakY = midY;

      for (let x = 0; x <= width; x += 5) {
        // Compute base sine frequencies
        const baseFreq = 0.025;
        const baseFreq2 = 0.015;

        // Apply interactive micro-ripple modulation
        const hoverAmpModifier = 1 + hoverRipple * 8.0;
        const currentRippleFreq = 0.01 + hoverRipple * 0.035;

        // Wave 1: Delicate Slate base Wave
        const y1 = midY + Math.sin(x * baseFreq + phase) * (14 + hoverRipple * 4) + Math.cos(x * 0.008 + phase * 0.5) * 12;
        d1 += ` L ${x},${y1}`;

        // Wave 2: Standard lower frequency shift offset wave
        const y2 = midY + Math.sin(x * baseFreq2 - phase * 0.8) * (8 + hoverRipple * 2) + Math.cos(x * 0.03 + phase) * 6;
        d2 += ` L ${x},${y2}`;

        // Wave 3: Safety amber illuminated path showing localized amplitude peak near middle
        const distanceToPeak = Math.abs(x - 250);
        const peakEnvelope = Math.max(0, 1 - distanceToPeak / 130); // focus envelope around center
        
        // Dynamic frequency modulation
        const peakAmp = 28 * peakEnvelope * hoverAmpModifier;
        const y3 = midY + Math.sin(x * 0.045 + phase * 1.8) * peakAmp + Math.cos(x * 0.01 + phase) * (6 * (1 - peakEnvelope));
        d3 += ` L ${x},${y3}`;

        if (Math.abs(x - 250) < 5) {
          peakY = y3;
        }
      }

      // Safe update directly on raw paths for top performance rendering (0 layout recalculation paint delta)
      if (pathRef1.current) pathRef1.current.setAttribute('d', d1);
      if (pathRef2.current) pathRef2.current.setAttribute('d', d2);
      if (pathRef3.current) pathRef3.current.setAttribute('d', d3);

      if (peakIndicatorRef.current) {
        peakIndicatorRef.current.setAttribute('cx', String(peakX));
        peakIndicatorRef.current.setAttribute('cy', String(peakY));
      }

      animationFrameId = requestAnimationFrame(updateWaves);
    };

    animationFrameId = requestAnimationFrame(updateWaves);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [hoverRipple]);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/90 border border-slate-200/80 dark:border-white/10 rounded-[24px] p-6 shadow-xl flex flex-col justify-between w-full h-[380px] hover:shadow-2xl transition-all duration-300 relative select-none pointer-events-auto"
    >
      {/* Background CAD-inspired architectural grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-cyber-grid bg-[radial-gradient(#64748b_1px,transparent_1px)] [background-size:12px_12px]" />

      {/* Wave Header & Telemetry Mode Display */}
      <div className="flex justify-between items-start relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono text-xs uppercase tracking-widest">
            <Radio className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>Telemetry Amplitude Stream</span>
          </div>
          <h4 className="text-sm font-display font-black text-slate-900 dark:text-white uppercase tracking-tight">
            {title.replace('AI & Drone ', '')}
          </h4>
        </div>
        
        <div className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase font-bold tracking-widest">
          Active Dynamic Monitor
        </div>
      </div>

      {/* SVG Container: Interactive Structural Outline + Waveforms (60 FPS Locked) */}
      <div className="my-2 h-[160px] bg-slate-950/90 rounded-2xl relative border border-slate-200/5 dark:border-white/5 overflow-hidden flex items-center justify-center">
        
        {/* Fine crosshairs & framing overlays */}
        <div className="absolute inset-0 pointer-events-none border border-white/5" />
        <div className="absolute h-full w-[1px] left-1/2 top-0 border-l border-dashed border-white/5" />
        <div className="absolute w-full h-[1px] top-1/2 left-0 border-t border-dashed border-white/5" />
        
        <svg 
          viewBox="0 0 500 180" 
          width="100%" 
          height="100%" 
          className="absolute inset-0 pointer-events-auto cursor-crosshair"
        >
          {/* 1. Structural Reference Outlines (Delicate low-contrast CAD wireframe) */}
          <path 
            d={currentStructure.outlineD}
            fill="none"
            stroke="rgb(100, 116, 139)"
            strokeWidth="1.2"
            strokeDasharray="4,4"
            className="opacity-40"
          />

          {/* 2. Delicate low-contrast slate base wave strands */}
          <path 
            ref={pathRef1}
            fill="none" 
            stroke="rgb(148, 163, 184)" 
            strokeWidth="1" 
            className="opacity-30"
          />
          <path 
            ref={pathRef2}
            fill="none" 
            stroke="rgb(100, 116, 139)" 
            strokeWidth="1" 
            className="opacity-25"
          />

          {/* 3. Safety-amber illumination wave path of active frequency spectrum */}
          <path 
            ref={pathRef3}
            fill="none" 
            stroke="#f59e0b" 
            strokeWidth="2" 
            className="opacity-90 filters drop-shadow-[0_0_8px_#f59e0b]"
          />

          {/* Peak Indicator Target Node */}
          <circle 
            ref={peakIndicatorRef} 
            r="4.5" 
            fill="#ffb700" 
            stroke="#ffffff" 
            strokeWidth="1.5"
            className="animate-pulse shadow-lg"
          />

          {/* Labeled Target Sensor Locations positioned precisely on CAD elements */}
          {currentStructure.sensors.map((sns) => {
            const isSelected = activeSensor === sns.id;
            return (
              <g 
                key={sns.id} 
                transform={`translate(${sns.x}, ${sns.y})`}
                onClick={() => setActiveSensor(sns.id)}
                className="cursor-pointer group"
              >
                {/* Micro targeting circle ring */}
                <circle 
                  r={isSelected ? '9' : '6'} 
                  fill={isSelected ? 'rgba(245, 158, 11, 0.2)' : 'rgba(100, 116, 139, 0.15)'}
                  stroke={isSelected ? '#f59e0b' : '#64748b'} 
                  strokeWidth={isSelected ? '2' : '1'}
                  className="transition-all duration-300"
                />
                <circle 
                  r="3.5" 
                  fill={isSelected ? '#f59e0b' : '#94a3b8'} 
                />

                {/* Vertical projection tracking guideline */}
                {isSelected && (
                  <line 
                    x1="0" 
                    y1="0" 
                    x2="0" 
                    y2={String(170 - sns.y)} 
                    stroke="#f59e0b" 
                    strokeWidth="1" 
                    strokeDasharray="2,2" 
                    className="opacity-60"
                  />
                )}

                {/* Sensor ID coordinate text overlay */}
                <text 
                  y={sns.y > 90 ? '-14' : '20'}
                  textAnchor="middle" 
                  fill={isSelected ? '#f59e0b' : '#94a3b8'} 
                  fontSize="10" 
                  fontWeight="bold"
                  fontFamily="monospace"
                  className="transition-colors duration-300"
                >
                  {sns.id}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Selected Sensor Floating Overlay */}
        <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded bg-slate-950/85 border border-white/5 flex items-center gap-1.5 font-mono text-xs text-slate-400">
          <Target className="w-2.5 h-2.5 text-amber-500 animate-pulse" />
          <span>LOCKED:</span>
          <span className="text-amber-500 font-bold">
            {activeSensor} 
          </span>
          <span className="opacity-40">|</span>
          <span className="text-white">
            {currentStructure.sensors.find(s => s.id === activeSensor)?.value || ''}
          </span>
        </div>
      </div>

      {/* Horizontal Dashboard Metrics & Categorical anchors using ShinyText legends */}
      <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-150 dark:border-white/5 relative z-10">
        {metrics.map((m, idx) => {
          const isHovered = hoveredMetricIdx === idx;
          const sns = currentStructure.sensors[idx] || currentStructure.sensors[0];

          return (
            <div 
              key={idx}
              onMouseEnter={() => {
                setHoveredMetricIdx(idx);
                setActiveSensor(sns.id);
              }}
              onMouseLeave={() => setHoveredMetricIdx(null)}
              className={`p-2.5 rounded-xl border flex flex-col justify-between h-[85px] transition-all duration-300 cursor-pointer ${
                isHovered || activeSensor === sns.id
                  ? 'bg-amber-500/[0.04] border-amber-500/20 shadow-sm scale-[1.01]'
                  : 'bg-transparent border-slate-200/50 dark:border-white/5'
              }`}
            >
              <div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tracking-tight uppercase leading-tight block truncate">
                  {m.label}
                </span>
                
                {/* Reflective reflective shimmer text layer (Shiny Text) across metrics legends */}
                <span className="text-sm font-mono font-black tracking-tight leading-none block pt-0.5">
                  <ConfiguredShimmer text={m.value} isActive={isHovered || activeSensor === sns.id} />
                </span>
              </div>

              <span className="text-[10px] text-slate-400 dark:text-slate-450 leading-tight block truncate font-sans tracking-tight">
                {m.desc}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Wrapper to switch between ShinyText and simple text for the optimum hover feedback combination
function ConfiguredShimmer({ text, isActive }: { text: string; isActive: boolean }) {
  if (isActive) {
    return (
      <ShinyText 
        text={text} 
        speed={1.6} 
        color="#d97706" 
        shineColor="#ffffff" 
        spread={80}
      />
    );
  }
  return <span className="text-slate-700 dark:text-slate-300">{text}</span>;
}
