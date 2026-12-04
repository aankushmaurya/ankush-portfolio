import Image from "next/image";
import { GraduationCap, CalendarDays } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section aria-labelledby="education-heading">
      <div data-reveal className="card grid grid-cols-1 gap-6 p-6 sm:gap-8 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
        <div className="relative size-20 overflow-hidden rounded-2xl ring-1 ring-line-strong">
          <Image
            src={education.logo}
            alt={`${education.school} logo`}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="eyebrow">
            <GraduationCap className="size-3.5 text-brand" aria-hidden="true" />
            Education
          </p>
          <h2
            id="education-heading"
            className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {education.school}
          </h2>
          <p className="mt-1 text-muted">
            {education.degree} · {education.place}
          </p>
        </div>

        <p className="chip w-fit font-mono text-xs">
          <CalendarDays className="size-3.5 text-brand" aria-hidden="true" />
          {education.period}
        </p>
      </div>
    </section>
  );
}
