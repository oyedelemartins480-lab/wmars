import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { tone } from "@/components/Sections";
import { TEAM, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Meet the team | wmars",
  description: "The people building wmars, an early-stage company in Lagos working to industrialize Africa.",
  alternates: { canonical: "/team" },
};

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function Team() {
  return (
    <Shell>
      <section className="section sec-light pt-32 sm:pt-40">
        <div className="wrap">
          <h1 className="h-xl max-w-3xl">Meet the team.</h1>
          <p className="lede mt-5">A small team with a big mission, building in the open from Lagos.</p>
          <ul className="mt-12 grid gap-5 lg:grid-cols-2">
            {TEAM.map((m) => (
              <li key={m.slug} className="tile overflow-hidden" style={tone(m.color)}>
                {/* Photo area: set `photo` in lib/site.ts (file in /public/team/) to replace the initials. */}
                <div className="relative grid aspect-[5/4] place-items-center overflow-hidden" style={{ background: m.photo ? "#D4D4D4" : "rgba(0,0,0,.18)" }}>
                  {m.photo
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={m.photo} alt={m.name} className={`keep absolute bottom-0 h-[96%] w-auto max-w-none object-contain grayscale transition-[filter] duration-700 hover:grayscale-0 ${m.slug === "martins" ? "right-0" : "left-1/2 -translate-x-1/2"}`} />
                    : <span aria-hidden className="font-display text-[clamp(5rem,16vw,9rem)] font-black leading-none">{initials(m.name)}</span>}
                </div>
                <div className="p-6 sm:p-8">
                  <h2 className="font-display text-3xl font-black">{m.name}</h2>
                  <p className="mt-1 font-extrabold">{m.role}</p>
                  <p className="sub mt-4">{m.bio}</p>
                  {m.links
                    ? <div className="mt-6 flex flex-wrap gap-2">{m.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener" className="chip" style={tone(m.color)}>{l.label}</a>)}</div>
                    : <div className="mt-6 flex flex-wrap gap-2">{["Portfolio", "Links"].map((n) => <span key={n} className="inline-flex min-h-10 items-center rounded-full border-2 border-dashed border-current px-4 text-sm font-extrabold opacity-80">{n}: coming soon</span>)}</div>}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-[20px] border-2 border-dashed border-[var(--color-ink)] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-display text-2xl font-black sm:text-3xl">Want to build with us?</h2>
              <p className="mt-2 max-w-xl text-[var(--muted)]">We&apos;re early and growing. If you can build, design, research or open doors, say hello.</p>
            </div>
            <a href={`${SITE.url}/#contact`} className="btn btn-green shrink-0">Get in touch</a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
