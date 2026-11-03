"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const codeLines = [
  { y: 0.28, x: -0.68, width: 0.66, color: "#a5b4fc" },
  { y: 0.05, x: -0.43, width: 0.98, color: "#5eead4" },
  { y: -0.18, x: -0.43, width: 0.54, color: "#fbbf24" },
  { y: -0.41, x: -0.2, width: 0.82, color: "#c4b5fd" },
  { y: -0.64, x: -0.68, width: 0.42, color: "#5eead4" },
];

function CodeEditor({ reducedMotion }: { reducedMotion: boolean }) {
  const editor = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!editor.current || reducedMotion) return;
    editor.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.42) * 0.09;
    editor.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.34) * 0.035;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.1} floatIntensity={reducedMotion ? 0 : 0.12} rotationIntensity={0}>
      <group ref={editor} rotation={[-0.08, -0.12, 0.02]}>
        {/* Compact, beveled editor frame */}
        <RoundedBox args={[2.8, 1.95, 0.2]} radius={0.13} smoothness={5}>
          <meshStandardMaterial color="#20212b" metalness={0.38} roughness={0.34} />
        </RoundedBox>

        {/* Screen */}
        <mesh position={[0, -0.04, 0.108]}>
          <planeGeometry args={[2.57, 1.48]} />
          <meshBasicMaterial color="#11131c" />
        </mesh>

        {/* Window bar and status lights */}
        <mesh position={[0, 0.76, 0.12]}>
          <planeGeometry args={[2.57, 0.2]} />
          <meshBasicMaterial color="#292b37" />
        </mesh>
        {[
          { x: -1.12, color: "#fb7185" },
          { x: -1.02, color: "#fbbf24" },
          { x: -0.92, color: "#34d399" },
        ].map((dot) => (
          <mesh key={dot.x} position={[dot.x, 0.76, 0.14]}>
            <circleGeometry args={[0.025, 16]} />
            <meshBasicMaterial color={dot.color} />
          </mesh>
        ))}

        {/* Syntax colored code strokes */}
        {codeLines.map((line, index) => (
          <mesh key={line.y} position={[line.x + line.width / 2, line.y, 0.12]}>
            <planeGeometry args={[line.width, index === 0 ? 0.055 : 0.045]} />
            <meshBasicMaterial color={line.color} />
          </mesh>
        ))}

        {/* Indentation marks */}
        <mesh position={[-0.91, -0.18, 0.121]}>
          <planeGeometry args={[0.012, 0.14]} />
          <meshBasicMaterial color="#4b5061" />
        </mesh>
        <mesh position={[-0.68, -0.41, 0.121]}>
          <planeGeometry args={[0.012, 0.14]} />
          <meshBasicMaterial color="#4b5061" />
        </mesh>

        {/* Terminal prompt */}
        <mesh position={[-0.96, -0.83, 0.12]}>
          <planeGeometry args={[0.12, 0.04]} />
          <meshBasicMaterial color="#5eead4" />
        </mesh>
        <mesh position={[-0.81, -0.83, 0.12]}>
          <planeGeometry args={[0.035, 0.07]} />
          <meshBasicMaterial color="#a5b4fc" />
        </mesh>
      </group>
    </Float>
  );
}

export function SkillsScene() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute right-1 top-24 z-0 hidden h-36 w-44 opacity-80 sm:block sm:right-6 sm:top-20 sm:h-40 sm:w-52 lg:right-[6%] lg:top-14 lg:h-44 lg:w-56" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 38 }} dpr={[1, 1.25]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <ambientLight intensity={1.25} />
        <pointLight position={[2, 3, 3]} intensity={2.1} color="#c4b5fd" />
        <pointLight position={[-2, -1, 2]} intensity={1.1} color="#5eead4" />
        <CodeEditor reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
