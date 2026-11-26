import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="flex flex-col items-start pt-40 sm:pt-48">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-6xl font-bold tracking-[-0.04em] sm:text-8xl">
        Lost in <em className="font-serif font-normal text-brand">space.</em>
      </h1>
      <p className="mt-6 max-w-md leading-relaxed text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="btn btn-primary mt-10">
        <ArrowLeft className="size-4" />
        Back home
      </Link>
    </section>
  );
}
