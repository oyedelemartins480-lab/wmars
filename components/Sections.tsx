import { Icon } from "./Icons";
import { ContactForm } from "./ContactForm";
import { Snap } from "./Snap";
import { RoleCards } from "./RoleCards";
import { FocusPanels } from "./FocusPanels";
import { Photo } from "./Photo";
import { Drawing } from "./Drawing";
import type { PhotoKey } from "@/lib/photos";
import { ShareButton } from "./ShareButton";
import { SITE, PROJECTS, ROADMAP, PRINCIPLES, UPDATES, COMMUNITY_HREF, COMMUNITY_URL, fg } from "@/lib/site";

export const tone = (c: string) => ({ "--c": c, "--fg": fg(c) }) as React.CSSProperties;
export const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function Beliefs() {
  return (
    <section id="about" className="section sec-sun">
      <div className="wrap">
        <h2 className="text-[clamp(3rem,11.5vw,9.5rem)] font-black leading-[0.92] tracking-[-0.04em]">
          Africa is <Photo k="skyline" className="inpic" pos="50% 62%" sizes="300px" decorative /> the future.
        </h2>
        <div className="mt-8 grid gap-6 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <p className="font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-extrabold leading-[1.18]">No problem is too big to solve when people come together, cooperate and build together.</p>
          <p className="text-lg text-[var(--muted)]">The next generation of the world&apos;s problem solvers and innovators will come from here. Our job is to build the environment that grows them, and to build it with the people it&apos;s for.</p>
        </div>
      </div>
    </section>
  );
}

export function Focus() {
  return (
    <section id="focus" className="section sec-light">
      <div className="wrap">
        <h2 className="h-lg max-w-3xl">Where we build.</h2>
        <p className="lede mt-4">Six areas where Africa&apos;s everyday problems are big, and the solutions are still waiting to be built.</p>
        <div className="mt-8 lg:mt-12"><FocusPanels /></div>
      </div>
    </section>
  );
}

