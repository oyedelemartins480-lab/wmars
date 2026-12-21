"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";
import { ShareButton } from "./ShareButton";
import { ThemeToggle } from "./ThemeToggle";
import { COMMUNITY_HREF, COMMUNITY_URL } from "@/lib/site";

const DOTS = ["#FFFFFF", "#D4D4D4", "#A8A8A8", "#737373", "#3D3D3D"];

const LINKS: [string, string][] = [["Focus", "/#focus"], ["Projects", "/#projects"], ["Roadmap", "/#roadmap"], ["Team", "/team"], ["Updates", "/updates"]];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  useEffect(() => {
    let y = window.scrollY;
    const on = () => { const n = window.scrollY; if (Math.abs(n - y) > 8) { setAway(n > y && n > 160); y = n; } };
    window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  const ext = COMMUNITY_URL ? { target: "_blank", rel: "noopener" } : {};
  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 bg-[#0A0A0A] text-white border-b border-white/15 transition-transform duration-300 ${away && !open ? "max-md:-translate-y-full" : ""}`}>
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="/" className="flex min-h-12 items-center gap-3" aria-label="wmars home" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wmars-logo.svg" alt="" width={36} height={30} className="h-6 w-auto" />
          <span className="font-display text-lg font-black tracking-[0.12em]">WMARS</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(([n, h]) => <a key={n} href={h} className="inline-flex min-h-12 items-center rounded-lg px-3 text-[0.95rem] font-bold text-white/75 underline decoration-transparent decoration-2 underline-offset-8 transition-[color,text-decoration-color] hover:text-white hover:decoration-white">{n}</a>)}
          <ThemeToggle className="grid h-11 w-11 place-items-center rounded-xl text-white/80 transition-colors hover:bg-white/15 hover:text-white" />
          <a href={COMMUNITY_HREF} {...ext} className="btn btn-primary ml-1 !min-h-11 !px-5 !text-[0.95rem]">Join the community</a>
        </div>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-12 w-12 place-items-center rounded-xl border-2 border-white/30 md:hidden">
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>
    </header>
      <div id="menu" aria-hidden={!open} className={`sheet fixed inset-x-0 bottom-0 top-16 z-[49] overflow-y-auto bg-[#0A0A0A] text-white px-5 pb-10 pt-6 md:hidden ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
        <ul className="divide-y divide-white/20">
          {LINKS.map(([n, h], k) => (
            <li key={n} className="transition-[opacity,transform] duration-300" style={{ transitionDelay: open ? `${60 + k * 45}ms` : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(14px)" }}>
              <a href={h} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="font-display flex min-h-16 items-center justify-between text-3xl font-black active:text-[#D4D4D4]">
                <span className="flex items-center gap-4"><span aria-hidden className="h-3 w-3 rounded-full" style={{ background: DOTS[k] }} />{n}</span><Icon name="arrow" size={22} />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <a href={COMMUNITY_HREF} {...ext} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn btn-primary">Join the community</a>
          <a href="/#contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn btn-ghost">Drop a problem</a>
          <ShareButton className="btn btn-ghost" />
          <ThemeToggle className="btn btn-ghost" label />
        </div>
      </div>
    </>
  );
}
