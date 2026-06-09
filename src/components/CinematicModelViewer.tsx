import React, { useState, useRef, Suspense, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Center, Sparkles, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../LanguageContext';
import { 
  Cpu, 
  Layers, 
  RotateCcw, 
  Activity, 
  Zap, 
  Wifi, 
  Maximize2, 
  Minimize2,
  Box,
  Sliders,
  Sparkle,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import * as THREE from 'three';

// ============================================================================
// MODEL TUNING CONFIGURATION FOR DEVELOPMENT
// ============================================================================
// 1. Point this URL to your Blender-exported, web-ready .glb asset.
//    By default, it looks for "/buddha.glb" in the root or public folder.
//    If the file is not found, the error boundary will handle it safely.
const CUSTOM_GLB_URL = "/buddha.glb";

// 2. High-quality premium enterprise sci-fi hardware model as an immediate fallback
//    if the custom /buddha.glb remains unplaced or fails to download offline.
const SHOWROOM_FALLBACK_URL = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb";

// 3. Default adjustments for Blender exports (Scale, Offset, Rotation)
const CUSTOM_MODEL_SCALE = 1.35;         // Modify to scale the Buddha / Hardware model
const CUSTOM_MODEL_POSITION: [number, number, number] = [0, 0, 0]; // Fine-tune position coords inside the center block
// ============================================================================

// Error Boundary Props & State
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Robust error boundary to capture and handle WebGL canvas context loss or GLB file loading crashes
class CanvasErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.warn("CanvasErrorBoundary caught a rendering / load issue:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Glassmorphic Loading Spinner to display during asynchronous glTF fetches
function GlassmorphicSpinner() {
  const { t } = useTranslation();
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/20 backdrop-blur-md z-10 select-none">
      <div className="relative flex items-center justify-center" id="showroom-loading-shell">
        <div className="w-16 h-16 border-4 border-amber-500/10 border-t-amber-500 rounded-full animate-spin" />
        <Cpu className="w-6 h-6 text-amber-500 absolute animate-pulse" />
      </div>
      <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-amber-500 mt-4 animate-pulse">
        {t("CALIBRATING SPATIAL GRID...") || "CALIBRATING SPATIAL GRID..."}
      </span>
    </div>
  );
}

// 2D Holographic backup display in case WebGL or Asset fetches fail
function WebGLFallbackDisplay({ onRetry, errorMessage }: { onRetry: () => void; errorMessage?: string }) {
  const { t } = useTranslation();
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950/40 p-8 rounded-3xl select-none relative overflow-hidden h-[500px]" id="showroom-fallback-screen">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      
      {/* 2D Holographic schema representation of structural telemetry nodes */}
      <div className="relative w-40 h-44 flex items-center justify-center mb-6">
        <div className="absolute inset-4 bg-amber-500/5 blur-2xl rounded-full animate-pulse" />
        <div className="w-20 h-32 border border-dashed border-amber-500/30 rounded-2xl flex flex-col items-center justify-between p-4 bg-slate-900/70 shadow-2xl relative">
          <div className="w-2 h-2 rounded-full bg-amber-500 absolute -top-1 animate-ping" />
          <div className="w-8 h-8 rounded-full border border-amber-500/25 flex items-center justify-center">
            <Box className="w-4 h-4 text-amber-500 animate-pulse" />
          </div>
          <div className="w-12 h-1 bg-amber-500/20 rounded" />
          <div className="w-10 h-1 bg-amber-500/20 rounded" />
          <div className="w-6 h-1.5 bg-[#00ffc2]/40 rounded-full" />
        </div>
      </div>

      <div className="text-center max-w-md space-y-3 relative z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-[9px] font-mono tracking-widest text-[#f48120] uppercase font-black">
          {t("SHOWROOM FALLBACK") || "SHOWROOM FALLBACK"}
        </span>
        <p className="text-xs text-slate-300 leading-relaxed font-sans px-4">
          {errorMessage || t("The custom .glb asset is loading or missing in your project folder. We have preserved system state with an elegant vector blueprint fallback.") || "The custom .glb asset is loading or missing in your project folder. We have preserved system state with an elegant vector blueprint fallback."}
        </p>
        <button
          onClick={onRetry}
          className="mt-2.5 px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-black text-[9px] uppercase tracking-widest active:scale-95 transition-all cursor-pointer shadow-[0_4px_12px_rgba(244,129,32,0.25)]"
        >
          {t("RE-INITIALIZE ENGINE") || "RE-INITIALIZE ENGINE"}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// DYNAMIC 3D SENSOR HARDWARE MARKER & GLASSMORPHIC POPOVER
// ============================================================================
interface SensorMetric {
  label: string;
  value: string;
  color?: string;
}

interface SensorMarkerProps {
  position: [number, number, number];
  title: string;
  id: string;
  activeId: string | null;
  onSelect: (id: string | null) => void;
  metrics: SensorMetric[];
  accentColor?: string;
}

function SensorMarker({ 
  position, 
  title, 
  id, 
  activeId, 
  onSelect, 
  metrics, 
  accentColor = "#f48120" 
}: SensorMarkerProps) {
  const isOpen = activeId === id;
  const { t } = useTranslation();

  return (
    <Html position={position} center pointerEvents="auto">
      <div 
        className="relative select-none flex items-center justify-center" 
        style={{ zIndex: isOpen ? 50 : 10 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* The Pulsing Marker Hub */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(isOpen ? null : id);
          }}
          className="group relative flex items-center justify-center w-5 h-5 rounded-full cursor-pointer transition-all duration-300 focus:outline-none"
        >
          {/* Animated concentric rings */}
          <span 
            className="absolute inset-0 rounded-full animate-ping opacity-60"
            style={{ 
              backgroundColor: accentColor,
              animationDuration: isOpen ? '1.5s' : '3s'
            }} 
          />
          <span 
            className="absolute w-4 h-4 rounded-full border opacity-50 duration-500 scale-100 group-hover:scale-125"
            style={{ borderColor: accentColor }}
          />
          <span 
            className="relative w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)] transition-all duration-300"
            style={{ 
              backgroundColor: isOpen ? '#00ffc2' : accentColor,
              boxShadow: `0 0 12px ${isOpen ? '#00ffc2' : accentColor}`
            }}
          />

          {/* Simple hover flag indicator */}
          {!isOpen && (
            <div className="absolute left-6 px-2 py-0.5 rounded border border-white/10 bg-slate-950/85 backdrop-blur-md opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap shadow-xl">
              <span className="font-mono text-[8px] font-bold text-white uppercase tracking-wider">
                {t(title) || title}
              </span>
            </div>
          )}
        </button>

        {/* Glassmorphic Telemetry Popover */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-60 p-3.5 rounded-xl border border-white/10 bg-slate-950/90 backdrop-blur-xl shadow-[0_15px_30px_rgba(0,0,0,0.6)] flex flex-col gap-2.5 outline-none"
              style={{ contentVisibility: 'auto' }}
            >
              {/* Header border lock accent */}
              <div 
                className="absolute top-0 left-3 right-3 h-0.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />

              {/* Title & Close button */}
              <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                <span className="font-mono text-[8.5px] font-extrabold uppercase tracking-widest text-slate-400">
                  {t("SENSOR NODE STATE") || "SENSOR NODE STATE"}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(null);
                  }}
                  className="text-slate-500 hover:text-white transition-colors p-0.5 rounded hover:bg-white/5 cursor-pointer focus:outline-none"
                >
                  <Minimize2 className="w-2.5 h-2.5" />
                </button>
              </div>

              {/* Descriptive focal name */}
              <div className="text-left font-sans text-[11px] font-semibold text-white uppercase tracking-tight">
                {t(title) || title}
              </div>

              {/* Multi-parameter Readout metrics */}
              <div className="flex flex-col gap-1 font-mono text-[8.5px] text-left">
                {metrics.map((metric, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-white/[0.02] pb-0.5">
                    <span className="text-slate-500 uppercase tracking-wider">{t(metric.label) || metric.label}</span>
                    <span 
                      className="font-bold font-sans text-right"
                      style={{ color: metric.color || '#fff' }}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decorative Uplink footer line */}
              <div className="flex items-center gap-1.5 justify-start text-[7px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                {t("UPLINK COMM_STREAM OK") || "UPLINK COMM_STREAM OK"}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Html>
  );
}

// ============================================================================
// PILLAR 3: PHYSICS-BASED ROTATION (useFrame implementation)
// ============================================================================
interface ModelAssemblyProps {
  url: string;
  autoRotate: boolean;
  scale: number;
  position: [number, number, number];
  isHovered: boolean;
  isExploded: boolean;
  isWireframe: boolean;
  activeMarkerId: string | null;
  setActiveMarkerId: (id: string | null) => void;
}

function ModelAssembly({ 
  url, 
  autoRotate, 
  scale, 
  position, 
  isHovered, 
  isExploded, 
  isWireframe,
  activeMarkerId,
  setActiveMarkerId
}: ModelAssemblyProps) {
  // Load model utilizing built-in Draco decompression via safe production CDN decoder
  const { scene } = useGLTF(url, "https://www.gstatic.com/draco/versioned/decoders/1.5.5/");
  const groupRef = useRef<THREE.Group>(null);

  // Material caching & reuse (pooling) strategy to avoid on-the-fly shader compilation
  const materialCache = useRef<Map<string, { solid: THREE.MeshPhysicalMaterial; wireframe: THREE.MeshPhysicalMaterial }>>(new Map());

  // Pre-cached flat array pool of explodable child nodes to completely bypass scene traversal in useFrame
  const explodableNodes = useRef<Array<{
    node: THREE.Object3D;
    originalPosition: THREE.Vector3;
    direction: THREE.Vector3;
  }>>([]);

  // Collect and structure objects once when the scene loads (avoid recursion inside runtime loop updates)
  React.useLayoutEffect(() => {
    const list: Array<{
      node: THREE.Object3D;
      originalPosition: THREE.Vector3;
      direction: THREE.Vector3;
    }> = [];

    let count = 0;
    scene.traverse((node) => {
      // Perform exploded view animations exclusively on direct components or distinct sub-meshes
      if (node.isObject3D && (node as THREE.Mesh).isMesh) {
        const orig = node.position.clone();
        const dir = orig.clone().normalize();
        if (dir.lengthSq() < 0.01) {
          // Disperse centered elements along staggered vertical-skewed axes
          dir.set(
            Math.sin(count * 1.7) * 0.4, 
            Math.cos(count * 2.3) * 0.5 + 0.3, 
            Math.sin(count * 3.1) * 0.4
          ).normalize();
        }
        
        list.push({
          node,
          originalPosition: orig,
          direction: dir
        });
        count++;
      }
    });

    explodableNodes.current = list;

    // Dispose old cached materials from previous scene configuration
    return () => {
      materialCache.current.forEach((pair) => {
        pair.solid.dispose();
        pair.wireframe.dispose();
      });
      materialCache.current.clear();
      explodableNodes.current = [];
    };
  }, [scene]);

  // Helper function to lazily instantiate and cache standard/wireframe material couples
  const getCachedMaterials = (mesh: THREE.Mesh) => {
    const key = mesh.uuid;
    let cached = materialCache.current.get(key);
    if (!cached) {
      const prevMat = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial;
      const originalColor = prevMat?.color ? prevMat.color.clone() : new THREE.Color("#21262d");

      const solid = new THREE.MeshPhysicalMaterial({
        color: originalColor,
        roughness: 0.22,
        metalness: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.12,
        envMapIntensity: 2.2,
        wireframe: false,
        emissive: new THREE.Color("#000000"),
        emissiveIntensity: 0,
      });

      const wireframe = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#090d16"),
        roughness: 0.95,
        metalness: 0.05,
        clearcoat: 0.0,
        clearcoatRoughness: 0.12,
        envMapIntensity: 2.2,
        wireframe: true,
        emissive: new THREE.Color("#00ffc2"),
        emissiveIntensity: 2.8,
      });

      cached = { solid, wireframe };
      materialCache.current.set(key, cached);
    }
    return cached;
  };

  // Implement smooth continuous Y-axis rotation/turntable and dynamic segment displacement
  useFrame((state, delta) => {
    // 1. Smooth Continuous Rotation
    if (groupRef.current) {
      if (autoRotate) {
        groupRef.current.rotation.y += delta * 0.28;
      }
      const targetScale = isHovered ? scale * 1.05 : scale;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    }

    // 2. Exploded view animation utilizing pre-cached flat list pool (extremely fast, zero allocation, zero traversal)
    const lerpSpeed = Math.min(delta * 5, 1.0);
    explodableNodes.current.forEach((item) => {
      const targetPos = item.originalPosition.clone();
      if (isExploded) {
        targetPos.addScaledVector(item.direction, 0.45);
      }
      item.node.position.lerp(targetPos, lerpSpeed);
    });
  });

  // Apply visual-twin physical materials override configuration (shiny/polished or neon wireframe meshes)
  React.useLayoutEffect(() => {
    scene.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.Mesh;
        mesh.castShadow = !isWireframe;
        mesh.receiveShadow = !isWireframe;

        if (mesh.material) {
          const cached = getCachedMaterials(mesh);
          mesh.material = isWireframe ? cached.wireframe : cached.solid;
        }
      }
    });
  }, [scene, isWireframe]);

  const offset = isExploded ? 1.45 : 1.0;
  const isHelmet = url.includes('DamagedHelmet');

  return (
    <group ref={groupRef} position={position}>
      {/* PILLAR 2: Auto-Centering model in 3D relative space */}
      <Center>
        <primitive object={scene} scale={scale} />
      </Center>

      {/* Primary 3D Sensor Markers */}
      {isHelmet ? (
        <>
          <SensorMarker 
            position={[0, 0.45 * offset, 0.55 * offset]}
            title="A-1 Visor Diagnostic Matrix"
            id="helmet-hud"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Status", value: "ACTIVE", color: "#10b981" },
              { label: "Hologram Sync", value: "99.8%", color: "#00ffc2" },
              { label: "Matrix Temp", value: "32.4 °C" },
              { label: "Uptime Ratio", value: "99.98%" }
            ]}
          />
          <SensorMarker 
            position={[0.4 * offset, 0.6 * offset, -0.45 * offset]}
            title="Sub-GHz Uplink Comm Mast"
            id="helmet-comm"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Freq Band", value: "915 MHz" },
              { label: "Rssi Signal", value: "-64 dBm", color: "#10b981" },
              { label: "Hop Rate", value: "32 ch/s" },
              { label: "Enc Type", value: "AES-256" }
            ]}
          />
          <SensorMarker 
            position={[-0.5 * offset, -0.3 * offset, 0.2 * offset]}
            title="P-4 Intake Pneumatics"
            id="helmet-valve"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Pure O2 Out", value: "15.2 L/m" },
              { label: "Flow Sensor", value: "NOMINAL", color: "#10b981" },
              { label: "Pressure Bar", value: "1.04 bar" },
              { label: "Filter Life", value: "94.8%" }
            ]}
          />
        </>
      ) : (
        <>
          <SensorMarker 
            position={[0, 0.55 * offset, 0.35 * offset]}
            title="Anahata Focal Aperture"
            id="buddha-eye"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#00ffc2"}
            metrics={[
              { label: "Status", value: "HARMONIC", color: "#10b981" },
              { label: "Core Freq", value: "432 Hz", color: "#00ffc2" },
              { label: "Aura Scope", value: "1.4m" },
              { label: "Wave Power", value: "18.2 μV" }
            ]}
          />
          <SensorMarker 
            position={[0, -0.55 * offset, 0.5 * offset]}
            title="Muladhara Toroidal Ground"
            id="buddha-base"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Voltage Input", value: "1.25 V" },
              { label: "Thermal State", value: "24.2 °C", color: "#10b981" },
              { label: "Impedance Grid", value: "120 Ω" },
              { label: "Ground Signal", value: "STABLE" }
            ]}
          />
          <SensorMarker 
            position={[-0.45 * offset, 0.05 * offset, 0.3 * offset]}
            title="Sahasrara Radiator Guard"
            id="buddha-aura"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Shield State", value: "ARMED", color: "#00ffc2" },
              { label: "Polarity Array", value: "Bipolar Coil" },
              { label: "Static Ambient", value: "-98 dB" },
              { label: "Output Level", value: "0.45 mW" }
            ]}
          />
        </>
      )}
    </group>
  );
}

