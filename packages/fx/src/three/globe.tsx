import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Stage } from "./stage.js";

export interface City { name: string; lat: number; lng: number }

export const EXCHANGES: City[] = [
  { name: "New York", lat: 40.71, lng: -74.0 },
  { name: "London", lat: 51.5, lng: -0.12 },
  { name: "Frankfurt", lat: 50.11, lng: 8.68 },
  { name: "Shanghai", lat: 31.23, lng: 121.47 },
  { name: "Hong Kong", lat: 22.32, lng: 114.17 },
  { name: "Tokyo", lat: 35.68, lng: 139.69 },
  { name: "Singapore", lat: 1.35, lng: 103.82 },
  { name: "Mumbai", lat: 19.08, lng: 72.88 },
  { name: "São Paulo", lat: -23.55, lng: -46.63 },
  { name: "Sydney", lat: -33.87, lng: 151.21 },
  { name: "San Francisco", lat: 37.77, lng: -122.42 },
];

function toVec(lat: number, lng: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function Arc({ a, b, color, speed }: { a: City; b: City; color: string; speed: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useMemo(() => {
    const s = toVec(a.lat, a.lng, 1), e = toVec(b.lat, b.lng, 1);
    const mid = s.clone().add(e).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(1 + s.distanceTo(e) * 0.45);
    const curve = new THREE.QuadraticBezierCurve3(s, mid, e);
    return new THREE.TubeGeometry(curve, 64, 0.006, 6, false);
  }, [a, b]);
  const uniforms = useMemo(() => ({ uT: { value: Math.random() }, uC: { value: new THREE.Color(color) } }), [color]);
  useFrame((_, dt) => { if (mat.current) mat.current.uniforms.uT!.value = (mat.current.uniforms.uT!.value + dt * speed) % 1.6; });
  return (
    <mesh geometry={geo}>
      <shaderMaterial ref={mat} transparent depthWrite={false} uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
        fragmentShader={`uniform float uT; uniform vec3 uC; varying vec2 vUv;
          void main(){ float d = uT - vUv.x; float a = smoothstep(0.0,0.05,d) * (1.0 - smoothstep(0.05,0.45,d)); gl_FragColor = vec4(uC, a * 0.95 + 0.06); }`} />
    </mesh>
  );
}

function Ring({ city }: { city: City }) {
  const ref = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => toVec(city.lat, city.lng, 1.002), [city]);
  const off = useMemo(() => Math.random(), []);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.6 + off) % 1;
    if (!ref.current) return;
    ref.current.scale.setScalar(0.02 + t * 0.08);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 1 - t;
  });
  return (
    <group position={pos} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize())}>
      <mesh><circleGeometry args={[0.012, 16]} /><meshBasicMaterial color="#2fd47f" /></mesh>
      <mesh ref={ref}><ringGeometry args={[0.8, 1, 32]} /><meshBasicMaterial color="#2fd47f" transparent side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

function GlobeBody({ dots = 4200, speed = 0.08 }: { dots?: number; speed?: number }) {
  const g = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const pos = new Float32Array(dots * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dots; i++) {
      const y = 1 - (i / (dots - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos.set([Math.cos(t) * r * 1.001, y * 1.001, Math.sin(t) * r * 1.001], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [dots]);
  const arcs = useMemo(() => {
    const pairs: [number, number][] = [[0, 1], [1, 2], [0, 10], [10, 5], [5, 3], [3, 4], [4, 6], [6, 7], [7, 1], [0, 8], [6, 9], [2, 3]];
    return pairs.map(([a, b], i) => ({ a: EXCHANGES[a]!, b: EXCHANGES[b]!, color: i % 3 ? "#2fd47f" : "#ff4d5e", speed: 0.35 + (i % 4) * 0.08 }));
  }, []);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * speed; });
  return (
    <group ref={g} rotation={[0.35, -1.2, 0]}>
      <mesh>
        <sphereGeometry args={[0.995, 64, 64]} />
        <meshPhysicalMaterial color="#060a14" roughness={0.55} metalness={0.2} clearcoat={0.6} />
      </mesh>
      <points geometry={points}>
        <pointsMaterial size={0.012} color="#51627f" sizeAttenuation transparent opacity={0.8} />
      </points>
      <mesh scale={1.12}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial transparent side={THREE.BackSide} depthWrite={false}
          vertexShader={`varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `}
          fragmentShader={`varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(0.25,0.55,1.0,1.0)*i; }`} />
      </mesh>
      {EXCHANGES.map((c) => <Ring key={c.name} city={c} />)}
      {arcs.map((a, i) => <Arc key={i} {...a} />)}
    </group>
  );
}

export interface GlobeProps { className?: string; speed?: number; dots?: number }

/** A dotted globe with the world's big exchanges and trades arcing between them. */
export function Globe({ className, speed, dots }: GlobeProps) {
  return (
    <Stage className={className} camera={{ position: [0, 0, 3.9], fov: 42 }} shadowY={false} studio={false}>
      <GlobeBody speed={speed} dots={dots} />
    </Stage>
  );
}
