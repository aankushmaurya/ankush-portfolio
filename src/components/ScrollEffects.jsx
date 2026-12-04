"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Global, dependency-free interaction layer:
 *  - reveals [data-reveal] elements as they scroll into view
 *  - feeds cursor coordinates to .card elements for the spotlight effect
 *  - renders a scroll-progress bar and a back-to-top button
 */
export default function ScrollEffects() {
  const barRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  // Once the intro loader has finished, mark it seen so later client-side
  // navigations (e.g. back to Home) don't wait for it again.
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add("loader-seen"), 3000);
    return () => clearTimeout(t);
  }, []);

  // Scroll reveal — also picks up content added by client-side route changes
  useEffect(() => {
    const pending = () => document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      const showAll = () => pending().forEach((el) => el.classList.add("is-visible"));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    const observeAll = () => pending().forEach((el) => io.observe(el));
    observeAll();
    // Batch DOM mutations into one query per frame (e.g. the typing console
    // mutates the DOM every few ms — no need to rescan the page each time).
    let raf = 0;
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          observeAll();
        });
    };
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  // Card spotlight (delegated — one listener for the whole page)
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest?.(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Progress bar + back-to-top visibility (rAF-throttled)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      setShowTop(window.scrollY > 700);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-60 h-0.5" aria-hidden="true">
        <div
          ref={barRef}
          className="h-full origin-left bg-linear-to-r from-violet to-brand"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`icon-btn fixed bottom-6 right-6 z-50 bg-surface/80 backdrop-blur-md transition-all duration-500 ${
          showTop ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"
        }`}
      >
        <ArrowUp className="size-4" />
      </button>
    </>
  );
}
