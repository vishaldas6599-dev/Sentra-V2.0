import { useState, useRef, useMemo, Suspense, useEffect, Component, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Sphere, PerspectiveCamera, Grid, Environment, Edges, useGLTF } from '@react-three/drei';
import { EffectComposer, Bloom, BrightnessContrast, HueSaturation, Vignette } from '@react-three/postprocessing';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import { 
  Info, 
  ScanLine, 
  RefreshCw, 
  Zap,
  Sun,
  Moon,
  RotateCw,
  Settings,
  Video
} from 'lucide-react';
import { useTheme } from '../ThemeContext';

// ========================================================
// THE CORE GEOMETRIC BLUEPRINT MAPPINGS (TRUE 3D COORDS)
// ========================================================

interface SimulationNode {
  id: 'left' | 'center' | 'right';
  x: number;
  y: number;
  z: number;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  htmlOffset: [number, number, number]; // 3D offset for floating HTML placement
}

const SIMULATION_NODES: SimulationNode[] = [
  {
    id: 'left',
    x: -3.5,
    y: 1.2,
    z: 0.0,
    title: "Drone Aerial Surveys",
    description: "High-altitude thermographical scans tracking tower settlement and displacement.",
    metricLabel: "Autonomous Focus",
    metricValue: "Coverage: 99.8%",
    htmlOffset: [-3.2, -0.6, 0]
  },
  {
    id: 'center',
    x: 0.0,
    y: 0.3,
    z: 0.6,
    title: "Live Structural Health",
    description: "Continuous vibration and micro-deflection tracking embedded in crucial spans.",
    metricLabel: "Structural Status",
    metricValue: "Load: Stable",
    htmlOffset: [0, 2.5, 0]
  },
  {
    id: 'right',
    x: 3.5,
    y: 1.2,
    z: 0.0,
    title: "Non-Destructive Testing",
    description: "High-frequency ultrasonic mapping of concrete reinforcement and steel layouts.",
    metricLabel: "Physical Diagnostics",
    metricValue: "Verified Space: OK",
    htmlOffset: [3.2, -0.6, 0]
  }
];

// ========================================================
// GLASSMORPHIC SENSOR TELEMETRY CARD (BG-SLATE-950/40)
// ========================================================

interface NodeCardProps {
  id: 'left' | 'center' | 'right';
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  hoveredNodeId: 'left' | 'center' | 'right' | null;
  isNightMode: boolean;
}

function NodeCard({ id, title, description, metricLabel, metricValue, hoveredNodeId }: NodeCardProps) {
  const isHovered = hoveredNodeId === id;

  return (
    <AnimatePresence>
      {isHovered && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 12 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="backdrop-blur-xl border border-white/10 rounded-2xl p-6 w-80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-auto cursor-pointer bg-slate-950/40 text-white select-none"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-amber-500 uppercase tracking-[0.2em] font-extrabold">
                {id === 'left' ? 'West Tower' : id === 'center' ? 'Main Deck' : 'East Tower'} Telemetry
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_#f48120]" />
            </div>
            
            <h3 className="text-lg font-bold tracking-tight leading-snug text-white">
              {title}
            </h3>
            
            <p className="text-xs leading-relaxed font-light text-slate-300 font-sans">
              {description}
            </p>
          </div>

          <div className="border-t border-white/10 mt-5 pt-3.5 flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider font-medium text-slate-400">
              {metricLabel}
            </span>
            <span className="text-xs font-semibold tracking-wide font-mono text-white">
              {metricValue}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ========================================================
// 3D PROCEDURAL CABLE FOR HOLOGRAPHIC ASSEMBLY
// ========================================================

interface CylinderCableProps {
  from: [number, number, number];
  to: [number, number, number];
  radius?: number;
}

function CylinderCable({ from, to, radius = 0.015 }: CylinderCableProps) {
  const pA = new THREE.Vector3(...from);
  const pB = new THREE.Vector3(...to);
  const distance = pA.distanceTo(pB);
  const position = pA.clone().add(pB).multiplyScalar(0.5);
  const direction = new THREE.Vector3().subVectors(pB, pA).normalize();
  const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius, distance, 6]} />
      <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} />
    </mesh>
  );
}

