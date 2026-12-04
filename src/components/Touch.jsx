"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { profile } from "@/lib/data";
import SocialLinks from "./SocialLinks";

async function writeClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts / older browsers
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  if (!ok) throw new Error("copy failed");
}

function CopyRow({ icon: Icon, label, value, href, copied, onCopy, children }) {
  const isCopied = copied === value;
  return (
    <div className="group/row flex items-center gap-3 rounded-2xl border border-line bg-bg/40 p-3 transition-colors hover:border-line-strong sm:gap-4 sm:pl-4">
      <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-tint/5 text-brand min-[380px]:grid">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-widest text-subtle">{label}</p>
        <a
          href={href}
          className="block text-sm font-medium text-ink wrap-anywhere transition-colors hover:text-brand sm:text-base"
        >
          {value}
        </a>
      </div>
      {children}
      <button
        type="button"
        onClick={() => onCopy(value)}
        aria-label={`Copy ${label.toLowerCase()} ${value}`}
        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
          isCopied
            ? "border-brand bg-brand text-brand-ink"
            : "border-line-strong text-muted hover:border-tint/30 hover:text-ink"
        }`}
      >
        {isCopied ? <Check className="size-4" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  );
}

export default function Touch() {
  const [copied, setCopied] = useState("");
  const [toast, setToast] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text) => {
    clearTimeout(timer.current);
    try {
      await writeClipboard(text);
      setCopied(text);
      setToast("Copied to clipboard");
    } catch {
      setCopied("");
      setToast("Couldn't copy — please copy manually");
    }
    timer.current = setTimeout(() => {
      setCopied("");
      setToast("");
    }, 2200);
  };

  return (
    <section aria-labelledby="contact-heading">
      <div data-reveal className="card overflow-hidden p-5 sm:p-10 lg:p-14">
        {/* Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-violet/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 -z-10 size-96 rounded-full bg-brand/10 blur-[120px]"
        />

        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">
              <span className="text-brand">04</span>Contact
            </p>
            <h1
              id="contact-heading"
              className="mt-4 font-display text-[clamp(2.5rem,11vw,3rem)] font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            >
              Let&apos;s build
              <br />
              <em className="font-serif font-normal text-brand">something</em> great.
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Looking for a developer, have a question, or just want to connect? My inbox is
              always open.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 max-[379px]:[&>a]:flex-1">
              <a href={`mailto:${profile.emails[0]}`} className="btn btn-primary">
                <Mail className="size-4" />
                Say hello
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <SiWhatsapp className="size-4 text-[#25d366]" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:self-end">
            {profile.emails.map((email, i) => (
              <CopyRow
                key={email}
                icon={Mail}
                label={i === 0 ? "Email" : "Alt. email"}
                value={email}
                href={`mailto:${email}`}
                copied={copied}
                onCopy={copy}
              />
            ))}
            <CopyRow
              icon={Phone}
              label="Phone"
              value={profile.phone.display}
              href={`tel:${profile.phone.raw}`}
              copied={copied}
              onCopy={copy}
            />
            <div className="mt-3 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line-strong px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm text-muted">Find me on</span>
              <SocialLinks className="flex-wrap gap-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full text-center border border-line-strong bg-surface-2/90 px-5 py-2.5 text-sm shadow-2xl backdrop-blur-md transition-all duration-500 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {toast}
      </div>
    </section>
  );
}
