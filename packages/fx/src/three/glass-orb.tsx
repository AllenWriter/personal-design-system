import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { cn } from "../lib/cn.js";
import { Stage } from "./stage.js";
import { useThemeColor } from "./use-theme-color.js";

export interface GlassOrbProps { className?: string; shape?: "knot" | "sphere" | "torus" }

function Backdrop({ accent }: { accent: string }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (g.current) g.current.rotation.z += dt * 0.12; });
  const cols = [accent, "#22c27a", "#f0435a", accent, "#7fb2ff"];
  return (
    <group ref={g} position={[0, 0, -1.6]}>
      {cols.map((c, i) => {
        const a = (i / cols.length) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0]}>
            <capsuleGeometry args={[0.22, 1.3, 8, 24]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.6} roughness={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}

function Glass({ shape, bg }: { shape: NonNullable<GlassOrbProps["shape"]>; bg: string }) {
  const m = useRef<THREE.Mesh>(null);
  const background = useMemo(() => new THREE.Color(bg), [bg]);
  useFrame(({ pointer }, dt) => {
    if (!m.current) return;
    m.current.rotation.y += dt * 0.25;
    m.current.rotation.x = THREE.MathUtils.lerp(m.current.rotation.x, pointer.y * 0.6, 0.05);
    m.current.rotation.z = THREE.MathUtils.lerp(m.current.rotation.z, -pointer.x * 0.4, 0.05);
  });
  return (
    <mesh ref={m}>
      {shape === "knot" ? <torusKnotGeometry args={[0.85, 0.3, 220, 40]} /> : shape === "torus" ? <torusGeometry args={[1, 0.42, 64, 128]} /> : <sphereGeometry args={[1.15, 96, 96]} />}
      <MeshTransmissionMaterial samples={6} resolution={512} thickness={0.9} roughness={0.05} transmission={1} ior={1.35}
        chromaticAberration={0.12} anisotropy={0.3} distortion={0.25} distortionScale={0.4} temporalDistortion={0.08} backside background={background} />
    </mesh>
  );
}

/** Refracting glass over a turning ring of the accent, green and red. Follows the pointer. */
export function GlassOrb({ className, shape = "knot" }: GlassOrbProps) {
  const [ref, accent] = useThemeColor("--primary", "#2f6fe0");
  const [bgRef, bg] = useThemeColor("--background", "#f4f8ff");
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
      <div ref={bgRef} className="hidden" />
      <Stage camera={{ position: [0, 0, 5], fov: 40 }} shadowY={false}>
        <Backdrop accent={accent} />
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}><Glass shape={shape} bg={bg} /></Float>
      </Stage>
    </div>
  );
}
