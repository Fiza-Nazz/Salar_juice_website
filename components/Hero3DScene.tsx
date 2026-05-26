"use client";

import { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/* ─── Shared scroll state ─── */
const scrollState = { progress: 0, sectionProgress: 0 };

function useScrollTracker() {
  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight;
      const y = window.scrollY;
      scrollState.progress = Math.min(y / (h * 3), 1);
      scrollState.sectionProgress = Math.min(y / h, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

/* ─── Premium juice bottle mesh ─── */
function PremiumBottle({
  position,
  liquidColor,
  capColor = "#d4af37",
  delay = 0,
  scrollOffsetX = 0,
  scrollRotation = 1,
  baseScale = 1,
}: {
  position: [number, number, number];
  liquidColor: string;
  capColor?: string;
  delay?: number;
  scrollOffsetX?: number;
  scrollRotation?: number;
  baseScale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (!groupRef.current) return;
    const sp = scrollState.progress;
    const sectP = scrollState.sectionProgress;
    const t = performance.now() * 0.001;

    // Continuous slow rotation + scroll-driven rotation
    const targetRotY = t * 0.25 + sp * Math.PI * scrollRotation * 2 + delay;
    groupRef.current.rotation.y +=
      (targetRotY - groupRef.current.rotation.y) * Math.min(dt * 4, 1);

    // Slight tilt on scroll
    const targetTilt = sectP * 0.15;
    groupRef.current.rotation.z +=
      (targetTilt - groupRef.current.rotation.z) * Math.min(dt * 3, 1);

    // Float + scroll drift
    const floatY = Math.sin(t * 0.9 + delay) * 0.08;
    const targetY = position[1] + floatY - sectP * 2.5;
    groupRef.current.position.y +=
      (targetY - groupRef.current.position.y) * Math.min(dt * 4, 1);

    // Scroll-driven X movement
    const targetX = position[0] + sectP * scrollOffsetX;
    groupRef.current.position.x +=
      (targetX - groupRef.current.position.x) * Math.min(dt * 4, 1);

    // Scale fade with scroll
    const targetScale = Math.max(0, 1 - sectP * 1.3) * baseScale;
    const cs = groupRef.current.scale.x;
    const ns = cs + (targetScale - cs) * Math.min(dt * 5, 1);
    groupRef.current.scale.setScalar(ns);
  });

  const glassMat = {
    color: new THREE.Color(liquidColor),
    transmission: 0.92,
    roughness: 0.05,
    metalness: 0,
    thickness: 1.1,
    ior: 1.45,
    transparent: true,
    opacity: 0.85,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  };

  return (
    <group ref={groupRef} position={position}>
      {/* Bottle body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.38, 1.8, 64]} />
        <meshPhysicalMaterial {...glassMat} />
      </mesh>

      {/* Shoulder */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.34, 0.42, 48]} />
        <meshPhysicalMaterial {...glassMat} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.36, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.14, 0.24, 32]} />
        <meshPhysicalMaterial {...glassMat} />
      </mesh>

      {/* Cap — premium metallic gold */}
      <mesh position={[0, 1.54, 0]} castShadow>
        <cylinderGeometry args={[0.125, 0.125, 0.16, 32]} />
        <meshStandardMaterial
          color={capColor}
          metalness={0.95}
          roughness={0.15}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Cap rim */}
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.02, 32]} />
        <meshStandardMaterial color={capColor} metalness={1} roughness={0.05} />
      </mesh>

      {/* Liquid (inside bottle) */}
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.3, 0.34, 1.4, 32]} />
        <meshStandardMaterial
          color={liquidColor}
          transparent
          opacity={0.7}
          roughness={0.15}
        />
      </mesh>

      {/* Liquid surface highlight */}
      <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.28, 0.32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
      </mesh>

      {/* Label band */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.355, 0.355, 0.85, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Label accent line */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.357, 0.357, 0.02, 64, 1, true]} />
        <meshStandardMaterial color={capColor} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.357, 0.357, 0.02, 64, 1, true]} />
        <meshStandardMaterial color={capColor} metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

