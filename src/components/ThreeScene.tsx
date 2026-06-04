import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, Sphere, Float, PerspectiveCamera, MeshWobbleMaterial, Box, Cylinder, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Shield, Cpu, HelpCircle } from 'lucide-react';

// ========================================================
// TECHNICAL SCHEMA & HOTSPOT DATA MAPPINGS FOR ANNOTATIONS
// ========================================================

export interface FeatureAnnotation {
  id: string;
  name: string;
  description: string;
  position: [number, number, number]; // 3D coordinates on the model canvas
}

export const PRODUCT_FEATURES: Record<string, FeatureAnnotation[]> = {
  'Vibrating Wire RCR': [
    { id: 'cap', name: 'Alloy Shield Cap', description: 'Impact-milled alloy protecting internal cable assembly headers from environmental impact.', position: [0, 0.52, 0.15] },
    { id: 'assembly', name: 'Resonating Wire Cell', description: 'Houses high-tensile sensing wire under continuous electronic tension scanning.', position: [0, 0.05, 0.2] },
    { id: 'casing', name: 'Hermetic IP68 Gland', description: 'Heavy-duty polycarbonate casing sealing high-capacity 10-year lithium backup cells.', position: [0, -0.45, 0.18] }
  ],
  'Digital Data Logger': [
    { id: 'screen', name: 'Reflective LCD Grid', description: 'Custom low-power matrix showing current network registration status and local diagnostics.', position: [0, 0.22, 0.24] },
    { id: 'molded', name: 'Reinforced Chassis', description: 'Corrugated weatherproof shell engineered for heavy structural mounting arrays.', position: [-0.4, 0.1, 0.22] },
    { id: 'port', name: 'Modbus RS485 Terminal', description: 'Molded direct terminal gland supporting dynamic multi-drop bus topologies.', position: [0, -0.42, 0.24] }
  ],
  'Analog Data Logger': [
    { id: 'port1', name: 'Channel-A Load Cell', description: 'Dedicated current loop adapter analyzing tension load cells.', position: [-0.3, 0.3, 0.28] },
    { id: 'port2', name: 'Channel-B Pressure', description: 'High-speed analog voltage converter targeting civil pressure transducers.', position: [0.3, -0.3, 0.28] }
  ],
  'Piconode Data Logger': [
    { id: 'core', name: 'NB-IoT Radio Stack', description: 'Ultra-compact deep indoor mesh transceiver ideal for high-density structural grids.', position: [0, 0, 0.42] }
  ],
  'Tiltmeter': [
    { id: 'cell', name: 'Micro-Rad Inclinometer', description: 'Electrochemical gravity cell analyzing high-resolution sub-arcsecond structural drift.', position: [0, 0.22, 0.33] },
    { id: 'calibrator', name: 'Self-Compensator', description: 'Calibrates dynamic geometric displacement without manual physical sights.', position: [0, -0.22, 0.33] }
  ],
  'Event Detection Cap': [
    { id: 'sensor', name: 'MEMS Shock Trigger', description: 'Sleep-cycle wake interrupt analyzing sudden mechanical high-g events.', position: [0, 0, 0.44] }
  ],
  'Vibration Meter': [
    { id: 'geophone', name: 'Seismic Geophone capsule', description: 'Triaxial velocity transducer recording continuous structural peak velocity.', position: [0, 0, 0.42] },
    { id: 'antenna', name: 'Rigid Sub-GHz Antenna', description: 'External high-gain antenna maximizing signal propagation inside deep conduits.', position: [0, 0.42, 0.15] }
  ],
  'Laser Tiltmeter': [
    { id: 'lens', name: 'Collimated Laser Emitter', description: 'High-frequency optical rangefinder reporting absolute bridge span movement.', position: [0, 0.52, 0.1] }
  ],
  'Gateway': [
    { id: 'dome', name: 'Helical Radome array', description: 'Composite radome shielding multi-channel receiver nets from static load.', position: [0, 0.42, 0.15] },
    { id: 'chassis', name: 'LTE-M Outbound Uplink', description: '5G redundant router dispatching processed payload blocks securely.', position: [0.4, 0.5, 0.42] }
  ],
  'Repeater': [
    { id: 'relay', name: 'Omnidirection RF Relay', description: 'Extends mesh coverage maps in severe physical topography constraints.', position: [0, 0.42, 0.22] }
  ],
  'Thread Border Router': [
    { id: 'mesh', name: 'IPv6 Routing Engine', description: 'Intelligent multi-path mesh protocol preventing complete structural link drop.', position: [0, 0, 0.42] }
  ]
};

