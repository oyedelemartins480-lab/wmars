"use client";
import { useEffect, useRef } from "react";

/** Scroll progress bar + light haptics on taps (where the phone supports it). */
export function Touch() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    }); };
    const tap = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      if ((e.target as HTMLElement).closest?.("a,button,label")) navigator.vibrate?.(6);
    };
    on(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    document.addEventListener("pointerdown", tap, { passive: true });
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); document.removeEventListener("pointerdown", tap); cancelAnimationFrame(raf); };
  }, []);
  return <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]"><div ref={bar} className="h-full origin-left scale-x-0 bg-[var(--color-sun)]" /></div>;
}
