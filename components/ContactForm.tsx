"use client";
import { useEffect, useRef, useState } from "react";
import { COMMUNITY_HREF, SITE } from "@/lib/site";

const ROLES = ["Join the community", "I have a problem", "Test your products", "Share a solution", "Build with you", "Invest or partner"] as const;
type Role = (typeof ROLES)[number];

export function ContactForm() {
  const [role, setRole] = useState<Role>("Join the community");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const joining = role === "Join the community";
  const chips = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = (e: Event) => { const r = (e as CustomEvent<string>).detail as Role; if ((ROLES as readonly string[]).includes(r)) setRole(r); };
    window.addEventListener("wmars:role", on); return () => window.removeEventListener("wmars:role", on);
  }, []);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const c = chips.current, el = c?.querySelector<HTMLElement>('[data-on="true"]');
    if (c && el) c.scrollTo({ left: el.offsetLeft - (c.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [role]);

  const validate = (name: string, value: string) => {
    let e = "";
    if (name === "name" && value.trim().length < 2) e = "Add your name so we know who to reply to.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) e = "Enter an email we can reply to, like name@example.com.";
    if (name === "building" && !joining && value.trim().length < 10) e = "Add a sentence or two so we understand.";
    setErrors((p) => ({ ...p, [name]: e }));
    return !e;
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(ev.currentTarget).entries()) as Record<string, string>;
    const ok = ["name", "email", "building"].map((k) => validate(k, data[k] ?? "")).every(Boolean);
    if (!ok) { (ev.currentTarget.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus(); return; }
    setStatus("sending"); setMsg("");
    try {
      const building = data.building?.trim().length >= 10 ? data.building : "I want to join the community.";
      const res = await fetch("/api/partner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, building, role }) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Something went wrong.");
      setStatus("success"); navigator.vibrate?.([14, 40, 14]);
    } catch (err) { setStatus("error"); setMsg(err instanceof Error ? err.message : "Something went wrong."); }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[20px] bg-white p-10 text-center text-[#0A0A0A]">
        <div className="relative mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#0A0A0A] text-2xl text-white">✓
          {["#0A0A0A", "#3D3D3D", "#737373", "#A8A8A8", "#D4D4D4", "#0A0A0A"].flatMap((c, k) => [0, 1].map((m) => {
            const a = (k * 60 + m * 30) * Math.PI / 180, d = 54 + m * 22;
            return <i key={c + m} aria-hidden className="burst" style={{ background: c, "--x": `${Math.cos(a) * d}px`, "--y": `${Math.sin(a) * d}px` } as React.CSSProperties} />;
          }))}
        </div>
        <p className="font-display text-3xl font-extrabold">Thank you!</p>
        <p className="mt-2 text-[#525252]">{joining ? "One more step: tap below to join the group on WhatsApp." : "We read every message and will reply soon."}</p>
        {joining && <a href={COMMUNITY_HREF} target="_blank" rel="noopener" className="btn btn-ink mt-6">Join the WhatsApp group</a>}
      </div>
    );
  }

  const label = "mb-2 block text-sm font-bold text-[#0A0A0A]";
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact wmars" className="min-w-0 space-y-5 rounded-[20px] bg-white p-6 text-[#0A0A0A] sm:p-8">
      <fieldset className="min-w-0">
        <legend className={label}>I want to</legend>
        <div ref={chips} className="relative no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {ROLES.map((r) => (
            <label key={r} data-on={role === r} className={`relative inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border-2 px-4 text-sm font-bold transition-colors duration-150 ${role === r ? "border-[#0A0A0A] bg-[#0A0A0A] text-white" : "border-[#A8A8A8] text-[#525252] hover:border-[#0A0A0A]"}`}>
              <input type="radio" name="role" value={r} checked={role === r} onChange={() => { setRole(r); setErrors((p) => ({ ...p, building: "" })); }} className="sr-only" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      {joining && (
        <div className="rounded-2xl bg-[#F2F2F2] p-5">
          <p className="font-bold">The group is open. You can join right now.</p>
          <a href={COMMUNITY_HREF} target="_blank" rel="noopener" className="btn btn-ink mt-3 w-full">Join the WhatsApp group</a>
          <p className="mt-3 text-sm text-[#525252]">Want to tell us who you are first? Fill in the form below.</p>
        </div>
      )}

      {[{ id: "name", l: "Your name", t: "text", ac: "name", ph: "Ada Obi" }, { id: "email", l: "Email", t: "email", ac: "email", ph: "you@example.com" }].map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className={label}>{f.l}</label>
          <input id={f.id} name={f.id} type={f.t} autoComplete={f.ac} placeholder={f.ph} className="field" aria-invalid={!!errors[f.id]} aria-describedby={errors[f.id] ? `${f.id}-err` : undefined}
            onBlur={(e) => validate(f.id, e.target.value)} onChange={(e) => errors[f.id] && validate(f.id, e.target.value)} />
          {errors[f.id] && <p id={`${f.id}-err`} className="mt-2 text-sm font-semibold text-[#b3122c]">{errors[f.id]}</p>}
        </div>
      ))}

      <div>
        <label htmlFor="building" className={label}>{joining ? "Anything you'd like to tell us?" : "Tell us more"} {joining && <span className="font-normal text-[#525252]">(optional)</span>}</label>
        <textarea id="building" name="building" rows={4} className="field resize-y" aria-invalid={!!errors.building} aria-describedby={errors.building ? "building-err" : undefined}
          placeholder={joining ? "What would you like to test or share?" : "The problem, who it hurts, and how often it happens. Or how you'd like to help."}
          onBlur={(e) => validate("building", e.target.value)} onChange={(e) => errors.building && validate("building", e.target.value)} />
        {errors.building && <p id="building-err" className="mt-2 text-sm font-semibold text-[#b3122c]">{errors.building}</p>}
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-[#d6204f]/40 bg-[#d6204f]/10 p-3 text-sm font-semibold text-[#8f1032]">
          {msg} Your message is still here. Try again, or reach us on <a className="underline" href={SITE.whatsapp}>WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-ink w-full disabled:opacity-60">{status === "sending" ? "Sending…" : joining ? "Introduce yourself" : "Send message"}</button>
    </form>
  );
}