const normalizeModelName = (name: string): string => {
  if (name.includes('Event Detection')) return 'Event Detection Cap';
  if (name.includes('Thread')) return 'Thread Border Router';
  return name;
};

// ========================================================
// 3D SCENE MODEL INTEGRATIONS
// ========================================================

function TechnicalLoader() {
  const ringRef = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 2;
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.5;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -state.clock.elapsedTime * 3;
      ringRef2.current.rotation.y = state.clock.elapsedTime * 0.8;
    }
  });

  return (
    <group>
      <mesh ref={ringRef}>
        <ringGeometry args={[1, 1.05, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ringRef2}>
        <ringGeometry args={[0.8, 0.82, 32]} />
        <meshBasicMaterial color="#d97706" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      <Html center>
        <div className="flex flex-col items-center gap-2">
          <div className="text-[10px] font-mono text-amber-500 uppercase tracking-[0.5em] animate-pulse font-black">Syncing_Node</div>
          <div className="w-24 h-[1px] bg-slate-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-amber-500 animate-shimmer" />
          </div>
        </div>
      </Html>
    </group>
  );
}

function HoverGlow({ isHovered, color = "#f59e0b" }: { isHovered: boolean, color?: string }) {
  const lightRef = useRef<THREE.PointLight>(null);
  
  useFrame((state) => {
    if (lightRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 4) * 0.5 + 0.5;
      lightRef.current.intensity = isHovered ? 5 + pulse * 5 : 0;
    }
  });

  return <pointLight ref={lightRef} color={color} distance={4} decay={2} />;
}

// 1. Vibrating Wire Model
function VibratingWireRCR({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  const capRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isAssemblyActive = activeFeature === 'assembly';
      const wobbleFactor = isAssemblyActive ? 1.0 : 0.3;
      const wobbleSpeed = isAssemblyActive ? 15 : 4;
      meshRef.current.factor = wobbleFactor;
      meshRef.current.speed = wobbleSpeed;

      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * (isAssemblyActive ? 12 : 6)) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 2 + pulse * (isAssemblyActive ? 8 : 3);
    }
    if (capRef.current) {
      const isCapActive = activeFeature === 'cap';
      capRef.current.emissiveIntensity = isCapActive ? 4 : 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00f0ff" />
        <Cylinder args={[0.3, 0.3, 1.2, 32]}>
          <meshStandardMaterial color="#222" metalness={1} roughness={0.1} />
        </Cylinder>
        <Cylinder args={[0.02, 0.02, 1.1, 8]} position={[0, 0, 0]}>
          <MeshWobbleMaterial ref={meshRef} color="#00f0ff" factor={0.3} speed={4} emissive="#00f0ff" emissiveIntensity={2} />
        </Cylinder>
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.32, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial ref={capRef} color="#00f0ff" transparent opacity={0.3} emissive="#00f0ff" />
        </mesh>
      </group>
    </Float>
  );
}

// 2. Digital Data Logger Model
function DigitalDataLogger({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  const baseRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isScreenActive = activeFeature === 'screen';
      const pulseSpeed = isScreenActive ? 12 : 6;
      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * pulseSpeed) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 1 + pulse * (isScreenActive ? 6 : 2.5);
      
      meshRef.current.color.set(isScreenActive ? '#00f0ff' : '#00ffc2');
    }
    if (baseRef.current) {
      const isMoldedActive = activeFeature === 'molded';
      baseRef.current.color.set(isMoldedActive ? '#333' : '#1a1a1a');
    }
  });

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00ffc2" />
        <Box args={[1, 1.4, 0.4]}>
          <meshStandardMaterial ref={baseRef} color="#1a1a1a" metalness={0.8} roughness={0.2} />
        </Box>
        <mesh position={[0, 0.2, 0.21]}>
          <planeGeometry args={[0.8, 0.6]} />
          <meshStandardMaterial ref={meshRef} color="#00ffc2" emissive="#00ffc2" emissiveIntensity={1} />
        </mesh>
        <Box args={[0.7, 0.05, 0.05]} position={[0, -0.4, 0.21]}>
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={activeFeature === 'port' ? 5 : 0.5} />
        </Box>
      </group>
    </Float>
  );
}

