"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./Icons";
import { COMMUNITY_HREF, COMMUNITY_URL } from "@/lib/site";

const ITEMS = [
  { k: "home", n: "Home", h: "/", i: "home" },
  { k: "build", n: "Build", h: "/#focus", i: "build" },
  { k: "join", n: "Join", h: "", i: "" },
  { k: "road", n: "Roadmap", h: "/#roadmap", i: "road" },
  { k: "team", n: "Team", h: "/team", i: "users" },
] as const;
const SPY: [string, string][] = [["top", "home"], ["about", "home"], ["focus", "build"], ["projects", "build"], ["roadmap", "road"], ["how", "road"]];

/** App-style bottom dock on phones: scroll-spy, sliding highlight, centre Join action. */
export function Dock() {
  const path = usePathname();
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    if (path !== "/") { setActive(path.startsWith("/team") ? "team" : ""); return; }
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      let cur = "home"; const line = window.innerHeight * 0.4;
      for (const [id, k] of SPY) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) cur = k; }
      const c = document.getElementById("community"), t = document.getElementById("contact"), u = document.getElementById("updates");
      if ((c && c.getBoundingClientRect().top <= line) || (u && u.getBoundingClientRect().top <= line) || (t && t.getBoundingClientRect().top <= line)) cur = "join";
      setActive(cur);
    }); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [path]);

  useEffect(() => {
    const typing = (e: Event) => { const t = e.target as HTMLElement; return t?.matches?.("input,textarea,select"); };
    const fin = (e: FocusEvent) => typing(e) && setHidden(true);
    const fout = (e: FocusEvent) => typing(e) && setHidden(false);
    document.addEventListener("focusin", fin); document.addEventListener("focusout", fout);
    return () => { document.removeEventListener("focusin", fin); document.removeEventListener("focusout", fout); };
  }, []);

  const idx = ITEMS.findIndex((x) => x.k === active);
  const ext = COMMUNITY_URL ? { target: "_blank", rel: "noopener" } : {};
  const onHome = (e: React.MouseEvent) => { if (path === "/" && window.scrollY > 40) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } };
  void lastY;
  return (
    <nav aria-label="Quick navigation" className={`fixed inset-x-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-40 md:hidden transition-[transform,opacity] duration-300 ${hidden ? "translate-y-[140%] opacity-0" : "translate-y-0 opacity-100"}`} style={{ transitionTimingFunction: "cubic-bezier(0.2,0,0,1)" }}>
      <div className="relative grid grid-cols-5 items-center rounded-[20px] bg-black p-1.5 border border-white/20">
        {idx >= 0 && ITEMS[idx].k !== "join" && (
          <span aria-hidden className="absolute bottom-1.5 left-1.5 top-1.5 rounded-[14px] bg-white/20 transition-transform duration-300"
            style={{ width: "calc((100% - 0.75rem) / 5)", transform: `translateX(${idx * 100}%)`, transitionTimingFunction: "cubic-bezier(0.2,0,0,1)" }} />
        )}
        {ITEMS.map((it) => it.k === "join" ? (
          <a key={it.k} href={COMMUNITY_HREF} {...ext} aria-label="Join the community" className="btn btn-primary relative mx-1 !min-h-14 !rounded-[14px] !px-0 flex-col !gap-0.5 !text-[0.78rem]">
            <Icon name="users" size={22} />Join
          </a>
        ) : (
          <a key={it.k} href={it.h} onClick={it.k === "home" ? onHome : undefined} aria-current={active === it.k ? "page" : undefined}
            className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-[14px] text-[0.72rem] font-extrabold transition-colors duration-200 active:scale-95 ${active === it.k ? "text-white" : "text-white/60"}`}>
            <Icon name={it.i} size={22} />{it.n}
          </a>
        ))}
      </div>
    </nav>
  );
}
