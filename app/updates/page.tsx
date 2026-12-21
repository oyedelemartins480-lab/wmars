import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { fmtDate } from "@/components/Sections";
import { UPDATES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Updates | wmars",
  description: "News from wmars: what we ship, what we learn and what we get wrong, as we build in the open.",
  alternates: { canonical: "/updates" },
};

export default function Updates() {
  return (
    <Shell>
      <section className="section sec-light pt-32 sm:pt-40">
        <div className="wrap max-w-4xl">
          <h1 className="h-xl">Updates.</h1>
          <p className="lede mt-5">What we ship, what we learn and what we get wrong, as it happens.</p>
          {UPDATES.length === 0 ? (
            <p className="mt-12 rounded-[20px] border-2 border-dashed border-[var(--color-ink)] p-8 text-[var(--muted)]">Nothing here yet. Our first update is on the way.</p>
          ) : (
            <ol className="mt-12 space-y-4">
              {UPDATES.map((u) => (
                <li key={u.title}>
                  <article className="rounded-[20px] border-2 border-[var(--color-ink)] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-[var(--muted)]">
                      <time dateTime={u.date}>{fmtDate(u.date)}</time>
                      <span className="rounded-full bg-[var(--color-sun)] px-3 py-0.5 text-[var(--color-ink)]">{u.tag}</span>
                    </div>
                    <h2 className="font-display mt-3 text-2xl font-black sm:text-3xl">{u.title}</h2>
                    <p className="mt-3 text-[var(--muted)]">{u.body}</p>
                  </article>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </Shell>
  );
}
