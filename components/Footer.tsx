import { SITE, COMMUNITY_HREF } from "@/lib/site";

const COLS: { h: string; l: [string, string][] }[] = [
  { h: "Explore", l: [["Focus areas", "/#focus"], ["Projects", "/#projects"], ["Roadmap", "/#roadmap"]] },
  { h: "Company", l: [["Team", "/team"], ["Updates", "/updates"], ["Contact", "/#contact"]] },
  { h: "Join in", l: [["Community group", COMMUNITY_HREF], ["Drop a problem", "/#contact"], ["WhatsApp us", SITE.whatsapp]] },
];
export function Footer() {
  return (
    <footer className="overflow-hidden bg-black text-white max-md:pb-28">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[1.3fr_2fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wmars-logo.svg" alt="wmars" width={120} height={99} className="h-10 w-auto" />
          <p className="font-display mt-5 text-3xl font-black">Industrialize Africa.</p>
          <p className="mt-2 text-white/75">An early-stage company in Lagos, Nigeria.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="font-display text-lg font-black">{c.h}</p>
              <ul className="mt-2">{c.l.map(([n, h]) => <li key={n}><a href={h} {...(h.startsWith("https://") ? { target: "_blank", rel: "noopener" } : {})} className="inline-flex min-h-11 items-center text-white/75 hover:text-white">{n}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-white/65 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} wmars. Building for Africa. Photos from Unsplash.</p>
        <p>Founded by <a className="underline underline-offset-4 hover:text-white" href={SITE.founder.url}>{SITE.founder.name}</a></p>
      </div>
      <p aria-hidden className="mega font-display">WMARS</p>
    </footer>
  );
}
