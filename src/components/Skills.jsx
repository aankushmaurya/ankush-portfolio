import { skillGroups } from "@/lib/data";
import { ICONS } from "./icons";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section aria-labelledby="skills-heading">
      <SectionHeading
        id="skills-heading"
        index="02"
        eyebrow="Toolbox"
        title="Skills &"
        accent="stack."
        description="The languages, frameworks and tools I reach for to take an idea from blank file to production."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillGroups.map((group, gi) => (
          <article
            key={group.title}
            data-reveal
            style={{ "--d": gi }}
            className="card p-6 sm:p-8"
          >
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
              <span className="font-mono text-xs text-subtle">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>
            <p className="-mt-4 mb-6 text-sm text-muted">{group.blurb}</p>

            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <li
                    key={item.name}
                    style={{ "--c": item.color }}
                    className="group/skill chip cursor-default py-2 pl-2.5 pr-3.5 hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--c)_45%,transparent)] hover:bg-[color-mix(in_oklab,var(--c)_10%,transparent)]"
                  >
                    <span className="grid size-7 place-items-center rounded-full bg-tint/5">
                      <Icon
                        aria-hidden="true"
                        className="size-4 text-muted transition-colors duration-300 group-hover/skill:text-(--c)"
                      />
                    </span>
                    <span className="text-sm font-medium">{item.name}</span>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