// 3. Analog Data Logger Model
function AnalogDataLogger({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const blueRef = useRef<any>(null);
  const tealRef = useRef<any>(null);
  
  useFrame((state) => {
    const isPort1 = activeFeature === 'port1';
    const isPort2 = activeFeature === 'port2';
    const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * 12) + 1) * 0.5 : 0;
    
    if (blueRef.current) blueRef.current.emissiveIntensity = 0.8 + (isPort2 ? pulse * 5 : 0.5);
    if (tealRef.current) tealRef.current.emissiveIntensity = 0.8 + (isPort1 ? pulse * 5 : 0.5);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00ffc2" />
        <Box args={[1.2, 1.2, 0.5]}>
          <meshStandardMaterial color="#222" metalness={0.9} roughness={0.3} />
        </Box>
        <Cylinder args={[0.3, 0.3, 0.1, 32]} rotation={[Math.PI / 2, 0, 0]} position={[-0.3, 0.3, 0.26]}>
          <meshStandardMaterial ref={tealRef} color="#00ffc2" emissive="#00ffc2" emissiveIntensity={0.8} />
        </Cylinder>
        <Cylinder args={[0.3, 0.3, 0.1, 32]} rotation={[Math.PI / 2, 0, 0]} position={[0.3, -0.3, 0.26]}>
          <meshStandardMaterial ref={blueRef} color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
        </Cylinder>
      </group>
    </Float>
  );
}

// 4. Tiltmeter Model
function Tiltmeter({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  const coreRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isCell = activeFeature === 'cell';
      const pulseSpeed = isCell ? 15 : 6;
      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * pulseSpeed) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 1 + pulse * (isCell ? 5 : 3);
    }
    if (coreRef.current) {
      const isCalibrator = activeFeature === 'calibrator';
      coreRef.current.emissiveIntensity = isCalibrator ? 4 : 1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00f0ff" />
        <Box args={[0.6, 1, 0.6]}>
          <meshStandardMaterial color="#333" />
        </Box>
        <mesh position={[0, 0.2, 0.31]}>
          <planeGeometry args={[0.4, 0.1]} />
          <meshStandardMaterial ref={meshRef} color="#00f0ff" emissive="#00f0ff" />
        </mesh>
        <Cylinder args={[0.05, 0.05, 0.4, 16]} rotation={[0, 0, Math.PI / 2]} position={[0, -0.2, 0.31]}>
          <meshStandardMaterial ref={coreRef} color="#00ffc2" emissive="#00ffc2" />
        </Cylinder>
      </group>
    </Float>
  );
}

// 5. Event Detection Model
function EventDetection({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isActive = activeFeature === 'sensor';
      const pulseSpeed = isActive ? 18 : 8;
      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * pulseSpeed) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 2 + pulse * (isActive ? 8 : 3);
      meshRef.current.distort = isActive ? 1.6 : 0.8;
    }
  });

  return (
    <Float speed={4} rotationIntensity={2} floatIntensity={1}>
      <group>
        <Box args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#111" metalness={1} roughness={0} />
        </Box>
        <Sphere args={[0.1, 16, 16]} position={[0, 0, 0.41]}>
          <MeshDistortMaterial ref={meshRef} color="#ff3333" speed={10} distort={1} emissive="#ff3333" emissiveIntensity={2} />
        </Sphere>
      </group>
    </Float>
  );
}

// 6. Vibration Meter Model
function VibrationMeter({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  const chassisRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isAntenna = activeFeature === 'antenna';
      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * (isAntenna ? 18 : 6)) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 1 + pulse * (isAntenna ? 6 : 3);
    }
    if (chassisRef.current) {
      const isGeophone = activeFeature === 'geophone';
      chassisRef.current.color.set(isGeophone ? '#00ffc2' : '#222');
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <group>
        <Box args={[1, 0.6, 0.8]}>
          <meshStandardMaterial ref={chassisRef} color="#222" />
        </Box>
        <Cylinder args={[0.02, 0.02, 0.8, 8]} position={[0, 0.4, 0]}>
          <MeshWobbleMaterial ref={meshRef} color="#00f0ff" factor={1} speed={20} emissive="#00f0ff" />
        </Cylinder>
      </group>
    </Float>
  );
}

