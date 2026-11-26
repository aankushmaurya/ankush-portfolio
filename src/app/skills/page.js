import Skills from "@/components/Skills";
import { CtaBand, StackSnapshot, Workflow } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills",
  description:
    "Skills and tech stack of Ankush Maurya: JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB, Prisma, Docker, AWS and more.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <Skills />
      <div className="mt-28 space-y-28 sm:mt-36 sm:space-y-36">
        <StackSnapshot />
        <Workflow />
        <CtaBand
          title="Need these skills on your team?"
          text="Whether it's a freelance build or a full-time role, I'd love to hear about it."
        />
      </div>
    </div>
  );
}
