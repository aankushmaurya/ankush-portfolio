import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile, stats, skillGroups } from "@/lib/data";
import { ICONS } from "./icons";
import SocialLinks from "./SocialLinks";

const marqueeItems = skillGroups.flatMap((g) => g.items);

export default function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="relative pt-32 sm:pt-40">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
        {/* Copy */}
        <div className="min-w-0">
          {profile.available && (
            <p className="enter chip mb-7 w-fit" style={{ "--d": 0 }}>
              <span className="pulse-dot" aria-hidden="true" />
              Available for new projects
            </p>
          )}

          <p className="enter font-mono text-sm text-muted" style={{ "--d": 1 }}>
            hey, this is
          </p>

          <h1
            id="intro-heading"
            className="enter mt-2 font-display text-[clamp(3rem,9vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.04em]"
            style={{ "--d": 2 }}
          >
            <span className="text-shine">Ankush</span>
            <br />
            Maurya<span className="text-brand">.</span>
          </h1>

          <p
            className="enter mt-7 max-w-xl text-xl leading-snug text-ink/90 sm:text-2xl"
            style={{ "--d": 3 }}
          >
            Full-stack developer crafting{" "}
            <em className="font-serif text-[1.15em] text-brand">scalable backends</em> and{" "}
            <em className="font-serif text-[1.15em] text-violet-soft">smooth, responsive</em>{" "}
            frontends.
          </p>

          <p className="enter mt-5 max-w-xl leading-relaxed text-muted" style={{ "--d": 4 }}>
            I work across the whole stack — while I enjoy building clean interfaces, my real
            passion is designing efficient, reliable systems behind them.
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ "--d": 5 }}>
            <Link href="/projects" className="btn btn-primary">
              View my work
              <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Let&apos;s talk
            </Link>
          </div>

          <div
            className="enter mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
            style={{ "--d": 6 }}
          >
            <SocialLinks />
            <span className="flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-brand" aria-hidden="true" />
              {profile.location}
            </span>
          </div>
        </div>

        {/* Portrait */}
        <div className="enter relative mx-auto w-full max-w-88" style={{ "--d": 3 }}>
          <div className="relative aspect-4/5 rounded-[2.5rem]">
            <div
              className="absolute -inset-[3px] overflow-hidden rounded-[calc(2.5rem+3px)] opacity-90"
              aria-hidden="true"
            >
              <div className="avatar-ring" />
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-surface">
              <Image
                src={profile.photo}
                alt="Portrait of Ankush Maurya"
                fill
                preload
                sizes="(min-width: 1024px) 352px, 80vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-bg/90 to-transparent" />
            </div>

            {/* Floating badges */}
            <div className="absolute left-2 top-10 sm:-left-6 animate-[pf-float_6s_ease-in-out_infinite] rounded-2xl border border-line-strong bg-surface/80 px-4 py-3 backdrop-blur-md">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Role</p>
              <p className="font-display text-sm font-semibold">{profile.role}</p>
            </div>
            <div className="absolute right-2 bottom-12 sm:-right-4 flex animate-[pf-float_7s_ease-in-out_1s_infinite] items-center gap-2 rounded-2xl border border-line-strong bg-surface/80 px-4 py-3 backdrop-blur-md">
              <Sparkles className="size-4 text-brand" aria-hidden="true" />
              <p className="font-mono text-xs text-ink">{profile.handle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <dl className="enter mt-20 grid grid-cols-3 divide-x divide-line rounded-3xl border border-line bg-surface/50 backdrop-blur-sm" style={{ "--d": 7 }}>
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col px-4 py-6 text-center sm:px-8">
            <dt className="order-2 mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
            <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Tech marquee */}
      <div className="marquee mt-10 overflow-hidden py-2" aria-hidden="true">
        <div className="marquee-track gap-3">
          {[...marqueeItems, ...marqueeItems].map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <span key={i} className="chip shrink-0 text-muted">
                <Icon style={{ color: item.color }} className="size-4" />
                {item.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