// 7. Laser Tiltmeter Model
function LaserTiltmeter({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  const laserRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * 12) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 5 + pulse * 10;
    }
    if (laserRef.current) {
      const isLens = activeFeature === 'lens';
      laserRef.current.opacity = isLens ? 0.8 : 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        <Cylinder args={[0.2, 0.2, 1, 32]}>
          <meshStandardMaterial color="#333" />
        </Cylinder>
        <mesh position={[0, 0.51, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.1, 16]} />
          <meshStandardMaterial ref={meshRef} color="#ff0000" emissive="#ff0000" emissiveIntensity={5} />
        </mesh>
        <Box args={[0.01, 10, 0.01]} position={[0, 5.5, 0]}>
          <meshBasicMaterial ref={laserRef} color="#ff0000" transparent opacity={0.3} />
        </Box>
      </group>
    </Float>
  );
}

// 8. GNSS Meter Model
function GNSSMeter({ isHovered }: { isHovered: boolean }) {
  const meshRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const pulse = isHovered ? (Math.sin(state.clock.elapsedTime * 6) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 2 + pulse * 3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <group>
        <Cylinder args={[0.8, 0.8, 0.2, 64]}>
          <meshStandardMaterial color="#eee" roughness={0.1} />
        </Cylinder>
        <Sphere args={[0.6, 64, 64]} position={[0, 0.1, 0]} scale={[1, 0.4, 1]}>
          <meshStandardMaterial color="#fff" />
        </Sphere>
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.75, 64]} />
          <meshStandardMaterial ref={meshRef} color="#00ffc2" emissive="#00ffc2" emissiveIntensity={2} />
        </mesh>
      </group>
    </Float>
  );
}

// 9. Gateway Model
function GatewayNode({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isDome = activeFeature === 'dome';
      const isChassis = activeFeature === 'chassis';
      const pulseSpeed = isDome ? 15 : 4;
      const pulse = (Math.sin(state.clock.elapsedTime * pulseSpeed) + 1) * 0.5;
      meshRef.current.emissiveIntensity = isHovered || activeFeature ? 5 + pulse * 5 : 2 + pulse * 2;
      meshRef.current.color.set(isChassis ? '#ffb700' : '#00f0ff');
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00f0ff" />
        <Box args={[1.2, 0.4, 1.2]}>
          <meshStandardMaterial color="#111" metalness={1} roughness={0.2} />
        </Box>
        <Cylinder args={[0.4, 0.4, 0.2, 32]} position={[0, 0.3, 0]}>
          <meshStandardMaterial color="#222" />
        </Cylinder>
        <Sphere args={[0.3, 32, 32]} position={[0, 0.4, 0]}>
          <meshStandardMaterial ref={meshRef} color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2} />
        </Sphere>
        <Cylinder args={[0.02, 0.02, 1, 8]} position={[0.4, 0.5, 0.4]}>
          <meshStandardMaterial color="#444" />
        </Cylinder>
        <Cylinder args={[0.02, 0.02, 0.8, 8]} position={[-0.4, 0.4, -0.4]}>
          <meshStandardMaterial color="#444" />
        </Cylinder>
      </group>
    </Float>
  );
}

// 10. Repeater Model
function RepeaterNode({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  const ringRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isRelay = activeFeature === 'relay';
      const pulse = (Math.sin(state.clock.elapsedTime * 6) + 1) * 0.5;
      meshRef.current.emissiveIntensity = isHovered || activeFeature ? 6 + pulse * 6 : 2 + pulse * 2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2;
      ringRef.current.position.y = (Math.sin(state.clock.elapsedTime * 2) * 0.5);
    }
  });

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={1}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00ffc2" />
        <Cylinder args={[0.2, 0.3, 1.5, 32]}>
          <meshStandardMaterial color="#222" metalness={0.8} roughness={0.2} />
        </Cylinder>
        <Box args={[0.4, 0.1, 0.1]} position={[0, 0.4, 0.2]}>
          <meshStandardMaterial ref={meshRef} color="#00ffc2" emissive="#00ffc2" emissiveIntensity={2} />
        </Box>
        <mesh ref={ringRef}>
          <ringGeometry args={[0.5, 0.52, 64]} />
          <meshBasicMaterial color="#00ffc2" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

