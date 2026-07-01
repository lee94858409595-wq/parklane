"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const glow = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) { dot.current.style.left = x + "px"; dot.current.style.top = y + "px"; }
    };
    const loop = () => {
      gx += (x - gx) * 0.12; gy += (y - gy) * 0.12;
      if (glow.current) { glow.current.style.left = gx + "px"; glow.current.style.top = gy + "px"; }
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={glow} aria-hidden className="pointer-events-none fixed z-[150] hidden h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen md:block"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,.14), rgba(212,175,55,.04) 40%, transparent 70%)" }} />
      <div ref={dot} aria-hidden className="pointer-events-none fixed z-[151] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_14px_#d4af37] md:block" />
    </>
  );
}