// ========================================================
// HIGH-FIDELITY SCANS INDUSTRIAL SCAN-TO-BIM MODEL
// ========================================================

export function ProceduralBridgeModel() {
  const cables = useMemo(() => {
    const list: Array<{ from: [number, number, number]; to: [number, number, number] }> = [];
    
    // Main deck cables
    const segmentsCount = 16;
    for (let i = 0; i < segmentsCount; i++) {
      const p1 = i / segmentsCount;
      const p2 = (i + 1) / segmentsCount;
      
      const x1 = -6 + p1 * 12;
      const x2 = -6 + p2 * 12;
      
      const y1 = 0.15 * x1 * x1 + 0.1;
      const y2 = 0.15 * x2 * x2 + 0.1;
      
      list.push({ from: [x1, y1, 0.45], to: [x2, y2, 0.45] });
      list.push({ from: [x1, y1, -0.45], to: [x2, y2, -0.45] });
    }
    
    // Suspenders
    for (let x = -5; x <= 5; x++) {
      if (Math.abs(x) < 0.1) continue;
      const yVal = 0.15 * x * x + 0.1;
      list.push({ from: [x, yVal, 0.45], to: [x, 0.05, 0.45] });
      list.push({ from: [x, yVal, -0.45], to: [x, 0.05, -0.45] });
    }
    
    return list;
  }, []);

  return (
    <group scale={1.2} position={[0, -0.1, 0]}>
      {/* Visual Status Indicator Spark in 3D Space */}
      <Html center position={[0, 3.5, 0]}>
        <div className="px-2.5 py-1 rounded bg-sky-500/10 border border-sky-500/30 backdrop-blur-md flex items-center gap-1.5 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]" />
          <span className="text-[9px] font-mono font-bold tracking-wider text-sky-400 uppercase">
            SECURE SCAN-TO-BIM MODEL ACTIVE
          </span>
        </div>
      </Html>

      {/* Main deck */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[14, 0.1, 1.2]} />
        <meshPhysicalMaterial 
          color="#0f172a" 
          transmission={0.9} 
          opacity={0.5} 
          transparent 
          roughness={0.1} 
          metalness={0.9} 
        />
        <Edges color="#38bdf8" threshold={15} opacity={0.3} transparent />
      </mesh>

      {/* Left Pylon */}
      <mesh position={[-4.0, 1.5, 0]}>
        <boxGeometry args={[0.3, 3.0, 1.2]} />
        <meshPhysicalMaterial 
          color="#0f172a" 
          transmission={0.95} 
          opacity={0.5} 
          transparent 
          roughness={0.05} 
          metalness={0.95} 
        />
        <Edges color="#38bdf8" threshold={15} opacity={0.5} transparent />
      </mesh>

      {/* Right Pylon */}
      <mesh position={[4.0, 1.5, 0]}>
        <boxGeometry args={[0.3, 3.0, 1.2]} />
        <meshPhysicalMaterial 
          color="#0f172a" 
          transmission={0.95} 
          opacity={0.5} 
          transparent 
          roughness={0.05} 
          metalness={0.95} 
        />
        <Edges color="#38bdf8" threshold={15} opacity={0.5} transparent />
      </mesh>

      {/* Cables */}
      {cables.map((cable, idx) => (
        <CylinderCable key={idx} from={cable.from} to={cable.to} />
      ))}
    </group>
  );
}



// ========================================================
// DECK VIBRATION SENSOR BLUEPRINT & INTERACTIVE ENGINE
// ========================================================

interface DeckSensorData {
  id: string;
  x: number;
  z: number;
  phase: number;
  label: string;
}

const DECK_SENSORS: DeckSensorData[] = [
  { id: 'DS-01', x: -5.0, z: 0.4, phase: 0.0, label: 'West Abutment Sensor' },
  { id: 'DS-02', x: -3.0, z: -0.4, phase: 1.5, label: 'West Main Span Inner' },
  { id: 'DS-03', x: -1.0, z: 0.4, phase: 3.1, label: 'Mid-Span West' },
  { id: 'DS-04', x: 1.0, z: -0.4, phase: 4.2, label: 'Mid-Span East' },
  { id: 'DS-05', x: 3.0, z: 0.4, phase: 5.6, label: 'East Main Span Inner' },
  { id: 'DS-06', x: 5.0, z: -0.4, phase: 2.1, label: 'East Abutment Sensor' }
];