const CARD = ["#FFFFFF", "#D4D4D4", "#A8A8A8", "#EDEDED"];
export function Projects() {
  return (
    <section id="projects" className="section sec-dark">
      <div className="wrap">
        <h2 className="h-lg">What we&apos;ve built so far.</h2>
        <p className="lede mt-4">Each one started with a real pain point. Open any of them, or read the story behind it.</p>
        <div className="mt-10">
          {PROJECTS.map((p, k) => (
            <article key={p.slug} className="stack-card" style={{ ...tone(CARD[k]), "--k": k } as React.CSSProperties}>
              <div className="flex flex-col p-6 pb-5 md:p-10">
                <span className="self-start rounded-full bg-[var(--fg)] px-3 py-1 text-xs font-extrabold text-[var(--c)]">{p.status}</span>
                <h3 className="font-display mt-4 text-[clamp(2.4rem,4.2vw,3.5rem)] font-black leading-none">{p.name}</h3>
                <p className="font-display mt-3 text-xl font-extrabold leading-tight md:mt-5 md:text-2xl">{p.tagline}</p>
                <p className="mt-3 hidden opacity-80 md:block">{p.summary}</p>
                <div className="mt-5 flex gap-2 md:mt-auto">
                  <a href={p.href} target="_blank" rel="noopener" className="btn btn-ink !px-5 max-md:flex-1">Open it</a>
                  <a href={`/projects/${p.slug}`} className="btn btn-ghost !px-5 max-md:flex-1">The story<span className="sr-only"> of {p.name}</span></a>
                </div>
              </div>
              <Devices slug={p.slug} name={p.name} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Devices({ slug, name }: { slug: string; name: string }) {
  return (
    <div className="stage keep">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="browser"><img src={`/shots/${slug}.webp`} width={1280} height={800} alt={`${name} on a computer`} loading="lazy" /></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="phone"><img src={`/shots/${slug}-phone.webp`} width={640} height={1385} alt={`${name} on a phone`} loading="lazy" /></div>
    </div>
  );
}

const ROAD_PIC: { k: PhotoKey; pos?: string }[] = [{ k: "code" }, { k: "sewing", pos: "60% 50%" }, { k: "welder", pos: "35% 40%" }];
export function Roadmap() {
  return (
    <section id="roadmap" className="section sec-soft">
      <div className="wrap">
        <h2 className="h-lg max-w-2xl">Where we&apos;re going.</h2>
        <p className="lede mt-4">Our mission is to industrialize Africa. Here is how the next two years build toward it.</p>
        <div className="mt-8 md:mt-12">
          <Snap as="ol" variant="tabs" label="Roadmap" labels={ROADMAP.map((r) => r.when)} colors={ROADMAP.map(() => "#0A0A0A")}
            controlsClass="mb-4 md:hidden"
            scrollerClass="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
            {ROADMAP.map((r, k) => (
              <li key={r.when} className="card-photo flex w-[88%] shrink-0 snap-center flex-col overflow-hidden rounded-[20px] bg-white md:w-auto md:shrink">
                <div className="relative">
                  <Photo k={ROAD_PIC[k].k} pos={ROAD_PIC[k].pos} sizes="(min-width: 768px) 24rem, 88vw" className="aspect-[4/3]" />
                  <p className="font-display absolute bottom-0 left-0 rounded-tr-[20px] bg-white pr-5 pl-6 pt-3 text-5xl font-black leading-none">{r.when}</p>
                </div>
                <div className="flex-1 p-6 pt-4">
                  <h3 className="font-display text-xl font-extrabold leading-tight">{r.title}</h3>
                  <ul className="mt-4 space-y-3 text-[var(--muted)]">
                    {r.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-1 shrink-0 text-[#0A0A0A]"><Icon name="check" size={18} /></span><span>{p}</span></li>)}
                  </ul>
                </div>
              </li>
            ))}
          </Snap>
        </div>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section id="how" className="section sec-light">
      <div className="wrap">
        <h2 className="h-lg max-w-3xl">How we work.</h2>
        <div className="mt-8 grid gap-x-10 border-t-2 border-[var(--color-ink)] sm:grid-cols-2 lg:mt-12">
          {PRINCIPLES.map((p, i) => (
            <article key={p.t} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 border-b-2 border-[var(--color-ink)] py-7 lg:grid-cols-[13rem_1fr] lg:gap-8 lg:py-10">
              <Drawing n={i} />
              <div><h3 className="font-display text-xl font-black leading-tight lg:text-2xl">{p.t}</h3><p className="mt-2 text-[var(--muted)]">{p.d}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Community() {
  const ext = COMMUNITY_URL ? { target: "_blank", rel: "noopener" } : {};
  return (
    <section id="community" className="section scroll-mt-16 sec-green">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <Photo k="smile" pos="50% 42%" sizes="(min-width: 1024px) 34rem, 100vw" className="aspect-[4/3.6] rounded-[24px] lg:aspect-auto lg:h-full" />
        <div className="lg:py-4">
          <h2 className="h-lg">Tell us what hurts. Try what we build.</h2>
          <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">
            Our community group is open to everyone: students, farmers, traders, gamers, engineers. It&apos;s free, and every voice counts.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <a href={COMMUNITY_HREF} {...ext} className="btn btn-primary max-sm:w-full">{COMMUNITY_URL ? "Join the WhatsApp group" : "Get the group link"}</a>
            {!COMMUNITY_URL && <p className="text-sm text-[var(--muted)]">The group opens soon. Leave your email and we&apos;ll send you the link first.</p>}
            <ShareButton className="btn btn-ghost max-sm:w-full" />
          </div>
          <div className="mt-10"><RoleCards /></div>
        </div>
      </div>
    </section>
  );
}

export function UpdatesPreview() {
  return (
    <section id="updates" className="section sec-light">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h-lg">Latest updates.</h2>
          <a href="/updates" className="btn btn-ghost !min-h-11">All updates</a>
        </div>
        <ul className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {UPDATES.slice(0, 3).map((u) => (
            <li key={u.title} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
              <p className="text-sm font-bold text-[var(--muted)]"><time dateTime={u.date}>{fmtDate(u.date)}</time></p>
              <div><h3 className="font-display text-xl font-extrabold sm:text-2xl">{u.title}</h3><p className="mt-2 max-w-2xl text-[var(--muted)]">{u.body}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section scroll-mt-16 sec-dark">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="h-lg">Talk to us.</h2>
          <p className="lede mt-4">Got a problem to solve, a product to test, or a way to help? Send it. We read everything.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost">Message on WhatsApp</a>
            <a href={`mailto:${SITE.email}`} className="btn btn-ghost">Email us</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
