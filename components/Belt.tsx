"use client";
import { useEffect, useRef } from "react";

/** Conveyor belt of focus-area pills: drifts on its own, speeds up with scrolling, and can be dragged. */
export function Belt({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, vel = 0, drag = false, lastX = 0, lastY = window.scrollY, raf = 0, hover = false;
    const half = () => el.scrollWidth / 2;
    const tick = () => {
      const sy = window.scrollY; const sv = (sy - lastY) * 0.35; lastY = sy;
      if (!drag) { vel += ((reduce ? 0 : hover ? -0.5 : -1.1) + sv * -1 - vel) * 0.08; x += vel; }
      const h = half(); if (h) { if (x <= -h) x += h; if (x > 0) x -= h; }
      el.style.transform = `translate3d(${x}px,0,0)`; raf = requestAnimationFrame(tick);
    };
    tick();
    const down = (e: PointerEvent) => { drag = true; lastX = e.clientX; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; x += dx; vel = dx; };
    const up = () => { drag = false; };
    const parent = el.parentElement!;
    const enter = () => { hover = true; }, leave = () => { hover = false; };
    parent.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    parent.addEventListener("pointerenter", enter); parent.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); parent.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); parent.removeEventListener("pointerenter", enter); parent.removeEventListener("pointerleave", leave); };
  }, []);
  return <div className="belt"><div ref={track} className="belt-track" aria-hidden>{children}</div></div>;
}
