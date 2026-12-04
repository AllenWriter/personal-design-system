import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { cn } from "../lib/cn.js";
import { Stage } from "./stage.js";
import { useThemeColor } from "./use-theme-color.js";

export interface VolSurfaceProps { className?: string; /** Breathe the surface over time. */ live?: boolean }

const N = 64;
/** Implied volatility by moneyness (x, -1…1) and expiry (y, 0…1): a smile that flattens with time. */
const iv = (x: number, y: number, t: number) => 0.22 + (0.55 - 0.35 * y) * (x * x) + 0.08 * (x < 0 ? -x : 0) * (1 - y) + 0.03 * Math.sin(t * 0.8 + x * 3 + y * 4);

function Surface({ accent, live }: { accent: string; live: boolean }) {
  const g = useRef<THREE.Group>(null);
  const geo = useMemo(() => {
    const p = new THREE.PlaneGeometry(3.2, 2.4, N, N);
    p.rotateX(-Math.PI / 2);
    p.setAttribute("color", new THREE.BufferAttribute(new Float32Array((N + 1) * (N + 1) * 3), 3));
    return p;
  }, []);
  const lo = useMemo(() => new THREE.Color(accent), [accent]);
  const hi = useMemo(() => new THREE.Color("#f0435a"), []);
  const mid = useMemo(() => new THREE.Color("#22c27a"), []);
  const shape = (t: number) => {
    const pos = geo.attributes.position as THREE.BufferAttribute, col = geo.attributes.color as THREE.BufferAttribute;
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / 1.6, y = pos.getZ(i) / 2.4 + 0.5;
      const v = iv(x, y, t);
      pos.setY(i, (v - 0.22) * 2.4);
      const k = Math.min(1, (v - 0.2) / 0.55);
      c.copy(lo).lerp(mid, Math.min(1, k * 2)).lerp(hi, Math.max(0, k * 2 - 1));
      col.setXYZ(i, c.r, c.g, c.b);
    }
    pos.needsUpdate = true; col.needsUpdate = true;
    geo.computeVertexNormals();
  };
  useMemo(() => shape(0), [lo]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }, dt) => {
    if (live) shape(clock.elapsedTime);
    if (g.current) g.current.rotation.y += dt * 0.12;
  });
  return (
    <group ref={g} position={[0, -0.5, 0]}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial vertexColors side={THREE.DoubleSide} roughness={0.35} metalness={0.15} clearcoat={0.8} />
      </mesh>
      <mesh geometry={geo} position={[0, 0.004, 0]}>
        <meshBasicMaterial wireframe color="#ffffff" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

/** An options volatility surface: moneyness by expiry, colored low to high. */
export function VolSurface({ className, live = true }: VolSurfaceProps) {
  const [ref, accent] = useThemeColor("--primary", "#2f6fe0");
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
      <Stage camera={{ position: [2.8, 2.4, 3.6], fov: 38 }} shadowY={-0.7}>
        <Surface accent={accent} live={live} />
      </Stage>
    </div>
  );
}