// 11. Thread Model
function ThreadNode({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * (activeFeature === 'mesh' ? 3 : 1);
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={4} rotationIntensity={2} floatIntensity={2}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00f0ff" />
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial 
            color="#00f0ff" 
            wireframe 
            transparent 
            opacity={0.6} 
            emissive="#00f0ff" 
            emissiveIntensity={isHovered || activeFeature ? 4 : 1} 
          />
        </mesh>
        <Sphere args={[0.3, 32, 32]}>
          <MeshWobbleMaterial color="#00ffc2" factor={activeFeature === 'mesh' ? 0.9 : 0.5} speed={2} />
        </Sphere>
      </group>
    </Float>
  );
}

// 12. Piconode Data Logger Model
function PiconodeDataLogger({ isHovered, activeFeature }: { isHovered: boolean, activeFeature: string | null }) {
  const meshRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const isCore = activeFeature === 'core';
      const pulse = isHovered || activeFeature ? (Math.sin(state.clock.elapsedTime * 8) + 1) * 0.5 : 0;
      meshRef.current.emissiveIntensity = 1 + pulse * (isCore ? 6 : 4);
    }
  });

  return (
    <Float speed={5} rotationIntensity={2} floatIntensity={3}>
      <group>
        <HoverGlow isHovered={isHovered || activeFeature !== null} color="#00ffc2" />
        <Sphere args={[0.4, 32, 32]}>
          <MeshDistortMaterial ref={meshRef} color="#00ffc2" speed={5} distort={0.6} emissive="#00ffc2" emissiveIntensity={1} />
        </Sphere>
        <Sphere args={[0.15, 16, 16]}>
          <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={5} />
        </Sphere>
      </group>
    </Float>
  );
}

function GenericSensor() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />
        <MeshWobbleMaterial color="#00f0ff" factor={0.2} speed={1} roughness={0.1} metalness={1} />
      </mesh>
    </Float>
  );
}

// =<ctrl42> FEATURE MARKER COMPONENT INTEGRATED INTO 3D CANVAS
interface SpatialPinProps extends FeatureAnnotation {
  activeId: string | null;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}

