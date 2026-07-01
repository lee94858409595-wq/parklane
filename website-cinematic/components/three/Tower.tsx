"use client";
import { useMemo } from "react";
import * as THREE from "three";

// An ORIGINAL ParkLane tower: a slim dark blade + a shorter sculptural wing,
// full-height gold pinstripe edges, a faceted crown. (Not a real building.)
function Blade({ x, w, d, h, floors }: { x: number; w: number; d: number; h: number; floors: number }) {
  const parts = useMemo(() => {
    const m: { g: THREE.BufferGeometry; y: number; edge?: boolean }[] = [];
    let y = 0, cw = w, cd = d; const seg = h / floors;
    for (let i = 0; i < floors; i++) {
      const box = new THREE.BoxGeometry(cw, seg * 0.98, cd);
      m.push({ g: box, y: y + seg / 2 });
      m.push({ g: new THREE.EdgesGeometry(box), y: y + seg / 2, edge: true });
      y += seg; cw *= 0.94; cd *= 0.94;
    }
    return m;
  }, [w, d, h, floors]);
  return (
    <group position={[x, 0, 0]}>
      {parts.map((p, i) => p.edge ? (
        <lineSegments key={i} geometry={p.g} position={[0, p.y, 0]}>
          <lineBasicMaterial color="#c6a15b" transparent opacity={0.6} />
        </lineSegments>
      ) : (
        <mesh key={i} geometry={p.g} position={[0, p.y, 0]}>
          <meshStandardMaterial color="#0e0e11" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export default function Tower() {
  return (
    <group position={[0, -3, 0]}>
      <Blade x={0} w={1.5} d={1.5} h={13} floors={26} />
      <Blade x={-1.7} w={1.1} d={1.1} h={8} floors={16} />
      {/* crown */}
      <mesh position={[0, 10.2, 0]}>
        <coneGeometry args={[0.12, 1.6, 6]} />
        <meshStandardMaterial color="#d8bd86" emissive="#c6a15b" emissiveIntensity={0.6} metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}