interface DeckSensorProps {
  sensor: DeckSensorData;
  hoveredSensorId: string | null;
  setHoveredSensorId: (id: string | null) => void;
}

function DeckSensor({ sensor, hoveredSensorId, setHoveredSensorId }: DeckSensorProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const colorObj = useMemo(() => new THREE.Color(), []);
  const [currentVal, setCurrentVal] = useState(0.5);
  const lastStateUpdate = useRef(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Complex sinusoids matching real vibrations
    const rawValue = 0.5 + 
      0.35 * Math.sin(t * 1.8 + sensor.phase) + 
      0.12 * Math.sin(t * 6.5 + sensor.phase * 1.5) + 
      0.03 * Math.cos(t * 12.0 + sensor.phase * 3);
    
    // Clamp to safe normalization
    const val = Math.max(0, Math.min(1, rawValue));

    // Calculate glowing color gradient (emerald green through amber/yellow to critical danger red)
    const hue = (1.0 - val) * 0.35;
    colorObj.setHSL(hue, 1.0, 0.5);

    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.color.copy(colorObj);
        mat.emissive.copy(colorObj);
        mat.emissiveIntensity = 0.6 + val * 2.5;
      }
      // Expand / vibrate sensor body
      meshRef.current.scale.set(1, 1 + val * 0.35, 1);
    }

    if (ringRef.current) {
      const matRing = ringRef.current.material as THREE.MeshStandardMaterial;
      if (matRing) {
        matRing.color.copy(colorObj);
        matRing.emissive.copy(colorObj);
        matRing.emissiveIntensity = 1.0 + val * 2.0;
        matRing.opacity = 0.2 + val * 0.7;
      }
      const ringScale = 0.5 + val * 0.6;
      ringRef.current.scale.set(ringScale, ringScale, 1);
    }

    // Limit state updates to preserve performance (10Hz max)
    if (t - lastStateUpdate.current > 0.1) {
      setCurrentVal(val);
      lastStateUpdate.current = t;
    }
  });

  const isHovered = hoveredSensorId === sensor.id;
  const currentHz = (10 + currentVal * 45).toFixed(1);
  const statusColorText = currentVal > 0.8 ? 'text-red-500 font-bold animate-pulse' : currentVal > 0.5 ? 'text-amber-500' : 'text-emerald-500';

  return (
    <group position={[sensor.x, 0.02, sensor.z]}>
      {/* Dynamic hover-collision capsule */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          setHoveredSensorId(sensor.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          setHoveredSensorId(null);
        }}
        visible={false}
      >
        <cylinderGeometry args={[0.5, 0.5, 1.0, 8]} />
        <meshBasicMaterial />
      </mesh>

      {/* Sensor base ring */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.08, 0.14, 0.1, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Multi-spectral dynamic light probe */}
      <mesh ref={meshRef} position={[0, 0.18, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial metalness={0.9} roughness={0.05} toneMapped={false} />
      </mesh>

      {/* Surface target range ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[0.15, 0.5, 32]} />
        <meshStandardMaterial transparent opacity={0.4} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>

      {/* Dynamic 3D Floating telemetry card */}
      <Html
        transform
        occlude="blending"
        position={[0, 1.25, 0]}
        center
        distanceFactor={8}
        zIndexRange={[150, 250]}
        className="pointer-events-none select-none"
      >
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              transition={{ duration: 0.2 }}
              className="px-3.5 py-2.5 rounded-xl border border-white/10 shadow-2xl bg-slate-950/90 text-white backdrop-blur-md w-56 flex flex-col gap-1.5"
            >
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono font-bold text-amber-500 tracking-wider">
                  ACTIVE DECK SENSOR
                </span>
                <span className="text-[10px] font-mono bg-white/10 px-1 py-0.25 rounded text-slate-300">
                  {sensor.id}
                </span>
              </div>
              <h4 className="text-xs font-bold font-sans text-white truncate">
                {sensor.label}
              </h4>
              <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/5">
                <span className="text-[9px] font-mono text-slate-400 uppercase">
                  Vibration
                </span>
                <span className={`text-[11px] font-mono font-extrabold ${statusColorText}`}>
                  {currentHz} Hz
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-slate-400 uppercase">
                  Load Stress
                </span>
                <span className="text-[11px] font-mono font-semibold text-slate-200">
                  {(120 + currentVal * 80).toFixed(0)} kN / m
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Html>
    </group>
  );
}

// ========================================================
// TRUE 3D SUSPENSION BRIDGE COMPONENT (NO 2D LINES)
// ========================================================

interface HolographicBridgeProps {
  hoveredNodeId: 'left' | 'center' | 'right' | null;
  setHoveredNodeId: (id: 'left' | 'center' | 'right' | null) => void;
  hoveredSensorId: string | null;
  setHoveredSensorId: (id: string | null) => void;
  mouse: { x: number; y: number };
  isNightMode: boolean;
}

function HolographicBridge({ 
  hoveredNodeId, 
  setHoveredNodeId, 
  hoveredSensorId,
  setHoveredSensorId,
  mouse,
  isNightMode
}: HolographicBridgeProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Smooth mouse parallax tilting loop
  useFrame(() => {
    if (groupRef.current) {
      const targetY = (mouse.x * Math.PI) / 10;
      const targetX = (-mouse.y * Math.PI) / 12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. HIGH-FIDELITY SECURE SCAN-TO-BIM MODEL */}
      <ProceduralBridgeModel />

      {/* 2. INTERACTIVE SENSOR BEACONS & TELEMETRY */}
      {SIMULATION_NODES.map((node) => {
        const isHovered = hoveredNodeId === node.id;
        
        return (
          <group key={node.id} position={[node.x, node.y, node.z]}>
            {/* Invisible large sphere hover target trigger container */}
            <mesh
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
                setHoveredNodeId(node.id);
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
                setHoveredNodeId(null);
              }}
              visible={false}
            >
              <sphereGeometry args={[0.8, 16, 16]} />
              <meshBasicMaterial />
            </mesh>

            {/* Glowing physical sphere node */}
            <Sphere args={[0.18, 32, 32]}>
              <meshBasicMaterial color="#f48120" toneMapped={false} />
            </Sphere>

            {/* Glowing spatial projection ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.3, isHovered ? 0.6 : 0.42, 32]} />
              <meshStandardMaterial 
                color="#f48120" 
                emissive="#f48120"
                emissiveIntensity={isHovered ? 1.5 : 0.5}
                transparent 
                opacity={isHovered ? 0.9 : 0.4} 
                side={THREE.DoubleSide} 
              />
            </mesh>

            {/* Pure translucent glassmorphic card anchored inside WebGL scene */}
            <Html 
              transform
              occlude="blending"
              position={node.htmlOffset} 
              center 
              distanceFactor={11}
              zIndexRange={[20, 100]}
              className="pointer-events-none"
            >
              <NodeCard
                id={node.id}
                title={node.title}
                description={node.description}
                metricLabel={node.metricLabel}
                metricValue={node.metricValue}
                hoveredNodeId={hoveredNodeId}
                isNightMode={isNightMode}
              />
            </Html>
          </group>
        );
      })}

      {/* 3. DYNAMIC DECK VIBRATION SENSORS */}
      {DECK_SENSORS.map((sensor) => (
        <DeckSensor 
          key={sensor.id}
          sensor={sensor}
          hoveredSensorId={hoveredSensorId}
          setHoveredSensorId={setHoveredSensorId}
        />
      ))}
    </group>
  );
}

