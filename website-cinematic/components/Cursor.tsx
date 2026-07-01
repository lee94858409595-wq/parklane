"use client";
import { useEffect, useRef } from "react";
export default function Cursor() {
  const glow = useRef<HTMLDivElement>(null); const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y, raf = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; if (dot.current){ dot.current.style.left = x+"px"; dot.current.style.top = y+"px"; } };
    const loop = () => { gx += (x-gx)*.12; gy += (y-gy)*.12; if (glow.current){ glow.current.style.left = gx+"px"; glow.current.style.top = gy+"px"; } raf = requestAnimationFrame(loop); };
    addEventListener("mousemove", move); raf = requestAnimationFrame(loop);
    return () => { removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (<><div ref={glow} className="cur-glow" aria-hidden /><div ref={dot} className="cur-dot" aria-hidden /></>);
}
