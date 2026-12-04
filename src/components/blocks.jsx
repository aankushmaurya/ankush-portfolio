// Reusable page sections (server components — zero client JS).
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Cloud,
  CodeXml,
  Database,
  FlaskConical,
  Gauge,
  Layers,
  LayoutTemplate,
  Plus,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  faqs,
  process,
  profile,
  projectPromises,
  projects,
  quickFacts,
  services,
  skillGroups,
  values,
  workflow,
} from "@/lib/data";
import { ICONS, TECH } from "./icons";

const LUCIDE = {
  server: Server,
  layout: LayoutTemplate,
  layers: Layers,
  boxes: Boxes,
  gauge: Gauge,
  shield: ShieldCheck,
  code: CodeXml,
  database: Database,
  flask: FlaskConical,
  cloud: Cloud,
  trending: TrendingUp,
  search: Search,
  rocket: Rocket,
};

// Lookup of every skill by name → icon + colour
const SKILL_BY_NAME = Object.fromEntries(
  skillGroups.flatMap((g) => g.items).map((s) => [s.name, s])
);

/* ── Shared sub-heading for sections inside a page (h2) ───────────── */
export function BlockHeading({ eyebrow, title, accent, action }) {
  return (
    <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
          {title} {accent && <em className="font-serif font-normal text-brand">{accent}</em>}
        </h2>
      </div>
      {action}
    </div>
  );
}

function TextLink({ href, children }) {
  const external = href.startsWith("http");
  const Comp = external ? "a" : Link;
  return (
    <Comp
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-brand"
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Comp>
  );
}

function SkillChip({ name }) {
  const s = SKILL_BY_NAME[name];
  const Icon = s && ICONS[s.icon];
  return (
    <li className="chip py-1.5 text-xs">
      {Icon && <Icon aria-hidden="true" className="size-3.5" style={{ color: s.color }} />}
      {name}
    </li>
  );
}