// ========================================================
// 2D HUD SPECTRA CHANNEL ANALYZER ITEM
// ========================================================

function LiveSpectrumItem({ sensor, isHovered, setHoveredSensorId }: {
  sensor: DeckSensorData;
  isHovered: boolean;
  setHoveredSensorId: (id: string | null) => void;
}) {
  const [val, setVal] = useState(0.5);

  useEffect(() => {
    let active = true;
    const interval = setInterval(() => {
      if (!active) return;
      const t = Date.now() / 1000;
      const rawValue = 0.5 + 
        0.35 * Math.sin(t * 1.8 + sensor.phase) + 
        0.12 * Math.sin(t * 6.5 + sensor.phase * 1.5) + 
        0.03 * Math.cos(t * 12.0 + sensor.phase * 3);
      setVal(Math.max(0, Math.min(1, rawValue)));
    }, 80);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [sensor.phase]);

  const hz = (10 + val * 45).toFixed(1);
  const barColor = val > 0.8 
    ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.7)]' 
    : val > 0.5 
      ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.7)]' 
      : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]';
  const barBgColor = val > 0.8 ? 'bg-red-500/10' : val > 0.5 ? 'bg-amber-500/10' : 'bg-emerald-500/10';

  return (
    <div 
      onMouseEnter={() => setHoveredSensorId(sensor.id)}
      onMouseLeave={() => setHoveredSensorId(null)}
      className={`p-2 rounded-xl border transition-all duration-300 cursor-pointer ${
        isHovered 
          ? 'bg-amber-500/10 border-amber-500/40 shadow-[0_4px_12px_rgba(244,129,32,0.15)] scale-[1.02]' 
          : 'bg-slate-950/40 border-white/5 hover:bg-white/5 hover:border-white/10'
      }`}
    >
      <div className="flex justify-between items-center mb-1 select-none pointer-events-none">
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${val > 0.8 ? 'bg-red-500 animate-ping' : val > 0.5 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          <span className="text-[10px] font-mono text-slate-300 font-semibold">{sensor.id}</span>
        </div>
        <span className={`text-[10px] font-mono font-bold ${val > 0.8 ? 'text-red-400' : val > 0.5 ? 'text-amber-400' : 'text-emerald-400'}`}>{hz} Hz</span>
      </div>
      
      <div className={`w-full h-1.5 rounded-full overflow-hidden transition-all duration-300 ${barBgColor}`}>
        <div 
          className={`h-full transition-all duration-75 rounded-full ${barColor}`} 
          style={{ width: `${val * 100}%` }}
        />
      </div>
    </div>
  );
}

