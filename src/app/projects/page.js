import Projects from "@/components/Project";
import { CtaBand, GithubBand, ProjectPromises } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Live projects by Ankush Maurya: a hospital booking platform for a real client, ResumeIQ AI resume analyzer and TryOnAI fashion model generator.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <Projects />
      <div className="mt-6">
        <GithubBand />
      </div>
      <div className="mt-28 space-y-28 sm:mt-36 sm:space-y-36">
        <ProjectPromises />
        <CtaBand title="Want something like this?" />
      </div>
    </div>
  );
}