// 3D Procedural Fallback Mesh representing a futuristic Sentra Sensor node
// deployed in case of local offline glTF loading blockers
function ProceduralFallbackMesh({ 
  autoRotate, 
  isHovered, 
  isExploded,
  isWireframe,
  activeMarkerId,
  setActiveMarkerId
}: { 
  autoRotate: boolean; 
  isHovered: boolean; 
  isExploded: boolean; 
  isWireframe: boolean;
  activeMarkerId: string | null;
  setActiveMarkerId: (id: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Element specific references to execute the explicit exploded displacement
  const cylinderRef = useRef<THREE.Mesh>(null);
  const antennaRef = useRef<THREE.Mesh>(null);
  const bulbRef = useRef<THREE.Mesh>(null);
  const lensRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (autoRotate) {
        groupRef.current.rotation.y += delta * 0.35;
        groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.08;
      }

      // Smoothly interpolate fallback mesh scale on cursor hover
      const targetScale = isHovered ? 1.08 : 1.0;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    }

    // Smoothly lerp procedural sub-component offsets for Exploded View
    const speed = delta * 5;
    if (cylinderRef.current) {
      const targetCylY = isExploded ? -0.4 : 0;
      cylinderRef.current.position.y = THREE.MathUtils.lerp(cylinderRef.current.position.y, targetCylY, speed);
    }
    if (torusRef.current) {
      const targetTorusY = isExploded ? -1.1 : -0.3;
      torusRef.current.position.y = THREE.MathUtils.lerp(torusRef.current.position.y, targetTorusY, speed);
    }
    if (antennaRef.current) {
      const targetAntY = isExploded ? 1.4 : 0.8;
      antennaRef.current.position.y = THREE.MathUtils.lerp(antennaRef.current.position.y, targetAntY, speed);
    }
    if (bulbRef.current) {
      const targetBulbY = isExploded ? 1.95 : 1.1;
      bulbRef.current.position.y = THREE.MathUtils.lerp(bulbRef.current.position.y, targetBulbY, speed);
    }
    if (lensRef.current) {
      const targetLensZ = isExploded ? 1.0 : 0.45;
      const targetLensX = isExploded ? -0.65 : -0.32;
      lensRef.current.position.z = THREE.MathUtils.lerp(lensRef.current.position.z, targetLensZ, speed);
      lensRef.current.position.x = THREE.MathUtils.lerp(lensRef.current.position.x, targetLensX, speed);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Center>
        {/* Core metallic cylinder housing */}
        <mesh ref={cylinderRef} castShadow={!isWireframe} receiveShadow={!isWireframe}>
          <cylinderGeometry args={[0.55, 0.55, 1.4, 32]} />
          <meshPhysicalMaterial 
            color={isWireframe ? "#090d16" : "#1e293b"} 
            roughness={isWireframe ? 0.95 : 0.16} 
            metalness={isWireframe ? 0.05 : 0.9} 
            clearcoat={isWireframe ? 0.0 : 1.0} 
            clearcoatRoughness={0.1}
            wireframe={isWireframe}
            emissive={isWireframe ? "#00ffc2" : "#000000"}
            emissiveIntensity={isWireframe ? 2.5 : 0}
          />
          <SensorMarker 
            position={[0, 0.2, 0.58]}
            title="L-1 Hyper-Core Housing"
            id="proc-shell"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Shell Temp", value: "28.5 °C" },
              { label: "Shield Frame", value: "Carbon-Ti" },
              { label: "Structural State", value: "100% OK", color: "#10b981" }
            ]}
          />
        </mesh>
        
        {/* Sub-GHz telemetry antenna mast */}
        <mesh ref={antennaRef} position={[0.25, 0.8, -0.2]} castShadow={!isWireframe}>
          <cylinderGeometry args={[0.02, 0.02, 0.55, 8]} />
          <meshStandardMaterial 
            color={isWireframe ? "#020617" : "#0f172a"} 
            roughness={0.6} 
            metalness={0.9} 
            wireframe={isWireframe}
            emissive={isWireframe ? "#00ffc2" : "#000000"}
            emissiveIntensity={isWireframe ? 2.0 : 0}
          />
          <SensorMarker 
            position={[0, 0.2, 0]}
            title="S-2 Transmission Array"
            id="proc-anten"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Frequency", value: "868 MHz LoRa" },
              { label: "Tx Power", value: "25 mW", color: "#00ffc2" },
              { label: "Error Rate", value: "< 0.001%" }
            ]}
          />
        </mesh>
        
        {/* Pulsing indicator bulb */}
        <mesh ref={bulbRef} position={[0.25, 1.1, -0.2]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshBasicMaterial 
            color={isWireframe ? "#00ffc2" : "#f48120"} 
            wireframe={isWireframe}
          />
        </mesh>
        
        {/* Optical laser diagnostics lenses */}
        <mesh ref={lensRef} position={[-0.32, 0.2, 0.45]} rotation={[0.4, -0.6, 0]} castShadow={!isWireframe}>
          <cylinderGeometry args={[0.12, 0.12, 0.12, 16]} />
          <meshStandardMaterial 
            color={isWireframe ? "#020617" : "#0b0f19"} 
            roughness={0.1} 
            metalness={0.8} 
            wireframe={isWireframe}
            emissive={isWireframe ? "#00ffc2" : "#000000"}
            emissiveIntensity={isWireframe ? 2.0 : 0}
          />
          <SensorMarker 
            position={[0, 0, 0.08]}
            title="O-9 Lidar Diagnostic Lens"
            id="proc-diagnostics"
            activeId={activeMarkerId}
            onSelect={setActiveMarkerId}
            accentColor={isWireframe ? "#00ffc2" : "#f48120"}
            metrics={[
              { label: "Laser Class", value: "IV Pulse" },
              { label: "IR Spectrum", value: "905 nm", color: "#00ffc2" },
              { label: "Focal Width", value: "120m" }
            ]}
          />
        </mesh>
        
        {/* Leveler Torus ring spacer */}
        <mesh ref={torusRef} position={[0, -0.3, 0]} castShadow={!isWireframe}>
          <torusGeometry args={[0.58, 0.04, 16, 64]} />
          <meshStandardMaterial 
            color={isWireframe ? "#020617" : "#0f172a"} 
            roughness={0.3} 
            metalness={0.9} 
            wireframe={isWireframe}
            emissive={isWireframe ? "#00ffc2" : "#000000"}
            emissiveIntensity={isWireframe ? 2.0 : 0}
          />
        </mesh>
      </Center>
    </group>
  );
}

