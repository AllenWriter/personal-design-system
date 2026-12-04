import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { cn } from "../lib/cn.js";
import { LAND_H, LAND_MASK, LAND_W } from "./land-mask.js";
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
      <mesh><circleGeometry args={[0.012, 16]} /><meshBasicMaterial color="#22c27a" /></mesh>
      <mesh ref={ref}><ringGeometry args={[0.8, 1, 32]} /><meshBasicMaterial color="#22c27a" transparent side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

let landBits: Uint8Array | null = null;
function isLand(lat: number, lng: number) {
  if (!landBits) landBits = Uint8Array.from(atob(LAND_MASK), (c) => c.charCodeAt(0));
  const x = Math.min(LAND_W - 1, Math.floor(lng + 180)), y = Math.min(LAND_H - 1, Math.floor(90 - lat));
  const i = y * LAND_W + x;
  return (landBits[i >> 3]! & (1 << (i & 7))) !== 0;
}

type Tone = "dark" | "light";
const TONES = {
  dark: { ocean: "#08142a", glowOcean: 0.0, land: "#8db4ff", landOpacity: 0.95, landSize: 0.012, glow: "vec3(0.25,0.55,1.0)", glowPower: 1.0 },
  light: { ocean: "#d2e3ff", glowOcean: 0.8, land: "#1d4fd8", landOpacity: 1, landSize: 0.014, glow: "vec3(0.35,0.62,1.0)", glowPower: 0.7 },
} as const;

/** Dark when the globe sits inside a `.dark` element; follows theme switches. */
function useTone(ref: RefObject<HTMLElement | null>, forced?: Tone): Tone {
  const [tone, setTone] = useState<Tone>(forced ?? "dark");
  useEffect(() => {
    if (forced) return setTone(forced);
    const read = () => setTone(ref.current?.closest(".dark") ? "dark" : "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, [ref, forced]);
  return tone;
}

function GlobeBody({ dots = 26000, speed = 0.08, tone }: { dots?: number; speed?: number; tone: Tone }) {
  const g = useRef<THREE.Group>(null);
  const c = TONES[tone];
  // Even points over the sphere (Fibonacci lattice); keep the ones on land.
  const points = useMemo(() => {
    const out: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dots; i++) {
      const y = 1 - (i / (dots - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const x = Math.cos(t) * r, z = Math.sin(t) * r;
      const lat = 90 - (Math.acos(y) * 180) / Math.PI;
      let lng = (Math.atan2(z, -x) * 180) / Math.PI - 180;
      if (lng < -180) lng += 360;
      if (isLand(lat, lng)) out.push(x * 1.002, y * 1.002, z * 1.002);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(out), 3));
    return geo;
  }, [dots]);
  const arcs = useMemo(() => {
    const pairs: [number, number][] = [[0, 1], [1, 2], [0, 10], [10, 5], [5, 3], [3, 4], [4, 6], [6, 7], [7, 1], [0, 8], [6, 9], [2, 3]];
    return pairs.map(([a, b], i) => ({ a: EXCHANGES[a]!, b: EXCHANGES[b]!, color: i % 3 ? "#22c27a" : "#f0435a", speed: 0.35 + (i % 4) * 0.08 }));
  }, []);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * speed; });
  return (
    <group ref={g} rotation={[0.35, -1.2, 0]}>
      <mesh>
        <sphereGeometry args={[0.995, 64, 64]} />
        <meshPhysicalMaterial color={c.ocean} emissive={c.ocean} emissiveIntensity={c.glowOcean} roughness={0.6} metalness={0.1} clearcoat={0.5} />
      </mesh>
      <points geometry={points}>
        <pointsMaterial size={c.landSize} color={c.land} sizeAttenuation transparent opacity={c.landOpacity} />
      </points>
      <mesh scale={1.12}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial key={tone} transparent side={THREE.BackSide} depthWrite={false}
          vertexShader={`varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `}
          fragmentShader={`varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0,0,1.0)), 3.0) * ${c.glowPower.toFixed(2)}; gl_FragColor = vec4(${c.glow}, i); }`} />
      </mesh>
      {EXCHANGES.map((city) => <Ring key={city.name} city={city} />)}
      {arcs.map((a, i) => <Arc key={i} {...a} />)}
    </group>
  );
}

export interface GlobeProps {
  className?: string;
  speed?: number;
  /** Lattice points tried over the whole sphere; about 29% land. */
  dots?: number;
  /** Colors for a dark or light page. Leave out to follow the nearest `.dark`. */
  tone?: Tone;
}

/** A dotted Earth (continents from Natural Earth) with the big exchanges and trades arcing between them. */
export function Globe({ className, speed, dots, tone }: GlobeProps) {
  const box = useRef<HTMLDivElement>(null);
  const t = useTone(box, tone);
  return (
    <div ref={box} className={cn("h-full w-full", className)}>
      <Stage camera={{ position: [0, 0, 3.9], fov: 42 }} shadowY={false} studio={false}>
        <GlobeBody speed={speed} dots={dots} tone={t} />
      </Stage>
    </div>
  );
}
