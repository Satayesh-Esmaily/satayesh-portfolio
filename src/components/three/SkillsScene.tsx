"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const colors = ["#4f46e5", "#0d9488", "#f59e0b", "#db2777"];

function SkillShape({ index, reducedMotion }: { index: number; reducedMotion: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current || reducedMotion) return;
    mesh.current.rotation.x += delta * (0.18 + index * 0.025);
    mesh.current.rotation.y += delta * (0.28 + index * 0.035);
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.15 + index * 0.12} rotationIntensity={reducedMotion ? 0 : 0.2} floatIntensity={reducedMotion ? 0 : 0.35}>
      <mesh ref={mesh} position={[(index % 2 ? 1 : -1) * (1.35 + (index % 3) * 0.2), ((index % 3) - 1) * 0.62, (index % 2) * 0.25]}>
        {index % 3 === 0 ? <icosahedronGeometry args={[0.48, 1]} /> : index % 3 === 1 ? <octahedronGeometry args={[0.48, 0]} /> : <torusKnotGeometry args={[0.3, 0.11, 72, 10]} />}
        <meshStandardMaterial color={colors[index % colors.length]} metalness={0.55} roughness={0.24} emissive={colors[index % colors.length]} emissiveIntensity={0.14} />
      </mesh>
    </Float>
  );
}

export function SkillsScene() {
  const reducedMotion = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 opacity-[0.2]" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 48 }} dpr={[1, 1.25]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <ambientLight intensity={1.1} />
        <pointLight position={[3, 4, 4]} intensity={2} color="#a5b4fc" />
        <pointLight position={[-4, -3, 2]} intensity={1.3} color="#5eead4" />
        {Array.from({ length: 8 }, (_, i) => <SkillShape key={i} index={i} reducedMotion={reducedMotion} />)}
      </Canvas>
    </div>
  );
}
