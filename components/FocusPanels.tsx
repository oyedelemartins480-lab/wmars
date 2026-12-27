"use client";
import { useState } from "react";
import { FOCUS, PROJECTS } from "@/lib/site";
import type { PhotoKey } from "@/lib/photos";
import { Icon } from "./Icons";
import { Photo } from "./Photo";
import { Snap } from "./Snap";

const PIC: Record<string, { k: PhotoKey; pos?: string }> = {
  fintech: { k: "trader", pos: "var(--fin) 50%" }, agritech: { k: "farmer", pos: "42% 40%" }, preservation: { k: "produce", pos: "45% 60%" },
  gaming: { k: "gaming", pos: "82% 40%" }, socials: { k: "together", pos: "50% 45%" }, entertainment: { k: "band", pos: "70% 45%" },
};

/** Phones: big photo cards to swipe. Desktop: a row of photo doors that open on hover, focus or click. */
export function FocusPanels() {
  const [on, setOn] = useState(0);
  return (
    <Snap variant="dots" label="Focus areas" labels={[...FOCUS.map((f) => f.name), "Something else"]} colors={[]} controlsClass="mt-4 lg:hidden" controlsAfter
      scrollerClass="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:mx-0 lg:h-[34rem] lg:gap-2 lg:overflow-visible lg:px-0">
      {FOCUS.map((f, i) => (
        <article key={f.slug} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} className={`door ${on === i ? "open" : ""}`}>
          <Photo k={PIC[f.slug].k} pos={PIC[f.slug].pos} sizes="(min-width: 1024px) 40rem, 84vw" />
          <button type="button" className="door-tab" aria-expanded={on === i} onClick={() => setOn(i)}><Icon name={f.slug} size={22} /><span>{f.name}</span></button>
          <div className="door-body">
            <span className="flex items-center gap-3"><Icon name={f.slug} size={26} /><h3 className="font-display text-[1.7rem] font-black leading-none">{f.name}</h3></span>
            <p className="mt-3 text-white/80">{f.line}</p>
            {(f.projects.length > 0 || f.note) && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {f.projects.map((s) => <a key={s} href={`/projects/${s}`} className="chip">{PROJECTS.find((x) => x.slug === s)!.name}</a>)}
                {f.note && <a href={f.note.href} target="_blank" rel="noopener" className="chip">{f.note.label}</a>}
              </div>
            )}
          </div>
        </article>
      ))}
      <a href="/#contact" className="door-more"><Icon name="more" size={30} /><span className="lg:sr-only"><strong className="font-display block text-[1.7rem] font-black leading-tight">Something else?</strong><span className="mt-2 block text-[var(--muted)]">If a problem keeps costing people time or money, tell us and we&apos;ll look at building it.</span></span></a>
    </Snap>
  );
}
