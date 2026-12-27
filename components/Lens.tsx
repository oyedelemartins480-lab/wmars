"use client";
import { useEffect, useRef, useState } from "react";
import { PHOTOS, src, srcSet } from "@/lib/photos";
import { Icon } from "./Icons";

/** Hero photo: Lagos in black and white with a round lens of full colour. The lens wanders on its own and follows a finger or mouse. */
export function Lens() {
  const box = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, x = 62, y = 40, tx = 62, ty = 40, held = 0, on = true;
    const set = () => { el.style.setProperty("--x", `${x}%`); el.style.setProperty("--y", `${y}%`); };
    set();
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = ((e.clientX - b.left) / b.width) * 100; ty = ((e.clientY - b.top) / b.height) * 100; held = performance.now();
      if (still) { x = tx; y = ty; set(); }
    };
    el.addEventListener("pointermove", move, { passive: true }); el.addEventListener("pointerdown", move, { passive: true });
    const loop = (t: number) => {
      if (t - held > 1800) { tx = 52 + Math.sin(t / 2600) * 30; ty = 48 + Math.cos(t / 3400) * 26; }
      const s = t - held > 1800 ? 0.03 : 0.14; x += (tx - x) * s; y += (ty - y) * s; set();
      if (on) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on && !still) raf = requestAnimationFrame(loop); });
    io.observe(el);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move); };
  }, []);
  const img = { src: src("market", 1200), srcSet: srcSet("market"), sizes: "(min-width: 1024px) 50vw, 100vw", decoding: "async" as const };
  return (
    <div ref={box} className={`lens ${full ? "full" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...img} alt={PHOTOS.market.alt} fetchPriority="high" className="lens-bw" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...img} alt="" className="lens-c" />
      <button type="button" aria-pressed={full} onClick={() => setFull((v) => !v)} className="lens-btn"><Icon name={full ? "moon" : "sun"} size={18} />{full ? "Black and white" : "See it in colour"}</button>
    </div>
  );
}
