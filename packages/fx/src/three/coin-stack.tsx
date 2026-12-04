import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Stage } from "./stage.js";

function Coin({ y = 0, tilt = 0 }: { y?: number; tilt?: number }) {
  return (
    <group position={[0, y, 0]} rotation={[0, tilt, 0]}>
      <mesh>
        <cylinderGeometry args={[0.7, 0.7, 0.12, 64]} />
        <meshPhysicalMaterial color="#f0c040" metalness={0.9} roughness={0.32} clearcoat={0.4} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-y={0.06}>
        <torusGeometry args={[0.6, 0.025, 12, 64]} />
        <meshPhysicalMaterial color="#ffd96a" metalness={1} roughness={0.2} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-y={-0.06}>
        <torusGeometry args={[0.6, 0.025, 12, 64]} />
        <meshPhysicalMaterial color="#ffd96a" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Spinner() {
  const g = useRef<Group>(null);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * 1.4; });
  return (
    <group ref={g} position={[0, 0.9, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
      <Coin />
    </group>
  );
}

/** A stack of gold coins with one spinning above it. Money New's mark of a gain. */
export function CoinStack({ className, count = 6 }: { className?: string; count?: number }) {
  return (
    <Stage className={className} camera={{ position: [3.2, 2, 4.4], fov: 34 }} shadowY={-0.95}>
      <group position={[0, -0.85, 0]}>
        {Array.from({ length: count }, (_, i) => <Coin key={i} y={i * 0.125} tilt={i * 0.4} />)}
      </group>
      <Float speed={2} floatIntensity={0.6} rotationIntensity={0.2}>
        <Spinner />
      </Float>
    </Stage>
  );
}
