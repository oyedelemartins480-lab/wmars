import { Icon } from "./Icons";
import { ContactForm } from "./ContactForm";
import { Snap } from "./Snap";
import { RoleCards } from "./RoleCards";
import { ShareButton } from "./ShareButton";
import { SITE, FOCUS, PROJECTS, ROADMAP, PRINCIPLES, UPDATES, COMMUNITY_HREF, COMMUNITY_URL, fg } from "@/lib/site";

export const tone = (c: string) => ({ "--c": c, "--fg": fg(c) }) as React.CSSProperties;
export const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function Beliefs() {
  return (
    <section id="about" className="section sec-sun">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <h2 className="h-xl">Africa is the future.</h2>
        <div className="space-y-6 lg:pt-3">
          <p className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] font-extrabold leading-[1.2]">No problem is too big to solve when people come together, cooperate and build together.</p>
          <p className="text-lg text-[var(--muted)]">The next generation of the world&apos;s problem solvers and innovators will come from here. Our job is to build the environment that grows them, and to build it with the people it&apos;s for.</p>
        </div>
      </div>
    </section>
  );
}

const SPAN: Record<string, string> = { fintech: "lg:col-span-4", agritech: "lg:col-span-2", preservation: "lg:col-span-2", gaming: "lg:col-span-2", socials: "lg:col-span-2", entertainment: "lg:col-span-3" };

export function Focus() {
  return (
    <section id="focus" className="section sec-light">
      <div className="wrap">
        <h2 className="h-lg max-w-3xl">Where we build.</h2>
        <p className="lede mt-4">Six areas where Africa&apos;s everyday problems are big, and the solutions are still waiting to be built.</p>
        <div className="mt-10 lg:mt-12">
          <Snap variant="dots" label="Focus areas" labels={[...FOCUS.map((f) => f.name), "Something else"]} colors={[...FOCUS.map((f) => f.color), "#0A0A0A"]}
            controlsClass="mb-3 lg:hidden"
            scrollerClass="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
            {FOCUS.map((f) => (
              <article key={f.slug} className={`tile flex w-[84%] shrink-0 snap-center flex-col p-6 sm:w-[56%] sm:p-7 lg:w-auto lg:shrink ${SPAN[f.slug]}`} style={tone(f.color)}>
                <span className="bubble"><Icon name={f.slug} size={26} /></span>
                <h3 className="font-display mt-6 text-2xl font-black sm:text-3xl">{f.name}</h3>
                <p className="sub mt-2 max-w-md flex-1">{f.line}</p>
                {(f.projects.length > 0 || f.note) && (
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {f.projects.map((s) => { const p = PROJECTS.find((x) => x.slug === s)!; return <a key={s} href={`/projects/${s}`} className="chip" style={tone(f.color)}>{p.name}</a>; })}
                    {f.note && <a href={f.note.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">{f.note.label}</a>}
                  </div>
                )}
              </article>
            ))}
            <a href="/#contact" className="flex w-[84%] shrink-0 snap-center flex-col justify-between rounded-[20px] border-2 border-dashed border-[var(--color-ink)] p-6 sm:w-[56%] sm:p-7 lg:col-span-3 lg:w-auto lg:shrink">
              <span className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[var(--color-ink)] text-white"><Icon name="more" size={26} /></span>
              <div className="mt-6"><h3 className="font-display text-2xl font-black sm:text-3xl">Something else?</h3>
                <p className="mt-2 text-[var(--muted)]">If a problem keeps costing people time or money, we want to hear it. Tell us and we&apos;ll look at building it.</p></div>
            </a>
          </Snap>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section sec-dark">
      <div className="wrap">
        <h2 className="h-lg">What we&apos;ve built so far.</h2>
        <p className="lede mt-4">Each one started with a real pain point. Open any of them, or read the story behind it.</p>
        <div className="mt-10">
          {PROJECTS.map((p) => (
            <a key={p.slug} href={`/projects/${p.slug}`} className="row md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] md:items-center" style={tone(p.color)}>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-3xl font-black sm:text-4xl">{p.name}</h3>
                <span className="rounded-full px-3 py-0.5 text-xs font-extrabold" style={{ background: p.color, color: fg(p.color) }}>{p.status}</span>
              </div>
              <p className="text-[var(--muted)]">{p.summary}</p>
              <span className="go mt-2 md:mt-0" aria-hidden><Icon name="arrow" size={22} /></span>
              <span className="sr-only">Read the story of {p.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Roadmap() {
  return (
    <section id="roadmap" className="section sec-soft">
      <div className="wrap">
        <h2 className="h-lg max-w-2xl">Where we&apos;re going.</h2>
        <p className="lede mt-4">Our mission is to industrialize Africa. Here is how the next two years build toward it.</p>
        <div className="relative mt-10 md:mt-12">
          <div aria-hidden className="absolute left-0 right-0 top-[1.15rem] hidden h-[3px] bg-[var(--color-ink)] md:block" />
          <Snap as="ol" variant="tabs" label="Roadmap" labels={ROADMAP.map((r) => r.when)} colors={ROADMAP.map((r) => r.color)}
            controlsClass="mb-4 md:hidden"
            scrollerClass="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
            {ROADMAP.map((r) => (
              <li key={r.when} className="relative w-[88%] shrink-0 snap-center md:w-auto md:shrink md:pt-14">
                <span aria-hidden className="absolute left-0 top-0 hidden h-10 w-10 rounded-full border-[3px] border-[var(--color-ink)] md:block" style={{ background: r.color }} />
                <div className="tile h-full p-6" style={tone(r.color)}>
                  <p className="font-display text-4xl font-black">{r.when}</p>
                  <h3 className="font-display mt-2 text-xl font-extrabold leading-tight">{r.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {r.points.map((p) => <li key={p} className="flex gap-3"><Icon name="check" size={20} /><span>{p}</span></li>)}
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
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} className="rounded-[20px] border-2 border-[var(--color-ink)] p-6">
              <span className="font-display grid h-12 w-12 place-items-center rounded-full text-2xl font-black" style={{ background: p.color, color: fg(p.color) }}>{i + 1}</span>
              <h3 className="font-display mt-4 text-xl font-extrabold leading-tight">{p.t}</h3>
              <p className="mt-2 text-[var(--muted)]">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Community() {
  const ext = COMMUNITY_URL ? { target: "_blank", rel: "noopener" } : {};
  return (
    <section id="community" className="section scroll-mt-16 sec-green">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <h2 className="h-xl">Tell us what hurts. Try what we build.</h2>
          <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">
            Our community group is open to everyone: students, farmers, traders, gamers, engineers. It&apos;s free, and every voice counts.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <a href={COMMUNITY_HREF} {...ext} className="btn btn-primary max-sm:w-full">{COMMUNITY_URL ? "Join the group" : "Get the group link"}</a>
            {!COMMUNITY_URL && <p className="text-sm text-[var(--muted)]">The group opens soon. Leave your email and we&apos;ll send you the link first.</p>}
            <ShareButton className="btn btn-ghost max-sm:w-full" />
          </div>
        </div>
        <RoleCards />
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
