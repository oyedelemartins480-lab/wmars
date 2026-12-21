"use client";
import { Icon } from "./Icons";

const THINGS = [
  { i: "problem", c: "#D7263D", t: "Drop a problem", d: "Tell us what keeps costing you time or money. The best products start there.", role: "I have a problem" },
  { i: "test", c: "#1B9AD6", t: "Test early, review honestly", d: "Try our products before everyone else and tell us what works and what doesn't.", role: "Test your products" },
  { i: "idea", c: "#008751", t: "Suggest a solution", d: "Have an idea we should build? Pitch it to the group and shape what comes next.", role: "Share a solution" },
];

/** Tapping a card pre-selects that reason in the form below and scrolls to it. */
export function RoleCards() {
  return (
    <ul className="grid gap-3">
      {THINGS.map((t) => (
        <li key={t.t}>
          <a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent("wmars:role", { detail: t.role }))}
            className="group flex items-center gap-4 rounded-[20px] bg-white p-5 text-[var(--color-ink)] transition-transform duration-150 active:scale-[0.98] lg:hover:-translate-y-0.5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px]" style={{ background: t.c, color: t.c === "#1B9AD6" ? "#0E1B14" : "#fff" }}><Icon name={t.i} /></span>
            <span className="min-w-0 flex-1"><span className="font-display block text-xl font-black">{t.t}</span><span className="mt-1 block text-[#44574c]">{t.d}</span></span>
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-white transition-transform duration-150 group-hover:translate-x-0.5"><Icon name="arrow" size={20} /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
