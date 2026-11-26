import Intro from "@/components/Intro";
import {
  CtaBand,
  FeaturedProjects,
  Process,
  Services,
  StackSnapshot,
} from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  description:
    "Ankush Maurya – Full Stack Developer from Lucknow specializing in MERN stack, Next.js & scalable backend systems. View live projects and hire for freelance work.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Intro />
      <div className="mt-28 space-y-28 sm:mt-36 sm:space-y-36">
        <Services />
        <FeaturedProjects />
        <StackSnapshot />
        <Process />
        <CtaBand />
      </div>
    </>
  );
}
