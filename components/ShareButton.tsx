"use client";
import { useState } from "react";
import { Icon } from "./Icons";
import { SITE } from "@/lib/site";

/** Opens the phone's share sheet, or copies the link on desktop. */
export function ShareButton({ className = "btn btn-ghost" }: { className?: string }) {
  const [done, setDone] = useState(false);
  async function share() {
    const data = { title: SITE.title, text: "wmars is building to industrialize Africa, and everyone is welcome to join in.", url: SITE.url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(SITE.url);
      setDone(true); setTimeout(() => setDone(false), 2200);
    } catch { /* cancelled */ }
  }
  return (
    <button type="button" onClick={share} className={className} aria-live="polite">
      <Icon name={done ? "check" : "share"} size={20} />{done ? "Link copied" : "Share wmars"}
    </button>
  );
}
