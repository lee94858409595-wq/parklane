// Global scroll progress (0..1), updated by SmoothScroll, read by the 3D rig.
export const scroll = { p: 0 };
export function setProgress(p: number) { scroll.p = Math.min(Math.max(p, 0), 1); }
