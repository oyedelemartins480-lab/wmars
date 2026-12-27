"use client";
import { useEffect, useRef, useState } from "react";
import { fg } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  labels: string[];
  colors: string[];
  variant: "tabs" | "dots";
  scrollerClass: string;
  controlsClass: string;
  as?: "div" | "ol";
  controlsAfter?: boolean;
  label: string;
};

/** Swipeable snap scroller on phones with synced tabs or dots. Desktop layout comes from scrollerClass. */
export function Snap({ children, labels, colors, variant, scrollerClass, controlsClass, as = "div", label, controlsAfter }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const n = labels.length;
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0, d = Infinity;
        (Array.from(el.children) as HTMLElement[]).forEach((k, idx) => {
          const x = Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid);
          if (x < d) { d = x; best = idx; }
        });
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = n - 1;
        if (el.scrollLeft <= 4) best = 0;
        setI(best);
      });
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => { el.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [n]);

  const go = (idx: number) => {
    const el = ref.current; const k = el?.children[idx] as HTMLElement | undefined; if (!el || !k) return;
    el.scrollTo({ left: k.offsetLeft - (el.clientWidth - k.offsetWidth) / 2, behavior: "smooth" });
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(6);
  };
  const Tag = as as "div";
  return (
    <div className={controlsAfter ? "flex flex-col-reverse" : ""}>
      <div className={controlsClass}>
        {variant === "tabs" ? (
          <div role="tablist" aria-label={label} className="relative grid rounded-2xl border-2 border-[var(--color-ink)] bg-white p-1" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
            <span aria-hidden className="absolute bottom-1 left-1 top-1 rounded-xl transition-[transform,background-color] duration-300"
              style={{ width: `calc((100% - 0.5rem) / ${n})`, transform: `translateX(${i * 100}%)`, background: colors[i], transitionTimingFunction: "cubic-bezier(0.2,0,0,1)" }} />
            {labels.map((l, k) => (
              <button key={l} type="button" role="tab" aria-selected={i === k} onClick={() => go(k)}
                className={`relative min-h-12 rounded-xl font-display text-lg font-black transition-colors duration-200 ${i === k ? "" : "text-[var(--muted)]"}`} style={i === k ? { color: fg(colors[k]) } : undefined}>{l}</button>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-1" role="group" aria-label={label}>
            {labels.map((l, k) => (
              <button key={l} type="button" onClick={() => go(k)} aria-label={`Go to ${l}`} aria-current={i === k} className="grid h-10 min-w-7 place-items-center px-1">
                <span className="block h-2 rounded-full transition-all duration-300" style={{ width: i === k ? 28 : 8, background: i === k ? "#0A0A0A" : "#BDBDBD" }} />
              </button>
            ))}
          </div>
        )}
      </div>
      <Tag ref={ref as React.RefObject<HTMLDivElement>} className={`relative snap-x ${scrollerClass}`} tabIndex={0} aria-label={label}>{children}</Tag>
    </div>
  );
}
