import { socials } from "@/lib/data";
import { ICONS } from "./icons";

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = ICONS[id];
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="icon-btn"
            >
              <Icon className="size-[1.05rem]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
