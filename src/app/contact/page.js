import Touch from "@/components/Touch";
import { Faq } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Ankush Maurya, full-stack developer in Lucknow, for freelance web development, full-time roles or collaborations — email, phone or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-32 sm:pt-40">
      <Touch />
      <div className="mt-28 sm:mt-36">
        <Faq />
      </div>
    </div>
  );
}
