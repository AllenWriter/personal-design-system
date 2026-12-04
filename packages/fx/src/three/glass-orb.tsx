import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { cn } from "../lib/cn.js";
import { Stage } from "./stage.js";
import { useThemeColor } from "./use-theme-color.js";

export interface GlassOrbProps { className?: string; shape?: "knot" | "sphere" | "torus" }

/** Shades of one color, from deep to pale, so the glass refracts a single hue. */
function shades(accent: string, bg: string) {
  const a = new THREE.Color(accent), b = new THREE.Color(bg);
  const dark = b.r + b.g + b.b < 1.2;
  return {
    dark,
    deep: a.clone().lerp(b, 0.45),
    base: a.clone(),
    pale: a.clone().lerp(new THREE.Color("#ffffff"), 0.55),
    tint: a.clone().lerp(new THREE.Color("#ffffff"), 0.82),
    bg: b,
  };
}

/** A sun of the accent behind the glass, with three moons of its shades. */
function Backdrop({ s }: { s: ReturnType<typeof shades> }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (g.current) g.current.rotation.z += dt * 0.15; });
  const glow = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const x = c.getContext("2d")!;
    const r = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    const h = `#${s.base.getHexString()}`;
    r.addColorStop(0, `${h}d0`);
    r.addColorStop(0.3, `${h}70`);
    r.addColorStop(0.6, `${h}22`);
    r.addColorStop(1, `${h}00`);
    x.fillStyle = r; x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [s.base]);
  return (
    <group position={[0, 0, -2]}>
      <mesh><planeGeometry args={[5.2, 5.2]} /><meshBasicMaterial map={glow} transparent depthWrite={false} opacity={s.dark ? 0.9 : 0.75} /></mesh>
      <group ref={g}>
        {[s.deep, s.pale, s.base].map((c, i) => {
          const a = (i / 3) * Math.PI * 2 + 0.6;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0.3]}>
              <sphereGeometry args={[0.32 - i * 0.05, 48, 48]} />
              <meshStandardMaterial color={c} roughness={0.35} metalness={0.1} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Glass({ shape, s }: { shape: NonNullable<GlassOrbProps["shape"]>; s: ReturnType<typeof shades> }) {
  const m = useRef<THREE.Mesh>(null);
  useFrame(({ pointer }, dt) => {
    if (!m.current) return;
    m.current.rotation.y += dt * 0.25;
    m.current.rotation.x = THREE.MathUtils.lerp(m.current.rotation.x, pointer.y * 0.6, 0.05);
    m.current.rotation.z = THREE.MathUtils.lerp(m.current.rotation.z, -pointer.x * 0.4, 0.05);
  });
  return (
    <mesh ref={m}>
      {shape === "knot" ? <torusKnotGeometry args={[0.82, 0.28, 220, 40]} /> : shape === "torus" ? <torusGeometry args={[1, 0.4, 64, 128]} /> : <sphereGeometry args={[1.1, 96, 96]} />}
      {/* Keyed so a palette or theme switch rebuilds the material with the new colors. */}
      <MeshTransmissionMaterial key={`#${s.base.getHexString()}${s.bg.getHexString()}`}
        samples={6} resolution={512} thickness={0.7} roughness={0.04} transmission={1} ior={1.28}
        chromaticAberration={0.03} anisotropy={0.15} distortion={0.12} distortionScale={0.3} temporalDistortion={0.05}
        color={s.tint} attenuationColor={s.pale} attenuationDistance={1.6} background={s.bg} backside backsideThickness={0.3} />
    </mesh>
  );
}

/** Clear glass over a sun of the palette's accent. Leans toward the pointer. */
export function GlassOrb({ className, shape = "knot" }: GlassOrbProps) {
  const [ref, accent] = useThemeColor("--primary", "#2f6fe0");
  const [bgRef, bg] = useThemeColor("--background", "#f4f8ff");
  const s = useMemo(() => shades(accent, bg), [accent, bg]);
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
      <div ref={bgRef} className="hidden" />
      <Stage camera={{ position: [0, 0, 5], fov: 40 }} shadowY={false}>
        <Backdrop s={s} />
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}><Glass shape={shape} s={s} /></Float>
      </Stage>
    </div>
  );
}
