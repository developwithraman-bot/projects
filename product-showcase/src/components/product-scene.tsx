"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";

type SceneProps = { onReady?: (object: THREE.Group) => void; tone?: string };

function Bottle({ onReady, tone = "#c7b59b" }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useEffect(() => {
    if (group.current) onReady?.(group.current);
  }, [onReady]);

  const profile = [
    new THREE.Vector2(0, -1.28),
    new THREE.Vector2(0.72, -1.28),
    new THREE.Vector2(0.82, -1.16),
    new THREE.Vector2(0.84, -0.98),
    new THREE.Vector2(0.84, 0.52),
    new THREE.Vector2(0.8, 0.72),
    new THREE.Vector2(0.66, 0.84),
    new THREE.Vector2(0.34, 0.9),
    new THREE.Vector2(0.3, 1.13),
    new THREE.Vector2(0, 1.13),
  ];

  return (
    <group ref={group} scale={viewport.width < 5 ? 0.78 : 1}>
      <Float speed={0.65} rotationIntensity={0.025} floatIntensity={0.055}>
        <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
          <latheGeometry args={[profile, 64]} />
          <meshPhysicalMaterial color="#eee9df" metalness={0.08} roughness={0.16} transmission={0.28} thickness={0.55} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.765, 0.765, 1.08, 64, 1, true]} />
          <meshPhysicalMaterial color={tone} roughness={0.22} metalness={0.02} transparent opacity={0.82} />
        </mesh>
        <mesh position={[0, 1.18, 0]} castShadow>
          <cylinderGeometry args={[0.31, 0.31, 0.22, 48]} />
          <meshStandardMaterial color="#c8c5bd" metalness={0.72} roughness={0.24} />
        </mesh>
        <mesh position={[0, 1.46, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.42, 48]} />
          <meshStandardMaterial color="#d8d5cd" metalness={0.78} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.12, 0.825]}>
          <planeGeometry args={[1.18, 0.58]} />
          <meshStandardMaterial color="#f4f1e9" roughness={0.82} />
        </mesh>
        <mesh position={[0, -0.04, 0.838]}>
          <planeGeometry args={[0.84, 0.012]} />
          <meshBasicMaterial color="#b8a78f" />
        </mesh>
      </Float>
    </group>
  );
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 1, -3]} intensity={1.2} color="#e8e1d4" />
      <spotLight position={[0, 5, 2]} intensity={35} angle={0.35} penumbra={1} />
    </>
  );
}

export default function ProductScene({ onReady, tone }: SceneProps) {
  return (
    <div className="stage-canvas" aria-label="Interactive three-dimensional product display">
      <Canvas camera={{ position: [0, 0, 6.7], fov: 34 }} dpr={[1, 1.6]} shadows gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <StudioLights />
          <Bottle onReady={onReady} tone={tone} />
          <ContactShadows position={[0, -1.42, 0]} opacity={0.24} scale={4.4} blur={2.6} far={3} />
        </Suspense>
      </Canvas>
    </div>
  );
}
