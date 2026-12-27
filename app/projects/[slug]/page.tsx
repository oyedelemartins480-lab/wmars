import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Icon } from "@/components/Icons";
import { tone, Devices } from "@/components/Sections";
import { SITE, PROJECTS, fg } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return PROJECTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name}: ${p.tagline} | wmars`;
  return {
    title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "article", url: `${SITE.url}/projects/${p.slug}`, title, description: p.summary, siteName: "wmars", images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg" }] },
    twitter: { card: "summary_large_image", title, description: p.summary, images: ["/og.jpg"] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = PROJECTS.filter((x) => x.slug !== p.slug);
  const jsonLd = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: p.name, description: p.summary, applicationCategory: "WebApplication", url: p.href, creator: { "@id": `${SITE.url}/#org` } };
  const blocks: [string, string][] = [["The problem", p.problem], ["Who it's for", p.who], ["The approach", p.approach]];
  const c = { "--c": p.color, "--fg": fg(p.color) } as React.CSSProperties;
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-28 sm:pt-36" style={{ background: p.color, color: fg(p.color), ...c }}>
        <div className="wrap max-w-4xl pb-16">
          <a href="/#projects" className="inline-flex min-h-12 items-center gap-2 text-sm font-extrabold underline underline-offset-4">All projects</a>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-extrabold">
            <span className="rounded-full bg-[var(--fg)] px-3 py-1 text-[var(--c)]">{p.sector}</span>
            <span className="rounded-full border-2 border-current px-3 py-1">{p.status}</span>
          </div>
          <h1 className="mt-5 text-[clamp(3rem,10vw,6.5rem)] font-black leading-[0.98]">{p.name}</h1>
          <p className="font-display mt-4 text-[clamp(1.4rem,3.2vw,2.2rem)] font-extrabold leading-tight">{p.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg opacity-90">{p.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={p.href} target="_blank" rel="noopener" className="btn" style={{ background: fg(p.color), color: p.color }}>Open {p.name}</a>
            <a href={`${SITE.github}/${p.repo}`} target="_blank" rel="noopener" className="btn btn-ghost">See the code</a>
          </div>
        </div>
      </section>

      <section aria-label={`${p.name} screens`} className="overflow-hidden" style={{ background: p.color }}>
        <div className="wrap relative h-[25rem] max-w-5xl md:h-[34rem]"><Devices slug={p.slug} name={p.name} /></div>
      </section>

      <section className="sec-light pb-16 pt-14 sm:pb-24">
        <div className="wrap max-w-4xl">
          <div className="grid gap-3">
            {blocks.map(([t, d]) => (
              <div key={t} className="grid gap-2 rounded-[20px] border-2 border-[var(--color-ink)] p-6 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:p-8">
                <h2 className="font-display text-xl font-black">{t}</h2>
                <p className="text-lg text-[var(--muted)]">{d}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display mt-16 text-2xl font-black">More from wmars</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/projects/${o.slug}`} className="tile flex min-h-32 flex-col justify-between p-5" style={tone(o.color)}>
                  <span className="font-display text-xl font-black">{o.name}</span>
                  <span className="sub text-sm">{o.tagline}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="sec-sun mt-14 flex flex-col items-start justify-between gap-5 rounded-[20px] p-7 sm:flex-row sm:items-center sm:p-9">
            <div><p className="font-display text-2xl font-black">Try it and tell us what you think.</p><p className="mt-1 text-[var(--muted)]">Early users shape what we fix next.</p></div>
            <a href="/#community" className="btn btn-ink shrink-0">Join the community <Icon name="arrow" size={20} /></a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
