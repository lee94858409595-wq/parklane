"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Tower({ x, z, w, d, h, floors }: { x: number; z: number; w: number; d: number; h: number; floors: number; }) {
  const group = useRef<THREE.Group>(null);
  const { meshes, edges } = useMemo(() => {
    const meshes: { geo: THREE.BoxGeometry; y: number }[] = [];
    const edges: { geo: THREE.EdgesGeometry; y: number }[] = [];
    let y = 0, cw = w, cd = d;
    const seg = h / floors;
    for (let i = 0; i < floors; i++) {
      const g = new THREE.BoxGeometry(cw, seg * 0.96, cd);
      meshes.push({ geo: g, y: y + seg / 2 });
      edges.push({ geo: new THREE.EdgesGeometry(g), y: y + seg / 2 });
      y += seg; cw *= 0.86; cd *= 0.86;
    }
    return { meshes, edges };
  }, [w, d, h, floors]);
  return (
    <group ref={group} position={[x, 0, z]}>
      {meshes.map((m, i) => (
        <mesh key={i} geometry={m.geo} position={[0, m.y, 0]}>
          <meshStandardMaterial color="#0c0c10" metalness={0.6} roughness={0.35} />
        </mesh>
      ))}
      {edges.map((e, i) => (
        <lineSegments key={i} geometry={e.geo} position={[0, e.y, 0]}>
          <lineBasicMaterial color="#d4af37" transparent opacity={0.55} />
        </lineSegments>
      ))}
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 900;
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 34;
      a[i * 3 + 1] = Math.random() * 20 - 1;
      a[i * 3 + 2] = (Math.random() - 0.5) * 26 - 4;
    }
    return a;
  }, []);
  useFrame(() => {
    const pts = ref.current;
    if (!pts) return;
    const arr = (pts.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
    for (let i = 0; i < count; i++) { arr[i * 3 + 1] += 0.014; if (arr[i * 3 + 1] > 18) arr[i * 3 + 1] = -1; }
    (pts.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f3e2a6" size={0.05} transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function Rig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  useFrame((state) => {
    mouse.current.x = state.pointer.x;
    mouse.current.y = state.pointer.y;
    const t = state.clock.elapsedTime;
    camera.position.x += (mouse.current.x * 2 - camera.position.x) * 0.04;
    camera.position.y += (3.2 - mouse.current.y * 1.4 - camera.position.y) * 0.04;
    camera.position.z = 13 + Math.sin(t * 0.1) * 0.6;
    camera.lookAt(0, 2.6, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      camera={{ position: [0, 3.2, 13], fov: 55 }}
      onCreated={({ scene }) => { scene.fog = new THREE.FogExp2(0x050505, 0.045); }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 12, 8]} intensity={1.1} color="#fff0d0" />
      <pointLight position={[0, 9, 2]} intensity={20} color="#d4af37" distance={30} />
      <Tower x={0} z={0} w={2.2} d={2.2} h={8} floors={8} />
      <Tower x={-3.6} z={-1.5} w={1.4} d={1.4} h={5} floors={5} />
      <Tower x={3.6} z={-1.6} w={1.6} d={1.6} h={6} floors={6} />
      <Tower x={-6.4} z={-3.6} w={1.1} d={1.1} h={3.6} floors={4} />
      <Tower x={6.4} z={-3.8} w={1.2} d={1.2} h={4.2} floors={4} />
      <Particles />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <ringGeometry args={[0.1, 10, 64]} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.06} side={THREE.DoubleSide} />
      </mesh>
      <Rig />
    </Canvas>
  );
}
