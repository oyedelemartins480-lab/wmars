import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map<string, number[]>(); // best-effort per-instance rate limit
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages from this connection. Please try again in a few minutes." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clip(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const m = {
    role: `corp · ${clip(body.role, 30) || "Something else"}`, // tags messages from corp.wmars.live
    name: clip(body.name, 200),
    email: clip(body.email, 200),
    building: clip(body.building, 4000),
    link: clip(body.link, 500) || null,
    how: clip(body.how, 2000) || null,
  };
  if (m.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email) || m.building.length < 10)
    return NextResponse.json({ error: "Please check your name, email and message." }, { status: 400 });
  if (m.link && !/^https?:\/\//i.test(m.link)) return NextResponse.json({ error: "The link should start with http:// or https://." }, { status: 400 });

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, NOTIFY_TO, NOTIFY_FROM } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    // No keys on this project: hand the message to the martins site, which already owns the
    // Supabase table and the email alert. One shared inbox, nothing secret copied.
    const relay = await fetch(process.env.PARTNER_RELAY_URL || "https://martins.wmars.live/api/partner", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify({ ...m, link: m.link ?? "", how: m.how ?? "" }),
      signal: AbortSignal.timeout(15_000),
    }).catch((e) => { console.error("relay network error:", e instanceof Error ? e.message : e); return null; });
    if (!relay) return NextResponse.json({ error: "Couldn't reach the server (code relay). Please try again." }, { status: 502 });
    if (!relay.ok) {
      const j = (await relay.json().catch(() => null)) as { error?: string } | null;
      console.error("relay failed:", relay.status);
      return NextResponse.json({ error: j?.error ?? `Couldn't send your message (code ${relay.status}).` }, { status: relay.status === 429 ? 429 : 502 });
    }
    return NextResponse.json({ ok: true });
  }

  const base = SUPABASE_URL.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const key = SUPABASE_SERVICE_ROLE_KEY.trim();
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" };
  // Legacy service_role keys are JWTs and go in Authorization too. New sb_secret_ keys are not JWTs and must only go in apikey.
  if (!key.startsWith("sb_")) headers.Authorization = `Bearer ${key}`;

  const db = await fetch(`${base}/rest/v1/partner_messages`, { method: "POST", headers, body: JSON.stringify(m) }).catch((e) => {
    console.error("supabase insert network error:", e instanceof Error ? e.message : e);
    return null;
  });
  if (!db) return NextResponse.json({ error: "Couldn't reach the database (code net)." }, { status: 502 });
  if (!db.ok) {
    console.error("supabase insert failed:", db.status, (await db.text()).slice(0, 300)); // never logs the key
    return NextResponse.json({ error: `Couldn't save your message (code ${db.status}).` }, { status: 502 });
  }

  // Email alert is best-effort: the message is already saved.
  if (RESEND_API_KEY && NOTIFY_TO && NOTIFY_FROM) {
    const mail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: NOTIFY_FROM, to: NOTIFY_TO, reply_to: m.email,
        subject: `New message from ${m.name} (${m.role})`,
        html: `<p><b>${esc(m.name)}</b> (${esc(m.role)}) · ${esc(m.email)}</p><p>${esc(m.building).replace(/\n/g, "<br>")}</p>${m.link ? `<p>Link: ${esc(m.link)}</p>` : ""}${m.how ? `<p>How: ${esc(m.how).replace(/\n/g, "<br>")}</p>` : ""}`,
      }),
    }).catch((e) => { console.error("resend network error:", e instanceof Error ? e.message : e); return null; });
    if (mail && !mail.ok) console.error("resend failed:", mail.status, (await mail.text()).slice(0, 300)); // never logs the key
  }
  return NextResponse.json({ ok: true });
}