/* ─── Volumetric light rays ─── */
function LightRays() {
  return (
    <>
      <spotLight
        position={[-3, 6, 2]}
        angle={0.4}
        penumbra={0.8}
        intensity={4}
        color="#d4af37"
        castShadow
      />
      <spotLight
        position={[3, 5, -2]}
        angle={0.5}
        penumbra={0.9}
        intensity={3}
        color="#f97316"
      />
      <spotLight
        position={[0, 4, 4]}
        angle={0.6}
        penumbra={1}
        intensity={2}
        color="#ffffff"
      />
      <pointLight position={[0, -2, 2]} intensity={0.5} color="#15803d" />
    </>
  );
}

/* ─── Camera scroll controller ─── */
function CameraController() {
  const { camera } = useThree();
  useScrollTracker();

  useFrame((_, dt) => {
    const sp = scrollState.sectionProgress;
    const tt = performance.now() * 0.001;

    // Camera moves back & up as user scrolls
    const targetZ = 6 + sp * 2;
    const targetY = sp * 1.5;
    const targetX = Math.sin(tt * 0.2) * 0.3;

    camera.position.x += (targetX - camera.position.x) * Math.min(dt * 2, 1);
    camera.position.y += (targetY - camera.position.y) * Math.min(dt * 2, 1);
    camera.position.z += (targetZ - camera.position.z) * Math.min(dt * 2, 1);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── Floating particles ─── */
function Particles({ count = 120 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useRef<Float32Array>(null!);
  const velocities = useRef<Float32Array>(null!);

  if (!positions.current) {
    positions.current = new Float32Array(count * 3);
    velocities.current = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions.current[i * 3] = (Math.random() - 0.5) * 10;
      positions.current[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions.current[i * 3 + 2] = (Math.random() - 0.5) * 5;
      velocities.current[i] = 0.0006 + Math.random() * 0.002;
    }
  }

  useFrame(() => {
    if (!ref.current) return;
    const arr = (ref.current.geometry.attributes.position as THREE.BufferAttribute)
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += velocities.current[i];
      if (arr[i * 3 + 1] > 4) arr[i * 3 + 1] = -4;
    }
    (ref.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate =
      true;
    ref.current.rotation.y += 0.0008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute args={[positions.current, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#d4af37"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ─── Scene ─── */
function Scene() {
  return (
    <>
      <CameraController />

      {/* Base lighting */}
      <ambientLight intensity={0.25} />
      <LightRays />

      <Environment preset="night" />

      {/* Hero bottles in formation */}
      <PremiumBottle
        position={[-2.6, 0.1, -1]}
        liquidColor="#f97316"
        capColor="#d4af37"
        delay={0}
        scrollOffsetX={-1.5}
        scrollRotation={1.2}
        baseScale={1.0}
      />
      <PremiumBottle
        position={[0, 0.3, 0.5]}
        liquidColor="#fbbf24"
        capColor="#d4af37"
        delay={0.8}
        scrollOffsetX={0}
        scrollRotation={1.5}
        baseScale={1.2}
      />
      <PremiumBottle
        position={[2.6, 0.1, -1]}
        liquidColor="#dc2626"
        capColor="#d4af37"
        delay={1.6}
        scrollOffsetX={1.5}
        scrollRotation={1.2}
        baseScale={1.0}
      />
      <PremiumBottle
        position={[-1.3, -0.5, 1.5]}
        liquidColor="#15803d"
        capColor="#d4af37"
        delay={2.4}
        scrollOffsetX={-2.2}
        scrollRotation={0.8}
        baseScale={0.85}
      />
      <PremiumBottle
        position={[1.3, -0.5, 1.5]}
        liquidColor="#3b82f6"
        capColor="#d4af37"
        delay={3.2}
        scrollOffsetX={2.2}
        scrollRotation={0.8}
        baseScale={0.85}
      />

      <Particles count={150} />

      {/* Ground reflection */}
      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.5}
        scale={12}
        blur={2.5}
        far={3}
      />
    </>
  );
}

/* ─── Export ─── */
export default function Hero3DScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        performance={{ min: 0.5 }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