function SpatialPin({ id, name, description, position, activeId, onHover, onClick }: SpatialPinProps) {
  const isActive = activeId === id;
  
  return (
    <Html position={position} center distanceFactor={6} zIndexRange={[20, 100]}>
      <div className="relative pointer-events-auto">
        {/* Hotspot Pulse Target */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onClick(id);
          }}
          onMouseEnter={() => onHover(id)}
          onMouseLeave={() => onHover(null)}
          className="relative w-6 h-6 rounded-full flex items-center justify-center focus:outline-none cursor-pointer z-10"
          initial={false}
          animate={{
            scale: isActive ? 1.25 : 1.0,
            backgroundColor: isActive ? 'rgba(245, 158, 11, 0.25)' : 'rgba(3, 5, 9, 0.85)',
            borderColor: isActive ? '#f59e0b' : 'rgba(255, 255, 255, 0.25)',
            borderWidth: '1px',
            boxShadow: isActive 
              ? '0 0 16px rgba(245, 158, 11, 0.65), inset 0 0 6px rgba(245, 158, 11, 0.3)' 
              : '0 0 0px rgba(245, 158, 11, 0)',
          }}
          whileHover={{
            scale: 1.35,
            backgroundColor: 'rgba(245, 158, 11, 0.30)',
            borderColor: '#f59e0b',
            boxShadow: '0 0 22px rgba(245, 158, 11, 0.85), inset 0 0 8px rgba(245, 158, 11, 0.4)',
          }}
          transition={{
            type: 'spring',
            stiffness: 350,
            damping: 18,
          }}
        >
          {/* Multiple Concentric Organic Ripple Waves */}
          <AnimatePresence>
            {(isActive || activeId === null) && (
              <>
                {/* Wave Layer 1 */}
                <motion.span
                  className="absolute inset-0 rounded-full border border-amber-500 pointer-events-none"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{
                    scale: [1, 2.2],
                    opacity: [0.6, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.6,
                    ease: [0.16, 1, 0.3, 1], // Organic cubic-bezier easeOut
                    delay: 0,
                  }}
                />
                
                {/* Wave Layer 2 (Staggered for smooth flow-through) */}
                <motion.span
                  className="absolute inset-0 rounded-full border border-amber-500/60 pointer-events-none"
                  initial={{ scale: 1, opacity: 0.4 }}
                  animate={{
                    scale: [1, 2.8],
                    opacity: [0.4, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.6,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.4,
                  }}
                />

                {/* Subtle continuous warm breathing ambient glow */}
                <motion.span
                  className="absolute inset-0 rounded-full bg-amber-500/10 pointer-events-none"
                  animate={{
                    scale: [1, 1.35, 1],
                    opacity: [0.15, 0.35, 0.15],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.2,
                    ease: "easeInOut",
                  }}
                />
              </>
            )}
          </AnimatePresence>

          {/* Core Indicator Dot (smooth amber transition) */}
          <motion.span 
            className="w-2 h-2 rounded-full z-10"
            animate={{
              scale: isActive ? 1.3 : 1.0,
              backgroundColor: isActive ? '#f59e0b' : 'rgba(255, 255, 255, 0.75)',
            }}
            transition={{ duration: 0.25 }}
          />
        </motion.button>

        {/* Informative Tooltip block */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="absolute left-1/2 bottom-full mb-3.5 -translate-x-1/2 p-3.5 rounded-xl border border-slate-800 shadow-[0_15px_30px_rgba(0,0,0,0.85)] max-w-[210px] backdrop-blur-md text-left z-50 pointer-events-none"
              style={{ backgroundColor: 'rgba(3, 5, 9, 0.96)' }}
            >
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-black/95 pointer-events-none" />
              <div className="space-y-1">
                <span className="text-xs font-mono text-amber-500 uppercase tracking-[0.2em] font-bold block">
                  TECHNICAL SPEC
                </span>
                <h5 className="text-[11.5px] text-white uppercase tracking-tight font-display font-black leading-tight">
                  {name}
                </h5>
                <p className="text-xs text-white/50 leading-relaxed font-sans font-medium capitalize normal-case">
                  {description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Html>
  );
}


// ========================================================
// PRIMARY EXPORTED 3D VIEW CONTROLLER
// ========================================================

export function ThreeScene({ model = 'generic' }: { model?: string }) {
  const [hovered, setHovered] = useState(false);
  const normalizedModel = normalizeModelName(model);

  // Feature Hotspot Interaction States
  const [activeFeatureId, setActiveFeatureId] = useState<string | null>(null);
  const featureList = PRODUCT_FEATURES[normalizedModel] || [];

  // Reset active annotation highlights when switching between models
  useEffect(() => {
    setActiveFeatureId(null);
  }, [model]);

  const handlePinClick = (id: string) => {
    setActiveFeatureId(activeFeatureId === id ? null : id);
  };

  const activeFeatureDetail = featureList.find(f => f.id === activeFeatureId);

  return (
    <div className="w-full h-full relative flex flex-col justify-between min-h-[380px] select-none">
      
      {/* 1. Header Information Overlay inside 3D layout */}
      <div className="absolute top-3 left-4 z-20 space-y-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800 backdrop-blur-sm max-w-[200px]">
        <div className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span className="text-xs font-mono text-white/45 uppercase tracking-widest font-black">
            3D Spatial Audit
          </span>
        </div>
        <p className="text-xs font-sans text-white/35 leading-tight uppercase font-semibold">
          {featureList.length > 0 
            ? 'Rotate model & Click spatial pins for technical callouts' 
            : 'Interactive wireframe calibration mesh active'}
        </p>
      </div>

      {/* 2. Floating Pill Directory controls at top right */}
      {featureList.length > 0 && (
        <div className="absolute top-3 right-4 z-20 flex flex-col gap-1.5 text-right items-end">
          <span className="text-xs font-mono text-white/20 uppercase tracking-widest block font-bold">
            Components Hub
          </span>
          <div className="flex flex-wrap gap-1 justify-end max-w-[180px]">
            {featureList.map((f) => (
              <button
                key={f.id}
                onMouseEnter={() => setActiveFeatureId(f.id)}
                onClick={() => handlePinClick(f.id)}
                className={`px-2 py-1 text-xs font-mono uppercase rounded-md border transition-all cursor-pointer ${
                  activeFeatureId === f.id
                    ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 font-bold'
                    : 'bg-black/40 border-white/5 text-white/35 hover:text-white/70 hover:border-white/10'
                }`}
              >
                {f.name.replace('Alloy ', '').replace('Reflective ', '')}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. The Live 3D Canvas rendering engine instance */}
      <div 
        className="flex-1 w-full relative"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Canvas>
          <Suspense fallback={<TechnicalLoader />}>
            <PerspectiveCamera makeDefault position={[0, 0, 4.5]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={250} color="#f59e0b" />
            <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={180} color="#d97706" />
            
            <group 
              onPointerOver={() => setHovered(true)} 
              onPointerOut={() => setHovered(false)}
            >
              {normalizedModel === 'Vibrating Wire RCR' && (
                <VibratingWireRCR isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Digital Data Logger' && (
                <DigitalDataLogger isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Analog Data Logger' && (
                <AnalogDataLogger isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Piconode Data Logger' && (
                <PiconodeDataLogger isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Tiltmeter' && (
                <Tiltmeter isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Event Detection Cap' && (
                <EventDetection isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Vibration Meter' && (
                <VibrationMeter isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Laser Tiltmeter' && (
                <LaserTiltmeter isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'GNSS Meter' && (
                <GNSSMeter isHovered={hovered} />
              )}
              {normalizedModel === 'Gateway' && (
                <GatewayNode isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Repeater' && (
                <RepeaterNode isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {normalizedModel === 'Thread Border Router' && (
                <ThreadNode isHovered={hovered} activeFeature={activeFeatureId} />
              )}
              {!['Vibrating Wire RCR', 'Digital Data Logger', 'Analog Data Logger', 'Piconode Data Logger', 'Tiltmeter', 'Event Detection Cap', 'Vibration Meter', 'Laser Tiltmeter', 'GNSS Meter', 'Gateway', 'Repeater', 'Thread Border Router'].includes(normalizedModel) && (
                <GenericSensor />
              )}

              {/* Spatial Pin Hotspots rendered dynamically in 3D Space */}
              {featureList.map((feature) => (
                <SpatialPin
                  key={feature.id}
                  {...feature}
                  activeId={activeFeatureId}
                  onHover={(id) => setActiveFeatureId(id)}
                  onClick={handlePinClick}
                />
              ))}
            </group>
            
            <OrbitControls 
              enableZoom={true} 
              minDistance={2.2} 
              maxDistance={8} 
              autoRotate={!hovered && !activeFeatureId} 
              autoRotateSpeed={0.4} 
            />
            
            <EffectComposer>
              <Bloom 
                luminanceThreshold={1.0} 
                mipmapBlur 
                intensity={hovered || activeFeatureId ? 2.0 : 0.8} 
                radius={0.3} 
              />
            </EffectComposer>
          </Suspense>
        </Canvas>
      </div>

      {/* 4. Secondary HUD Technical Log panel overlaying bottom coordinates block */}
      <AnimatePresence>
        {activeFeatureDetail && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="p-3 bg-slate-950/95 border border-amber-500/20 rounded-xl flex items-start gap-3 mt-2 z-25 relative select-text"
          >
            <Shield className="w-5 h-5 text-amber-500 shrink-0 fill-amber-500/10" />
            <div className="space-y-0.5 text-left">
              <span className="text-xs font-mono text-amber-500 uppercase tracking-widest font-black block">
                Deployment Feature Spotlight
              </span>
              <p className="text-xs text-white uppercase tracking-tight font-display font-black">
                {activeFeatureDetail.name}
              </p>
              <p className="text-xs text-white/50 leading-relaxed font-sans font-medium capitalize normal-case">
                {activeFeatureDetail.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
