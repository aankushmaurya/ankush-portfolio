import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { TECH } from "./icons";
import SectionHeading from "./SectionHeading";

function hostOf(url) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function Projects() {
  return (
    <section aria-labelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        index="03"
        eyebrow="Selected work"
        title="Recent"
        accent="projects."
        description="Real products, shipped and live — from a client's booking platform to AI-powered tools."
      />

      <ul className="space-y-6">
        {projects.map((p, i) => (
          <li key={p.id} data-reveal>
            <article className="card group grid grid-cols-1 overflow-hidden p-3 sm:p-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              {/* Screenshot in a browser frame */}
              <a
                href={p.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className={`flex flex-col overflow-hidden rounded-[1.4rem] border border-line bg-surface-2 ${
                  i % 2 ? "lg:order-2" : ""
                }`}
              >
                <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-tint/15" />
                    <span className="size-2.5 rounded-full bg-tint/15" />
                    <span className="size-2.5 rounded-full bg-tint/15" />
                  </div>
                  <span className="truncate rounded-md bg-bg/60 px-3 py-0.5 font-mono text-[11px] text-subtle">
                    {hostOf(p.liveLink)}
                  </span>
                </div>
                <div className="relative aspect-1873/897 overflow-hidden lg:aspect-auto lg:min-h-64 lg:flex-1">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover object-top lg:object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </a>

              {/* Details */}
              <div className="flex min-w-0 flex-col p-4 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm text-brand">/{p.id}</span>
                  <span className="chip py-1 text-xs text-muted">{p.tag}</span>
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.techStack.map((name) => {
                    const tech = TECH[name];
                    const Icon = tech?.icon;
                    return (
                      <li key={name} className="chip py-1.5 text-xs">
                        {Icon && (
                          <Icon aria-hidden="true" className="size-3.5" style={{ color: tech.color }} />
                        )}
                        {name}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href={p.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost group/btn"
                  >
                    Visit live site
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    <span className="sr-only">: {p.title}</span>
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