/* ── Services ("What I do") ───────────────────────────────────────── */
export function Services() {
  return (
    <section aria-label="What I do">
      <BlockHeading eyebrow="What I do" title="Services I" accent="offer." />
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {services.map((s, i) => {
          const Icon = LUCIDE[s.icon];
          return (
            <li key={s.title} data-reveal style={{ "--d": i }} className="card flex flex-col p-6 sm:p-7">
              <span className="grid size-12 place-items-center rounded-2xl border border-line-strong bg-tint/[0.03] text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full bg-tint/5 px-2.5 py-1 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── Featured projects (compact) ──────────────────────────────────── */
export function FeaturedProjects() {
  return (
    <section aria-label="Featured work">
      <BlockHeading
        eyebrow="Featured work"
        title="Things I've"
        accent="shipped."
        action={<TextLink href="/projects">All project details</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.id} data-reveal style={{ "--d": i }}>
            <a
              href={p.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full flex-col overflow-hidden p-2.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-surface-2">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 320px, 100vw"
                  className="object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[11px] text-brand backdrop-blur">
                  /{p.id}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-1 text-xs text-subtle">{p.tag}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.techStack.map((t) => {
                    const Icon = TECH[t]?.icon;
                    return (
                      <span key={t} className="inline-flex items-center gap-1 rounded-full bg-tint/5 px-2 py-0.5 text-[11px] text-muted">
                        {Icon && <Icon className="size-3" style={{ color: TECH[t].color }} aria-hidden="true" />}
                        {t}
                      </span>
                    );
                  })}
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Core stack snapshot ──────────────────────────────────────────── */
export function StackSnapshot() {
  const core = ["MongoDB", "Express.js", "React", "Node.js", "Next.js", "TypeScript"];
  return (
    <section aria-label="Core stack" data-reveal className="card grid grid-cols-1 gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:items-center">
      <div>
        <p className="eyebrow">Core stack</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
          MERN at heart, <em className="font-serif font-normal text-brand">Next.js</em> on top.
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          The tools I reach for first — backed by Docker, AWS, Prisma and more.
        </p>
        <div className="mt-6">
          <TextLink href="/skills">See the full toolbox</TextLink>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {core.map((name, i) => {
          const s = SKILL_BY_NAME[name];
          const Icon = ICONS[s.icon];
          return (
            <li
              key={name}
              style={{ "--c": s.color, "--d": i }}
              data-reveal
              className="group/tile flex flex-col items-center gap-3 rounded-2xl border border-line bg-bg/40 px-3 py-5 transition-colors hover:border-[color-mix(in_oklab,var(--c)_40%,transparent)]"
            >
              <Icon className="size-7 text-muted transition-colors duration-300 group-hover/tile:text-(--c)" aria-hidden="true" />
              <span className="text-center text-sm font-medium wrap-anywhere">{name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── Process ("How I work") ───────────────────────────────────────── */
export function Process() {
  return (
    <section aria-label="How I work">
      <BlockHeading eyebrow="How I work" title="From idea to" accent="launch." />
      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((step, i) => (
          <li key={step.title} data-reveal style={{ "--d": i }} className="card relative p-6">
            <span className="font-display text-5xl font-bold text-tint/[0.06]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── Quick facts + bio (About) ────────────────────────────────────── */
export function Story() {
  return (
    <section aria-label="My story" className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div data-reveal className="card p-6 sm:p-10">
        <p className="eyebrow">My story</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
          Hi, I&apos;m <em className="font-serif font-normal text-brand">{profile.firstName}.</em>
        </h2>
        <div className="mt-6 space-y-4 leading-relaxed text-muted">
          <p>
            I&apos;m a full-stack developer from {profile.location} with experience across both
            frontend and backend technologies.
          </p>
          <p>
            While I enjoy building clean and responsive user interfaces, my true strength and
            passion lie in designing <span className="text-ink">scalable, efficient backend systems</span>.
          </p>
          <p>
            I believe <span className="text-ink">clean architecture, performance and reliability</span>{" "}
            define great software — and I try to bring all three to every project, from a live
            hospital booking platform to AI-powered tools.
          </p>
        </div>
      </div>

      <div data-reveal style={{ "--d": 1 }} className="card p-6 sm:p-8">
        <p className="eyebrow">Quick facts</p>
        <dl className="mt-6 divide-y divide-line">
          {quickFacts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="font-mono text-xs uppercase tracking-wider text-subtle">{f.label}</dt>
              <dd className="min-w-0 text-right text-sm font-medium wrap-break-word">
                {f.label === "Status" ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="pulse-dot" aria-hidden="true" />
                    {f.value}
                  </span>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Values (About) ───────────────────────────────────────────────── */
export function Values() {
  return (
    <section aria-label="What I value">
      <BlockHeading eyebrow="Principles" title="What I" accent="value." />
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {values.map((v, i) => {
          const Icon = LUCIDE[v.icon];
          return (
            <li key={v.title} data-reveal style={{ "--d": i }} className="card p-6 sm:p-7">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── Workflow (Skills) ────────────────────────────────────────────── */
export function Workflow() {
  return (
    <section aria-label="Toolbelt by workflow">
      <BlockHeading eyebrow="In practice" title="Tools across the" accent="workflow." />
      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {workflow.map((w, i) => {
          const Icon = LUCIDE[w.icon];
          return (
            <li key={w.step} data-reveal style={{ "--d": i }} className="card flex flex-col p-5">
              <div className="flex items-center justify-between">
                <Icon className="size-5 text-brand" aria-hidden="true" />
                <span className="font-mono text-[11px] text-subtle">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{w.step}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {w.items.map((name) => (
                  <SkillChip key={name} name={name} />
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ── What every project gets (Projects) ───────────────────────────── */
export function ProjectPromises() {
  return (
    <section aria-label="What every project gets">
      <BlockHeading eyebrow="Standards" title="Every project," accent="every time." />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projectPromises.map((p, i) => {
          const Icon = LUCIDE[p.icon];
          return (
            <li key={p.title} data-reveal style={{ "--d": i }} className="card p-6">
              <Icon className="size-5 text-brand" aria-hidden="true" />
              <h3 className="mt-5 font-display text-base font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── GitHub band (Projects) ───────────────────────────────────────── */
export function GithubBand() {
  const GitHub = ICONS.github;
  const href = "https://github.com/aankushmaurya";
  return (
    <section
      aria-label="More on GitHub"
      data-reveal
      className="card flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="flex min-w-0 items-center gap-4 sm:gap-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line-strong bg-tint/[0.03]">
          <GitHub className="size-6" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight">More code on GitHub</h2>
          <p className="mt-1 text-sm text-muted">Experiments, side projects and source code.</p>
        </div>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
        Visit GitHub <ArrowUpRight className="size-4" />
      </a>
    </section>
  );
}

/* ── FAQ (Contact) — native <details>, no JS ──────────────────────── */
export function Faq() {
  return (
    <section aria-label="Frequently asked questions">
      <BlockHeading eyebrow="FAQ" title="Good" accent="questions." />
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={f.q} data-reveal style={{ "--d": i }} className="card group/faq p-0" name="faq">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
              <span className="font-display text-lg font-semibold tracking-tight">{f.q}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-transform duration-300 group-open/faq:rotate-45 group-open/faq:text-brand">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-5 pb-6 leading-relaxed text-muted sm:px-6">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ── Call-to-action band (used on most pages) ─────────────────────── */
export function CtaBand({
  title = "Have a project in mind?",
  text = "I'm open to freelance work and new opportunities. Let's talk about what you're building.",
}) {
  return (
    <section
      aria-label="Get in touch"
      data-reveal
      className="card relative overflow-hidden p-8 text-center sm:p-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 -z-10 size-80 -translate-x-1/2 rounded-full bg-brand/15 blur-[100px]" />
      <p className="eyebrow justify-center">Let&apos;s work together</p>
      <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-lg leading-relaxed text-muted">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/contact" className="btn btn-primary">
          Get in touch <ArrowUpRight className="size-4" />
        </Link>
        <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          View résumé
        </a>
      </div>
    </section>
  );
}
