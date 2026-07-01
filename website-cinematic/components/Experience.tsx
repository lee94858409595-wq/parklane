"use client";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, DepthOfField, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import Tower from "@/components/three/Tower";
import Atmosphere from "@/components/three/Atmosphere";
import Rig from "@/components/three/Rig";

export default function Experience() {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className="fixed inset-0 -z-10" aria-hidden>
      <Canvas gl={{ antialias: true, alpha: true }} dpr={[1, 2]} camera={{ position: [0, 4, 20], fov: 50 }}
        onCreated={({ scene }) => { scene.fog = new THREE.FogExp2(0x0b0b0c, 0.03); }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[8, 16, 10]} intensity={1.2} color="#fff2d6" />
        <pointLight position={[0, 12, 3]} intensity={30} distance={40} color="#c6a15b" />
        <Tower />
        <Atmosphere />
        <Rig />
        {!reduced && (
          <EffectComposer enableNormalPass={false}>
            <Bloom intensity={0.8} luminanceThreshold={0.22} luminanceSmoothing={0.9} mipmapBlur radius={0.7} />
            <DepthOfField focusDistance={0.015} focalLength={0.06} bokehScale={3.2} />
            <Vignette eskil={false} offset={0.22} darkness={0.72} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
