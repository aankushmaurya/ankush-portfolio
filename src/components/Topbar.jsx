"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

export default function TopBar() {
  const pathname = usePathname();
  // Store the path the menu was opened on: navigating elsewhere closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const setOpen = (v) => setOpenOn(v ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border py-2 pl-2 pr-2 transition-all duration-500 ${
          scrolled || open
            ? "border-line-strong bg-bg/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md sm:backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-3 rounded-full pr-2" aria-label="Home">
          <span className="relative size-9 overflow-hidden rounded-full ring-1 ring-tint/15">
            <Image src={profile.logo} alt="" fill sizes="36px" className="object-cover" />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
            ankush<span className="text-brand">.</span>dev
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    active ? "bg-tint/[0.07] text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 -bottom-px h-px bg-linear-to-r from-transparent via-brand to-transparent"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary h-9 px-4 text-[13px]"
          >
            Resume
            <ArrowUpRight className="size-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-9 place-items-center rounded-full border border-line-strong text-muted md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-line-strong bg-bg/90 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="p-2">
          {[{ href: "/", label: "Home" }, ...navLinks].map(({ href, label }, i) => {
            const active = href === "/" ? pathname === "/" : isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-lg hover:bg-tint/5 ${
                    active ? "text-brand" : "text-ink"
                  }`}
                >
                  {label}
                  <span className="font-mono text-xs text-subtle">0{i}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
