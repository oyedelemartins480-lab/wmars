import { Icon } from "./Icons";
import { FOCUS, COMMUNITY_HREF, COMMUNITY_URL, fg } from "@/lib/site";

const BELT = [...FOCUS.map((f) => ({ n: f.name, c: f.color, i: f.slug })), { n: "Your idea next", c: "#FFFFFF", i: "more" }];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const ext = COMMUNITY_URL ? { target: "_blank", rel: "noopener" } : {};
  return (
    <section id="top" className="sec-dark relative overflow-hidden pt-16">
      <div className="wrap flex min-h-[calc(100svh-13rem)] flex-col justify-end pb-8 pt-14 sm:justify-center sm:pb-12">
        <p style={d(0)} className="rise mb-5 font-extrabold text-[var(--color-sun)]">Early stage, building in the open</p>
        <h1 style={d(90)} className="rise max-w-[16ch] text-[clamp(3rem,13vw,4.6rem)] font-black leading-[0.98] sm:max-w-none sm:text-[clamp(3.4rem,8vw,6.9rem)]">Let&apos;s industrialize Africa, together.</h1>
        <p style={d(180)} className="rise lede mt-6 sm:mt-8 !text-white/85">
          wmars is a company in Lagos building fintech, agritech, food preservation, gaming and more. Everyone is welcome to test what we make and tell us what to fix next.
        </p>
        <div style={d(270)} className="rise mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={COMMUNITY_HREF} {...ext} className="btn btn-primary">Join the community</a>
          <a href="/#contact" className="btn btn-ghost">Drop a problem</a>
        </div>
      </div>
      <div className="pb-10 sm:pb-14" aria-label="Our focus areas">
        <div className="belt">
          <div className="belt-track" aria-hidden>
            {[0, 1].map((k) => BELT.map((b) => (
              <span key={`${k}-${b.n}`} className="pill" style={{ "--c": b.c, "--fg": b.c === "#FFFFFF" ? "#0E1B14" : fg(b.c) } as React.CSSProperties}><Icon name={b.i} size={22} />{b.n}</span>
            )))}
          </div>
        </div>
        <div aria-hidden className="mt-2 border-t-[3px] border-dashed border-white/30" />
        <p className="sr-only">Focus areas: {FOCUS.map((f) => f.name).join(", ")}.</p>
      </div>
    </section>
  );
}
