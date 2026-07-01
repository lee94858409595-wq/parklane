"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Atmosphere() {
  const pts = useRef<THREE.Points>(null);
  const N = 700;
  const positions = useMemo(() => {
    const a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { a[i*3]=(Math.random()-0.5)*40; a[i*3+1]=Math.random()*26-4; a[i*3+2]=(Math.random()-0.5)*40; }
    return a;
  }, []);
  useFrame(() => {
    const p = pts.current; if (!p) return;
    const arr = (p.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
    for (let i = 0; i < N; i++) { arr[i*3+1] += 0.01; if (arr[i*3+1] > 22) arr[i*3+1] = -4; }
    (p.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });
  return (
    <>
      <points ref={pts}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color="#d8bd86" size={0.045} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-3.01,0]}>
        <ringGeometry args={[0.2, 26, 96]} />
        <meshBasicMaterial color="#c6a15b" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}
