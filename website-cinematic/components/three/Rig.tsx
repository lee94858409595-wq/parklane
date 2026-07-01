"use client";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scroll } from "@/lib/scroll";

// Camera keyframes across the scroll (orbit + rise + zoom around the tower).
const KEYS: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [0, 4, 20],   look: [0, 4, 0] },   // intro / wide
  { pos: [10, 3, 14],  look: [0, 4, 0] },   // architecture — side
  { pos: [4, 9, 10],   look: [0, 7, 0] },   // technology — rising
  { pos: [-11, 6, 11], look: [0, 6, 0] },   // community — around
  { pos: [0, 12, 15],  look: [0, 8, 0] },   // tokenomics — high wide
  { pos: [7, 8, 9],    look: [0, 7, 0] },   // dashboard
  { pos: [-6, 14, 13], look: [0, 10, 0] },  // roadmap — crown rise
  { pos: [0, 18, 22],  look: [0, 8, 0] },   // future — pull back above
];

const va = new THREE.Vector3(), vb = new THREE.Vector3(), la = new THREE.Vector3(), lb = new THREE.Vector3();
const target = new THREE.Vector3(), look = new THREE.Vector3();

export default function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    const p = scroll.p * (KEYS.length - 1);
    const i = Math.min(Math.floor(p), KEYS.length - 2);
    const t = p - i;
    va.set(...KEYS[i].pos); vb.set(...KEYS[i + 1].pos);
    la.set(...KEYS[i].look); lb.set(...KEYS[i + 1].look);
    target.copy(va).lerp(vb, t);
    look.copy(la).lerp(lb, t);
    // gentle mouse parallax
    target.x += pointer.x * 1.4; target.y += -pointer.y * 0.8;
    camera.position.lerp(target, 0.06);
    camera.lookAt(look);
  });
  return null;
}
