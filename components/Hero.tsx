import { Icon } from "./Icons";
import { Belt } from "./Belt";
import { Lens } from "./Lens";
import { FOCUS, COMMUNITY_HREF, COMMUNITY_URL, fg } from "@/lib/site";

const TONES = ["#FFFFFF", "#D4D4D4", "#A8A8A8", "#EDEDED", "#737373", "#BFBFBF", "#FFFFFF"];
const BELT = [...FOCUS.map((f) => ({ n: f.name, i: f.slug })), { n: "Your idea next", i: "more" }].map((b, k) => ({ ...b, c: TONES[k % TONES.length] }));
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const HEAD = "Let's industrialize Africa, together.".split(" ");

export function Hero() {
  const ext = COMMUNITY_URL ? { target: "_blank", rel: "noopener" } : {};
  return (
    <section id="top" className="sec-dark relative overflow-hidden pt-16">
      <div className="hero-grid">
        <Lens />
        <div className="hero-copy">
          <h1 aria-label="Let's industrialize Africa, together." className="text-[clamp(2.9rem,13.4vw,4.4rem)] font-black leading-[0.95] tracking-[-0.035em] lg:text-[clamp(3.6rem,6.5vw,7rem)]">
            {HEAD.map((w, i) => <span key={i} aria-hidden className="w" style={{ "--i": i } as React.CSSProperties}>{w}&nbsp;</span>)}
          </h1>
          <p style={d(420)} className="rise mt-4 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/80 sm:text-xl lg:mt-8">
            Fintech, agritech, food and gaming, built from Lagos. Test what we make and tell us what to fix next.
          </p>
          <div style={d(520)} className="rise mt-5 flex gap-3 lg:mt-10">
            <a href={COMMUNITY_HREF} {...ext} className="btn btn-primary max-sm:flex-1 max-sm:!px-3">Join us</a>
            <a href="/#contact" className="btn btn-ghost max-sm:flex-1 max-sm:!px-3">Drop a problem</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 py-5 sm:py-6" aria-label="Our focus areas">
        <Belt>
          {[0, 1].map((k) => BELT.map((b) => (
            <span key={`${k}-${b.n}`} className="pill" style={{ "--c": b.c, "--fg": fg(b.c) } as React.CSSProperties}><Icon name={b.i} size={22} />{b.n}</span>
          )))}
        </Belt>
        <p className="sr-only">Focus areas: {FOCUS.map((f) => f.name).join(", ")}.</p>
      </div>
    </section>
  );
}
