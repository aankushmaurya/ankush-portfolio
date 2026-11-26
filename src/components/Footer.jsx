import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mx-auto mt-28 max-w-5xl px-5 sm:px-6">
      <div className="flex flex-col gap-6 border-t border-line py-10 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-ink">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-brand"
              >
                Résumé <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
