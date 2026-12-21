"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";

/** Flips the whole monochrome site between black-led and white-led. */
export function ThemeToggle({ className = "", label = false }: { className?: string; label?: boolean }) {
  const [inv, setInv] = useState(false);
  useEffect(() => { setInv(document.documentElement.classList.contains("inv")); }, []);
  const flip = () => {
    const n = !inv; setInv(n); document.documentElement.classList.toggle("inv", n);
    try { localStorage.setItem("wmars-inv", n ? "1" : "0"); } catch { /* private mode */ }
  };
  return (
    <button type="button" onClick={flip} aria-pressed={inv} aria-label="Invert colours" className={className}>
      <Icon name={inv ? "sun" : "moon"} size={22} />{label && <span>{inv ? "Back to dark" : "Invert colours"}</span>}
    </button>
  );
}
