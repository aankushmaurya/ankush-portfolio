import About from "@/components/About";
import Education from "@/components/Education";
import { CtaBand, Story, Values } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Ankush Maurya – a full-stack developer from Lucknow, India who enjoys building scalable backend systems and smooth, responsive frontends. B.Tech CSE.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <About />
      <div className="mt-6 space-y-6">
        <Story />
        <Education />
      </div>
      <div className="mt-28 space-y-28 sm:mt-36 sm:space-y-36">
        <Values />
        <CtaBand
          title="Like how I think?"
          text="I'm open to freelance projects and new roles. Let's see if we're a good fit."
        />
      </div>
    </div>
  );
}
