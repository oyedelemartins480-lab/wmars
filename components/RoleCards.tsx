"use client";
import { Icon } from "./Icons";

const THINGS = [
  { i: "problem", t: "Drop a problem", d: "Tell us what keeps costing you time or money. The best products start there.", role: "I have a problem" },
  { i: "test", t: "Test early, review honestly", d: "Try our products before everyone else and tell us what works and what doesn't.", role: "Test your products" },
  { i: "idea", t: "Suggest a solution", d: "Have an idea we should build? Pitch it to the group and shape what comes next.", role: "Share a solution" },
];

/** Tapping a card pre-selects that reason in the form below and scrolls to it. */
export function RoleCards() {
  return (
    <ul className="divide-y divide-white/20 border-y border-white/20">
      {THINGS.map((t) => (
        <li key={t.t}>
          <a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent("wmars:role", { detail: t.role }))}
            className="group flex items-center gap-4 py-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px]" style={{ background: "#fff", color: "#0A0A0A" }}><Icon name={t.i} /></span>
            <span className="min-w-0 flex-1"><span className="font-display block text-xl font-black">{t.t}</span><span className="mt-1 block text-[var(--muted)]">{t.d}</span></span>
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-white/40 transition-[transform,background-color,color] duration-150 group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#0A0A0A]"><Icon name="arrow" size={20} /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
