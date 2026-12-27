"use client";
import { useEffect, useRef } from "react";

/** Global interaction layer: scroll progress, haptics, reveal-on-scroll, cursor ring, magnetic buttons, card tilt. */
export function Touch() {
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const prog = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    }); };
    prog(); window.addEventListener("scroll", prog, { passive: true }); window.addEventListener("resize", prog);

    const down = (e: PointerEvent) => { if (e.pointerType === "touch" && (e.target as HTMLElement).closest?.("a,button,label")) navigator.vibrate?.(6); };
    document.addEventListener("pointerdown", down, { passive: true });

    // reveal on scroll: elements inside a horizontal scroller reveal with their scroller
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main :is(h2,.lede,.tile,.row,ol>li,ul>li,form,article,.rv-x)")).filter((el) => !el.closest("#top") && !el.closest(".door,.stack-card"));
    const watch = new Map<Element, HTMLElement[]>();
    targets.forEach((el) => {
      const host = (el.closest(".snap-x") as HTMLElement | null) ?? el;
      if (host !== el && host.contains(el) && el.parentElement !== host && !el.matches(".tile,article")) return;
      el.classList.add("rv");
      const sib = Array.from(el.parentElement?.children ?? []).indexOf(el);
      el.style.setProperty("--d", `${Math.min(sib, 6) * 70}ms`);
      watch.set(host, [...(watch.get(host) ?? []), el]);
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      (watch.get(e.target) ?? []).forEach((el) => el.classList.add("in")); io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    watch.forEach((_, host) => io.observe(host));

    // phones: a photo turns to colour while it is in the middle of the screen
    const lit = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)), { rootMargin: "-28% -20% -28% -20%" });
    if (!window.matchMedia("(hover: hover)").matches) document.querySelectorAll(".photo").forEach((n) => lit.observe(n));

    let cleanFine = () => {};
    if (fine && !reduce) {
      let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, rr = 0, seen = false;
      const move = (e: PointerEvent) => {
        x = e.clientX; y = e.clientY;
        if (!seen) { seen = true; rx = x; ry = y; ring.current?.style.setProperty("opacity", "1"); }
        const t = e.target as HTMLElement;
        ring.current?.classList.toggle("big", !!t.closest?.("a,button,label,[role=tab]"));
        const tile = t.closest?.<HTMLElement>(".tile");
        document.querySelectorAll<HTMLElement>(".tile.tilting").forEach((n) => { if (n !== tile) { n.classList.remove("tilting"); n.style.removeProperty("--rx"); n.style.removeProperty("--ry"); } });
        if (tile && e.pointerType === "mouse") {
          const b = tile.getBoundingClientRect();
          tile.classList.add("tilting");
          tile.style.setProperty("--ry", `${((x - b.left) / b.width - 0.5) * 9}deg`);
          tile.style.setProperty("--rx", `${(0.5 - (y - b.top) / b.height) * 9}deg`);
        }
        const mag = t.closest?.<HTMLElement>(".btn");
        document.querySelectorAll<HTMLElement>(".btn.mag").forEach((n) => { if (n !== mag) { n.classList.remove("mag"); n.style.removeProperty("--mx"); n.style.removeProperty("--my"); } });
        if (mag) {
          const b = mag.getBoundingClientRect();
          mag.classList.add("mag");
          mag.style.setProperty("--mx", `${(x - (b.left + b.width / 2)) * 0.18}px`);
          mag.style.setProperty("--my", `${(y - (b.top + b.height / 2)) * 0.28}px`);
        }
      };
      const loop = () => { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`; rr = requestAnimationFrame(loop); };
      loop(); window.addEventListener("pointermove", move, { passive: true });
      cleanFine = () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(rr); };
    }
    return () => { window.removeEventListener("scroll", prog); window.removeEventListener("resize", prog); document.removeEventListener("pointerdown", down); cancelAnimationFrame(raf); io.disconnect(); lit.disconnect(); cleanFine(); };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] mix-blend-difference"><div ref={bar} className="h-full origin-left scale-x-0 bg-white" /></div>
      <div ref={ring} aria-hidden className="cursor" style={{ opacity: 0 }} />
    </>
  );
}