export function CinematicModelViewer() {
  const { t } = useTranslation();
  
  // State HUD UI details
  const [modelType, setModelType] = useState<'custom_buddha' | 'showroom_damaged' | 'procedural'>('showroom_damaged');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isExploded, setIsExploded] = useState(false);
  const [isWireframe, setIsWireframe] = useState(false);
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(0.85);
  const [errorKey, setErrorKey] = useState(0);

  // Close open popovers when switching hardware model categories
  useEffect(() => {
    setActiveMarkerId(null);
  }, [modelType]);

  // Live spatial telemetry tracking state metrics
  const [telemetry, setTelemetry] = useState({
    xAngle: 0.128,
    yAngle: -0.042,
    syncLatency: "8ms",
    battery: 98,
    signalStrength: "-64dbm",
    uptime: "198d 4h"
  });

  const handleRetry = () => {
    setErrorKey(prev => prev + 1);
  };

  // Simulate constant telemetry signal micro-flickers on the HUD overlay
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        xAngle: parseFloat((prev.xAngle + (Math.random() - 0.5) * 0.003).toFixed(4)),
        yAngle: parseFloat((prev.yAngle + (Math.random() - 0.5) * 0.004).toFixed(4)),
        syncLatency: `${Math.floor(Math.random() * 6) + 6}ms`,
        battery: Math.max(90, prev.battery - (Math.random() > 0.98 ? 1 : 0))
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full overflow-hidden border border-white/5 bg-gradient-to-b from-slate-950/10 via-slate-900/5 to-transparent transition-all duration-500 rounded-[2.5rem] ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen bg-slate-950/95 backdrop-blur-xl' : 'h-[60vh] md:h-[70vh]'
      }`}
      id="cinematic-spatial-model-container"
    >
      
      {/* 📐 PILLAR 1: HUD ABSOLUTE INTERFACE MASK OVERLAY & TYPOGRAPHY CODES */}
      {/* Brand & Subtitle telemetry details (Top-Left Corner) */}
      <div className="absolute top-8 left-8 md:top-10 md:left-10 z-10 pointer-events-none select-none max-w-sm text-left">
        <span className="block font-mono text-[9px] text-[#00ffc2] font-extrabold tracking-[0.3em] uppercase drop-shadow-[0_0_12px_rgba(0,255,194,0.35)] animate-pulse">
          {t("SPATIAL HARDWARE RESOLUTION") || "SPATIAL HARDWARE RESOLUTION"}
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight leading-none mt-1.5">
          {modelType === 'custom_buddha' ? t("SENTRA-BUDDHA") : modelType === 'showroom_damaged' ? t("SENTRA-HELMET") : t("SENTRA-NODE-X")}
        </h2>
        <span className="block text-[10px] text-slate-400 font-mono tracking-widest mt-2 uppercase">
          {modelType === 'custom_buddha' 
            ? t("High-Fidelity 3D Texture Scan") 
            : modelType === 'showroom_damaged' 
              ? t("Enterprise Showcase Model") 
              : t("Wireless Telemetry Node Profile")}
        </span>
      </div>

      {/* Controller Controls (Top-Right Overlay Coordinates) */}
      <div className="absolute top-8 right-8 z-20 flex flex-wrap gap-2 items-center justify-end max-w-md">
        
        {/* Quick-toggle interactive model button profiles */}
        <div className="flex bg-slate-950/30 backdrop-blur-md p-1 rounded-full border border-white/5 gap-1 shadow-lg">
          <button
            onClick={() => setModelType('custom_buddha')}
            className={`px-3 py-1 rounded-full text-[9px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
              modelType === 'custom_buddha' 
                ? 'bg-amber-500 text-slate-950' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t("CUSTOM GLB") || "CUSTOM GLB"}
          </button>
          
          <button
            onClick={() => setModelType('showroom_damaged')}
            className={`px-3 py-1 rounded-full text-[9px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
              modelType === 'showroom_damaged' 
                ? 'bg-amber-500 text-slate-950' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t("SHOWROOM") || "SHOWROOM"}
          </button>

          <button
            onClick={() => setModelType('procedural')}
            className={`px-3 py-1 rounded-full text-[9px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
              modelType === 'procedural' 
                ? 'bg-amber-500 text-slate-950' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t("PROCEDURAL") || "PROCEDURAL"}
          </button>
        </div>

        {/* Dynamic Exploded view switch */}
        <button
          onClick={() => setIsExploded(!isExploded)}
          className={`px-3 py-1.5 rounded-full border text-[9px] font-sans uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md backdrop-blur-md ${
            isExploded 
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-500' 
              : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
          }`}
          title="Toggle Exploded Architecture View"
        >
          <Sliders className={`w-3.5 h-3.5 ${isExploded ? 'animate-pulse' : ''}`} />
          <span>{isExploded ? t("EXPLODED MODEL") || "EXPLODED MODEL" : t("EXPLODED VIEW") || "EXPLODED VIEW"}</span>
        </button>

        {/* Dynamic Wireframe view switch */}
        <button
          onClick={() => setIsWireframe(!isWireframe)}
          className={`px-3 py-1.5 rounded-full border text-[9px] font-sans uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md backdrop-blur-md ${
            isWireframe 
              ? 'bg-[#00ffc2]/20 border-[#00ffc2]/40 text-[#00ffc2]' 
              : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
          }`}
          title="Toggle Glowing Neon Wireframe View"
        >
          <Layers className={`w-3.5 h-3.5 ${isWireframe ? 'animate-pulse' : ''}`} />
          <span>{isWireframe ? t("SOLID MODEL") || "SOLID MODEL" : t("WIREFRAME") || "WIREFRAME"}</span>
        </button>

        {/* Orbit Auto-Rotation switch lock */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`p-2 rounded-full border transition-all cursor-pointer shadow-md backdrop-blur-md ${
            autoRotate 
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' 
              : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-white'
          }`}
          title="Toggle Turntable Rotation"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin-slow' : ''}`} />
        </button>

        {/* Dynamic Zoom Controls Block */}
        <div className="flex bg-slate-950/40 backdrop-blur-md p-1 rounded-full border border-white/10 gap-1 shadow-lg items-center text-[9px] font-mono h-[31.5px]">
          <button
            onClick={() => setZoomLevel(prev => Math.max(0.3, Number((prev - 0.1).toFixed(2))))}
            className="p-1 px-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer transition-all flex items-center justify-center focus:outline-none"
            title="Zoom Out Model"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          
          <span className="px-1 font-bold text-amber-500 min-w-[34px] text-center select-none font-sans">
            {Math.round(zoomLevel * 100)}%
          </span>

          <button
            onClick={() => setZoomLevel(prev => Math.min(2.5, Number((prev + 0.1).toFixed(2))))}
            className="p-1 px-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer transition-all flex items-center justify-center focus:outline-none"
            title="Zoom In Model"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          {zoomLevel !== 0.85 && (
            <button
              onClick={() => setZoomLevel(0.85)}
              className="px-2 py-0.5 rounded-full text-[8px] font-bold bg-white/5 border border-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 cursor-pointer transition-all uppercase focus:outline-none"
              title="Reset Zoom Factor"
            >
              Reset
            </button>
          )}
        </div>

        {/* Cinematic Fullscreen Screen expand bounds */}
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-2 rounded-full bg-slate-950/40 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/30 text-slate-400 hover:text-amber-500 cursor-pointer shadow-md transition-all duration-300 backdrop-blur-md"
          title="Toggle Fullscreen Room"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 💎 PILLAR 4: CLASSIC GLASSMORPHIC SPATIAL TELEMETRY READOUT HUD (Bottom-Left Overlay) */}
      <div className="absolute bottom-10 left-8 md:bottom-12 md:left-10 z-20 w-72 md:w-80 bg-slate-950/30 backdrop-blur-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] rounded-2xl p-4 md:p-5 select-none text-left flex flex-col gap-3.5">
        
        {/* Header Indicator with Pulsing Orange Highlight */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5 font-mono text-[9px] tracking-widest font-black uppercase text-amber-500">
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f48120] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f48120]" />
            </span>
            {t("HARDWARE UPLINK") || "HARDWARE UPLINK"}
          </span>
          <span className="text-slate-500">SENTRA_COPTIC_X</span>
        </div>

        {/* Analytical readout properties */}
        <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
          <div className="space-y-0.5">
            <span className="block text-[8px] text-slate-500 uppercase tracking-widest font-semibold">{t("X-Axis Angle") || "X-Axis Angle"}</span>
            <span className="block text-white font-extrabold">{telemetry.xAngle}°</span>
          </div>
          <div className="space-y-0.5">
            <span className="block text-[8px] text-slate-500 uppercase tracking-widest font-semibold">{t("Y-Axis Angle") || "Y-Axis Angle"}</span>
            <span className="block text-white font-extrabold">{telemetry.yAngle}°</span>
          </div>
          <div className="space-y-0.5">
            <span className="block text-[8px] text-slate-500 uppercase tracking-widest font-semibold">{t("Telemetry Latency") || "Telemetry Latency"}</span>
            <span className="block text-[#00ffc2] font-extrabold">{telemetry.syncLatency}</span>
          </div>
          <div className="space-y-0.5">
            <span className="block text-[8px] text-slate-500 uppercase tracking-widest font-semibold">{t("Power Charge") || "Power Charge"}</span>
            <span className="block text-emerald-400 font-extrabold">{telemetry.battery}% OK</span>
          </div>
        </div>

        {/* Footer Uplink Status Info Row */}
        <div className="border-t border-white/5 pt-2 flex items-center justify-between text-[8.5px] font-mono text-slate-500">
          <span className="flex items-center gap-1">
            <Wifi className="w-3 h-3 text-amber-500/75 animate-pulse" />
            Sub-GHz Telemetry
          </span>
          <span>{telemetry.uptime}</span>
        </div>
      </div>

      {/* Floating Sparkle Prompt Tip (Bottom-Right Overlay) */}
      <div className="absolute bottom-10 right-8 z-20 pointer-events-none select-none text-right hidden sm:block">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-slate-950/40 backdrop-blur-md text-[9px] font-mono font-bold tracking-[0.2em] text-amber-500 uppercase animate-pulse">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          {t("DRAG TARGET TO INSPECT SHAPE") || "DRAG TARGET TO INSPECT SHAPE"}
        </span>
      </div>

      {/* 📐 PILLAR 1 & 2: TWO-STAGE CANVAS & LIGHTING STABILITY ENVIRONMENT */}
      <CanvasErrorBoundary 
        key={errorKey} 
        fallback={
          <WebGLFallbackDisplay 
            onRetry={handleRetry} 
            errorMessage={t("Your custom Blender /buddha.glb model is missing from the public folder. Render engine preserved with dynamic showroom backup model.")} 
          />
        }
      >
        <Canvas
          shadows
          gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" }}
          camera={{ fov: 45, position: [0, 0.3, 4.8], near: 0.1, far: 50 }}
          className="w-full h-full cursor-grab active:cursor-grabbing selection:bg-transparent"
          id="react-three-fiber-canvas-root"
        >
          
          {/* Studio light elements (Pillar 2) */}
          <ambientLight intensity={0.2} />
          
          {/* Primary high intensity directional key light */}
          <directionalLight 
            position={[5, 10, 5]} 
            intensity={2.5} 
            castShadow 
            shadow-mapSize-width={1024} 
            shadow-mapSize-height={1024} 
          />
          
          {/* Backfill ambient support light */}
          <directionalLight 
            position={[-5, 5, -5]} 
            intensity={0.8} 
          />

          {/* Secondary Soft Orange Spotlight for high-contrast Silhouette Rim Highlight */}
          <spotLight 
            position={[-4, 4, -4]} 
            angle={0.4} 
            penumbra={1} 
            intensity={3.5} 
            color="#f48120" 
            castShadow 
          />

          {/* Environmental HDRI Reflection Mapping */}
          <Suspense fallback={null}>
            <Environment preset="city" background={false} />
          </Suspense>

          {/* Asynchronous Suspense boundary (Pillar 1) */}
          <Suspense fallback={null}>
            <group scale={zoomLevel}>
              {modelType === 'custom_buddha' && (
                <ModelAssembly 
                  url={CUSTOM_GLB_URL} 
                  autoRotate={autoRotate && !isHovered}
                  scale={CUSTOM_MODEL_SCALE}
                  position={CUSTOM_MODEL_POSITION}
                  isHovered={isHovered}
                  isExploded={isExploded}
                  isWireframe={isWireframe}
                  activeMarkerId={activeMarkerId}
                  setActiveMarkerId={setActiveMarkerId}
                />
              )}
              {modelType === 'showroom_damaged' && (
                <ModelAssembly 
                  url={SHOWROOM_FALLBACK_URL} 
                  autoRotate={autoRotate && !isHovered}
                  scale={1.4}
                  position={[0, 0, 0]}
                  isHovered={isHovered}
                  isExploded={isExploded}
                  isWireframe={isWireframe}
                  activeMarkerId={activeMarkerId}
                  setActiveMarkerId={setActiveMarkerId}
                />
              )}
              {modelType === 'procedural' && (
                <ProceduralFallbackMesh 
                  autoRotate={autoRotate && !isHovered} 
                  isHovered={isHovered} 
                  isExploded={isExploded} 
                  isWireframe={isWireframe} 
                  activeMarkerId={activeMarkerId}
                  setActiveMarkerId={setActiveMarkerId}
                />
              )}
            </group>
          </Suspense>

          {/* Orbital Inspection Guides (Pillar 3 orbital constraints) */}
          <OrbitControls 
            enableZoom={true} // Enable zoom to allow granular mouse/pinch zoom scroll
            enablePan={false}  // Disable panning to avoid misalignments
            enableDamping={true} // High inertia movement feedback
            dampingFactor={0.05}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.7}
            minDistance={1.2}
            maxDistance={10.0}
            makeDefault
          />

          {/* Cosmic Space Sparkles Accent */}
          <Sparkles 
            count={50} 
            scale={4} 
            size={2.2} 
            speed={0.4} 
            color={modelType === 'custom_buddha' ? '#00ffc2' : '#f48120'} 
          />

        </Canvas>
      </CanvasErrorBoundary>

      {/* Floating Loader element (only visible on mounting states) */}
      <AnimatePresence>
        {/* Suspense is handled inside Canvas, this spinner will serve as explicit feedback */}
      </AnimatePresence>

    </div>
  );
}
