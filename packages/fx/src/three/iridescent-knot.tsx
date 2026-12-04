import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { cn } from "../lib/cn.js";
import { Stage } from "./stage.js";
import { useThemeColor } from "./use-theme-color.js";

export interface IridescentKnotProps { className?: string; p?: number; q?: number }

function Knot({ color, p, q }: { color: string; p: number; q: number }) {
  const m = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (m.current) { m.current.rotation.x += dt * 0.15; m.current.rotation.y += dt * 0.22; } });
  return (
    <mesh ref={m}>
      <torusKnotGeometry args={[0.9, 0.26, 300, 48, p, q]} />
      <meshPhysicalMaterial color={color} metalness={0.55} roughness={0.12} iridescence={0.55} iridescenceIOR={1.5}
        iridescenceThicknessRange={[260, 520]} clearcoat={1} clearcoatRoughness={0.1} />
    </mesh>
  );
}

/** A metal knot with a thin-film sheen that shifts with the angle; tinted by the accent. */
export function IridescentKnot({ className, p = 2, q = 3 }: IridescentKnotProps) {
  const [ref, accent] = useThemeColor("--primary", "#2f6fe0");
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
      <Stage camera={{ position: [0, 0, 4.6], fov: 40 }} shadowY={-1.6}>
        <Float speed={1.3} rotationIntensity={0.4} floatIntensity={0.7}><Knot color={accent} p={p} q={q} /></Float>
      </Stage>
    </div>
  );
}
