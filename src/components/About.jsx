"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, X, TerminalSquare } from "lucide-react";
import { aboutOutput, profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

// Syntax-highlighted source, one array entry per line.
const K = ({ children }) => <span className="text-violet-300">{children}</span>; // keyword
const C = ({ children }) => <span className="text-sky-300">{children}</span>; // class
const F = ({ children }) => <span className="text-amber-200">{children}</span>; // function
const S = ({ children }) => <span className="text-brand">{children}</span>; // string
const B = ({ children }) => <span className="text-rose-300">{children}</span>; // builtin
const M = ({ children }) => <span className="text-subtle italic">{children}</span>; // comment

const CODE = [
  <M key="c"># about_me.py — press Run ▸</M>,
  <><K>class</K> <C>Developer</C>:</>,
  <>    <K>def</K> <F>__init__</F>(self):</>,
  <>        self.name = <S>&quot;Ankush&quot;</S></>,
  <>        self.location = <S>&quot;Lucknow, India&quot;</S></>,
  <>        self.role = <S>&quot;Full-Stack Developer&quot;</S></>,
  <>        self.status = <S>&quot;open_to_work&quot;</S></>,
  "",
  <>    <K>def</K> <F>display_profile</F>(self):</>,
  <>        <B>print</B>(<S>f&quot;Hey, this is {"{"}self.name{"}"} 👋&quot;</S>)</>,
  <>        <B>print</B>(self.location, self.role)</>,
  "",
  <>me = <C>Developer</C>()</>,
  <>me.<F>display_profile</F>()</>,
];

const TYPE_SPEED = 18; // ms per character
const COMPILE_TIME = 900;

export default function About() {
  // idle → compiling → typing → done
  const [phase, setPhase] = useState("idle");
  const [chars, setChars] = useState(0);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const run = () => {
    clearTimers();
    setChars(0);
    setPhase("compiling");
    const t = setTimeout(() => {
      setPhase("typing");
      let n = 0;
      const iv = setInterval(() => {
        n += 1;
        setChars(n);
        if (n >= aboutOutput.length) {
          clearInterval(iv);
          setPhase("done");
        }
      }, TYPE_SPEED);
      timers.current.push(iv);
    }, COMPILE_TIME);
    timers.current.push(t);
  };

  const close = () => {
    clearTimers();
    setPhase("idle");
    setChars(0);
  };

  const busy = phase === "compiling" || phase === "typing";
  const open = phase !== "idle";

  return (
    <section aria-labelledby="about-heading">
      <SectionHeading
        id="about-heading"
        index="01"
        eyebrow="About"
        title="A little"
        accent="about me."
        description="A frontend dev masters the UI, a backend dev masters the logic, and a full-stack dev learns to balance both — sometimes imperfectly. 😉"
      />

      <div data-reveal className="card force-dark overflow-hidden p-0">
        {/* Title bar */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
              <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              <span className="truncate">about_me.py</span>
            </div>
          </div>

          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="btn btn-primary h-8 px-3.5 text-xs disabled:cursor-wait disabled:opacity-60"
          >
            {phase === "done" ? <RotateCcw className="size-3.5" /> : <Play className="size-3.5 fill-current" />}
            {busy ? "Running…" : phase === "done" ? "Run again" : "Run"}
          </button>
        </div>

        <div className={`grid transition-all duration-500 ${open ? "md:grid-cols-2" : "grid-cols-1"}`}>
          {/* Code */}
          <pre className="overflow-x-auto py-6 font-mono text-[13px] leading-7 text-[#c9d1d9] sm:text-sm">
            <code>
              {CODE.map((line, i) => (
                <span key={i} className="flex">
                  <span className="w-12 shrink-0 select-none pr-4 text-right text-subtle/70">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre pr-6">{line || " "}</span>
                </span>
              ))}
            </code>
          </pre>

          {/* Console */}
          {open && (
            <div className="flex flex-col border-t border-line bg-black/40 md:border-l md:border-t-0">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="flex items-center gap-2 font-mono text-xs text-muted">
                  <TerminalSquare className="size-3.5" aria-hidden="true" />
                  Console
                </span>
                <button
                  type="button"
                  onClick={close}
                  className="rounded-md p-1 text-muted transition hover:bg-white/10 hover:text-ink"
                  aria-label="Close console"
                >
                  <X className="size-3.5" />
                </button>
              </div>
              <div className="flex-1 p-5 sm:p-6" aria-live="polite">
                <p className="mb-3 font-mono text-xs text-subtle">
                  $ python about_me.py
                </p>
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-ink/90 sm:text-sm">
                  {phase === "compiling" ? (
                    <span className="text-muted">Compiling…</span>
                  ) : (
                    aboutOutput.slice(0, chars)
                  )}
                  {phase !== "done" && <span className="caret" aria-hidden="true" />}
                </pre>
                {phase === "done" && (
                  <p className="mt-4 font-mono text-xs text-brand">
                    ✓ Process finished with exit code 0
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="sr-only">
        {profile.name} is a {profile.role} based in {profile.location}.
      </p>
    </section>
  );
}
