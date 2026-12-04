import { Float, MeshDistortMaterial } from "@react-three/drei";
import { cn } from "../lib/cn.js";
import { Stage } from "./stage.js";
import { useThemeColor } from "./use-theme-color.js";

export interface CeramicOrbProps {
  className?: string;
  /** Glaze color. Leave out to use the palette accent. */
  color?: string;
  /** 0 is a sphere; 0.6 is liquid. */
  distort?: number;
  speed?: number;
}

/** A glazed blob that breathes. Clearcoat over a warm body, lit by the studio panels. */
export function CeramicOrb({ className, color, distort = 0.38, speed = 1.6 }: CeramicOrbProps) {
  const [ref, accent] = useThemeColor("--fx-3d-orb", "#ffd21f");
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
    <Stage camera={{ position: [0, 0, 4.2], fov: 38 }}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.1, 24]} />
          <MeshDistortMaterial color={color ?? accent} distort={distort} speed={speed} roughness={0.22} metalness={0} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
      </Float>
    </Stage>
    </div>
  );
}
