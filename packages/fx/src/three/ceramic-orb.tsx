import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Stage } from "./stage.js";

export interface CeramicOrbProps {
  className?: string;
  color?: string;
  /** 0 is a sphere; 0.6 is liquid. */
  distort?: number;
  speed?: number;
}

/** A glazed blob that breathes. Clearcoat over a warm body, lit by the studio panels. */
export function CeramicOrb({ className, color = "#1d4ed8", distort = 0.38, speed = 1.6 }: CeramicOrbProps) {
  return (
    <Stage className={className} camera={{ position: [0, 0, 4.2], fov: 38 }}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.1, 24]} />
          <MeshDistortMaterial color={color} distort={distort} speed={speed} roughness={0.22} metalness={0} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
      </Float>
    </Stage>
  );
}
