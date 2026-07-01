"use client";
import dynamic from "next/dynamic";
// R3F canvas must not be server-rendered — load it client-only from a client boundary.
const Experience3D = dynamic(() => import("@/components/Experience"), { ssr: false });
export default function ExperienceClient() { return <Experience3D />; }