// ========================================================
// ACTIVE LOADING STATE PLACEHOLDER
// ========================================================

function ActiveProjectorLoader() {
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.getElapsedTime() * 2;
    }
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(state.clock.getElapsedTime() * 4) * 0.15);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={ringRef}>
        <ringGeometry args={[1.2, 1.25, 48]} />
        <meshBasicMaterial color="#f48120" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshBasicMaterial color="#f48120" transparent opacity={0.15} wireframe />
      </mesh>
      <Html center>
        <div className="flex flex-col items-center gap-3 select-none pointer-events-none text-center">
          <RefreshCw className="w-6 h-6 text-amber-500 animate-spin" />
          <span className="text-[10px] font-mono text-amber-500 uppercase tracking-[0.4em] font-extrabold animate-pulse whitespace-nowrap">
            DECRYPTING SCAN-TO-BIM DATA...
          </span>
        </div>
      </Html>
    </group>
  );
}

// ========================================================
// PRIMARY EXPORTED 3D VIEW COMPONENT
// ========================================================

export function DigitalTwinSimulation() {
  const [hoveredNodeId, setHoveredNodeId] = useState<'left' | 'center' | 'right' | null>(null);
  const [hoveredSensorId, setHoveredSensorId] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const isNightMode = theme === 'dark';
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const controlsRef = useRef<any>(null);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseParallax({ x: 0, y: 0 });
    setHoveredNodeId(null);
    document.body.style.cursor = 'auto';
  };

  const handleResetCamera = () => {
    setAutoRotate(true);
    setHoveredNodeId(null);
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <section 
      className="py-20 overflow-hidden relative select-none w-full text-white bg-[#050505]" 
      id="digital-twin-holographic-3d"
    >
      {/* Cinematic dark overlay covering the entire section */}
      <div className="absolute inset-0 bg-black/90 z-0 pointer-events-none" />

      {/* Plain-English Header floating above */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pointer-events-none mb-10 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_12px_#f48120]" />
            <span className="text-amber-500 font-semibold tracking-widest text-sm uppercase">
              Interactive Infrastructure Simulation
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-none drop-shadow-xl text-white">
            Cyber-Physical Digital Twin
          </h2>
          
          <p className="text-lg max-w-3xl mx-auto leading-relaxed font-sans font-light text-slate-300">
            Interact with the live suspension span. Hover over physical structural nodes to view real-time telemetry, UAV flight data, and deep material diagnostics.
          </p>
        </div>
      </div>

      {/* Massive Cinema Viewport Canvas Container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full min-h-[85vh] flex flex-col justify-between z-10 border-y border-white/5 bg-[#050505]"
        id="webgl-canvas-box"
      >
        {/* Real-time Spectra Channel Monitoring Panel (Docks left side of Cinema viewport) */}
        <div className="absolute top-1/2 -translate-y-1/2 left-6 z-30 pointer-events-auto flex flex-col gap-3 max-w-sm hidden md:flex select-none">
          <div className="backdrop-blur-xl bg-slate-950/60 border border-white/10 rounded-2xl p-4 flex flex-col gap-3 w-64 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="text-[10px] font-mono text-amber-500 font-extrabold uppercase tracking-widest flex items-center gap-1.5 flex-none">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_#f48120]" />
                Deck Vibration Spectra
              </span>
              <span className="text-[9px] font-mono text-slate-500">Live</span>
            </div>
            
            <div className="space-y-1.5 max-h-[50vh] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10">
              {DECK_SENSORS.map((sensor) => (
                <LiveSpectrumItem 
                  key={sensor.id} 
                  sensor={sensor} 
                  isHovered={hoveredSensorId === sensor.id}
                  setHoveredSensorId={setHoveredSensorId}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Real-time CAD Precision Calibration Corner Guides */}
        <div className="absolute top-4 left-4 font-mono text-[9px] tracking-wider z-20 pointer-events-none text-white/20">
          [ CAL_COORD_0.00:0.00 ]
        </div>
        <div className="absolute top-4 right-4 font-mono text-[9px] tracking-wider z-20 pointer-events-none text-white/20">
          [ CAL_COORD_100.00:0.00 ]
        </div>
        <div className="absolute bottom-4 left-4 font-mono text-[9px] tracking-wider z-20 pointer-events-none text-white/20">
          [ RADAR_AZIMUTH: 360°_LOCK ]
        </div>
        <div className="absolute bottom-4 right-4 hidden sm:block font-mono text-[9px] tracking-wider z-20 pointer-events-none text-white/20">
          [ AP_SYSTEM_UPLINK: ONLINE ]
        </div>

        {/* Glow Isometric Grid overlay background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.02)_1px,transparent_1px)] bg-[size:54px_54px] pointer-events-none z-0 opacity-40" />

        {/* Animated Scanline panning continuously down the container */}
        <motion.div 
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-500/10 to-transparent pointer-events-none z-10"
          initial={{ top: "0%" }}
          animate={{ top: "100%" }}
          transition={{
            repeat: Infinity,
            duration: 9,
            ease: "linear"
          }}
        />

        {/* HUD Absolute layout headers overlaying the canvas */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 relative z-30 flex justify-between items-center pointer-events-none">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(244,129,32,0.8)]" />
            <span className="text-xs font-mono tracking-wider uppercase font-bold text-slate-400">
              Laser Projection Table Calibration
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-500">
            <ScanLine className="w-3.5 h-3.5 animate-pulse" />
            <span>[ MOUSE_PARALLAX_COORDINATING: ABS_XYZ ]</span>
          </div>
        </div>

        {/* Pinned Real-time Controls panel floating in bottom-right */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-6 right-6 lg:right-12 z-30 pointer-events-auto backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-60 shadow-[0_12px_40px_rgba(0,0,0,0.6)] flex flex-col gap-3.5 bg-slate-950/60 text-white"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
              <Settings className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
              Twin Controls
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider block text-slate-400">
              Lighting Environment
            </span>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg border border-white/5 bg-black/40">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-center gap-1.5 py-1 px-2 rounded-md text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                  !isNightMode 
                    ? "bg-amber-500 text-black shadow-[0_2px_8px_rgba(244,129,32,0.4)]" 
                    : "text-slate-400 hover:text-white"
                }`}
                aria-label="Toggle day lighting"
              >
                <Sun className="w-3.5 h-3.5" />
                Day
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-center gap-1.5 py-1 px-2 rounded-md text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                  isNightMode 
                    ? "bg-amber-500 text-black shadow-[0_2px_8px_rgba(244,129,32,0.4)]" 
                    : "text-slate-400 hover:text-white"
                }`}
                aria-label="Toggle night lighting"
              >
                <Moon className="w-3.5 h-3.5" />
                Night
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider block text-slate-400">
              Camera Calibration
            </span>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setAutoRotate(prev => !prev)}
                className={`flex items-center justify-between w-full py-1.5 px-2.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                  autoRotate 
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-500" 
                    : "bg-transparent border-white/5 text-slate-400 hover:text-white"
                }`}
                aria-label="Toggle auto rotation"
              >
                <span className="flex items-center gap-1.5">
                  <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? "animate-spin" : ""}`} style={{ animationDuration: '6s' }} />
                  Auto-Rotate
                </span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border bg-black/50 border-white/5 text-slate-300">
                  {autoRotate ? "ON" : "OFF"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResetCamera}
                className="flex items-center justify-center gap-2 w-full py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all font-sans cursor-pointer bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-amber-500/30"
                aria-label="Reset telemetry views"
              >
                <Video className="w-3.5 h-3.5 text-amber-500" />
                Reset Camera View
              </button>
            </div>
          </div>
        </motion.div>

        {/* React Three Fiber Live Full-Screen 3D Render Port */}
        <div className="absolute inset-0 w-full h-full z-10 bg-transparent">
          <Canvas style={{ background: 'transparent' }}>
            {/* CINEMATIC CAMERA SYSTEM MOUNT */}
            <PerspectiveCamera makeDefault position={[-12, 6, 18]} fov={45} />
            
            <Suspense fallback={<ActiveProjectorLoader />}>
              {/* Pure black 3D background vacuum environment */}
              <color attach="background" args={['#020617']} />
              
              {/* Incredibly moody system lighting with realistic hard shadow properties */}
              <ambientLight intensity={0.2} />
              <directionalLight position={[10, 20, 10]} intensity={1.5} color="#ffffff" castShadow />
              
              {/* Infinite grid platform seamlessly blending into background vacuum */}
              <Grid
                position={[0, -2, 0]}
                infiniteGrid={true}
                fadeDistance={40}
                cellColor="#020617"
                sectionColor="#1e293b"
                cellSize={1}
                sectionSize={5}
                fadeStrength={1}
              />

              {/* Simulated detailed holographic structural bridge */}
              <HolographicBridge
                hoveredNodeId={hoveredNodeId}
                setHoveredNodeId={setHoveredNodeId}
                hoveredSensorId={hoveredSensorId}
                setHoveredSensorId={setHoveredSensorId}
                mouse={mouseParallax}
                isNightMode={isNightMode}
              />

              {/* Premium Post-processing effects targeting unlit telemetry spikes */}
              <EffectComposer enableNormalPass={false} multisampling={4}>
                <Bloom 
                  intensity={2.5} 
                  luminanceSmoothing={0.9} 
                  luminanceThreshold={1.5} 
                  mipmapBlur
                />
                <BrightnessContrast 
                  brightness={-0.05} 
                  contrast={0.2} 
                />
                <HueSaturation 
                  hue={0.02} 
                  saturation={0.12} 
                />
                <Vignette 
                  darkness={1.0} 
                  eskil={false} 
                  offset={0.12} 
                />
              </EffectComposer>

              {/* Dynamic orbit mechanics allowing click-drag interventions */}
              <OrbitControls 
                ref={controlsRef}
                enableZoom={true} 
                minDistance={5} 
                maxDistance={28} 
                autoRotate={autoRotate && !hoveredNodeId}
                autoRotateSpeed={0.5}
                enablePan={false}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 2 - 0.05}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Under-canvas HUD operations footer */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 pt-2 relative z-30 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 pointer-events-none text-slate-450">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-500" />
            <span>Drag your pointer to rotate 3D geometry. Hover nodes to illuminate telemetry streams.</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#f48120] font-bold">
            <Zap className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            <span>SENTRA DIGITAL TWIN ENGINE v2.0</span>
          </div>
        </div>

      </div>
    </section>
  );
}
