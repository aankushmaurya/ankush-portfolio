"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Monitor, Moon, Sun, SunMoon } from "lucide-react";

const KEY = "theme";
const DEFAULT = "dark";
const OPTIONS = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

// ── Tiny theme store (localStorage-backed) ──────────────────────────
const listeners = new Set();

function readPref() {
  try {
    return localStorage.getItem(KEY) || DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function resolve(pref) {
  if (pref !== "system") return pref;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function apply(pref, animate = false) {
  const root = document.documentElement;
  if (animate) {
    // Cross-fade colours briefly, then remove so normal transitions aren't affected
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 400);
  }
  const theme = resolve(pref);
  root.classList.remove("light", "dark");
  root.classList.add(theme);
}

function setPref(pref) {
  try {
    localStorage.setItem(KEY, pref);
  } catch {}
  apply(pref, true);
  listeners.forEach((l) => l());
}

function subscribe(cb) {
  listeners.add(cb);
  window.addEventListener("storage", cb); // sync across tabs
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

// ── Component ───────────────────────────────────────────────────────
export default function ThemeToggle() {
  // null on the server → neutral icon until hydrated (avoids mismatch)
  const pref = useSyncExternalStore(subscribe, readPref, () => null);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // Follow OS changes while "System" is selected (and other-tab changes)
  useEffect(() => {
    if (!pref) return;
    if (pref !== "system") {
      apply(pref);
      return;
    }
    apply("system");
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => apply("system", true);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !wrapRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const Current = OPTIONS.find((o) => o.id === pref)?.icon ?? SunMoon;

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme: ${pref ?? "loading"}. Change theme`}
        title="Change theme"
        className="grid size-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-tint/30 hover:text-ink"
      >
        <Current className="size-4" />
      </button>

      <div
        role="menu"
        aria-label="Theme"
        className={`absolute right-0 top-full z-50 mt-2 w-40 origin-top-right rounded-2xl border border-line-strong bg-surface/95 p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-200 ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        {OPTIONS.map(({ id, label, icon: Icon }) => {
          const active = pref === id;
          return (
            <button
              key={id}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setPref(id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-tint/5 ${
                active ? "text-ink" : "text-muted"
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span className="flex-1 text-left">{label}</span>
              {active && <Check className="size-3.5 text-brand" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
