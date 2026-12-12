import type { ReactNode } from "react";
import { site } from "@/lib/site";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2 };

const icons: Record<
  keyof typeof site.socials,
  { label: string; shape: ReactNode }
> = {
  facebook: {
    label: "Facebook",
    shape: (
      <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21z" />
    ),
  },
  youtube: {
    label: "YouTube",
    shape: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10 9v6l5.2-3z" fill="var(--color-ink)" />
      </>
    ),
  },
  instagram: {
    label: "Instagram",
    shape: (
      <g {...stroke}>
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.8" cy="7.2" r="0.4" />
      </g>
    ),
  },
  linkedin: {
    label: "LinkedIn",
    shape: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" {...stroke} />
        <path d="M7 10h2.2v7H7zm1.1-3.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6M11 10h2.1v1c.4-.7 1.2-1.2 2.3-1.2 1.8 0 2.4 1.1 2.4 3V17h-2.2v-3.7c0-.9-.1-1.6-1.1-1.6s-1.3.8-1.3 1.7V17H11z" />
      </>
    ),
  },
  x: {
    label: "X",
    shape: (
      <path d="M4 4h4.6l4 5.5L17.4 4H19l-5.7 6.6L20 20h-4.6l-4.3-5.9L6 20H4.4l6-6.9zm2.4 1.2 9.7 13.6h1.5L7.9 5.2z" />
    ),
  },
};

/** Only networks with a URL in lib/site.ts are shown. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const active = (Object.keys(icons) as (keyof typeof icons)[]).filter(
    (key) => site.socials[key],
  );
  if (!active.length) return null;
  return (
    <ul className={`flex gap-3 ${className}`}>
      {active.map((key) => (
        <li key={key}>
          <a
            href={site.socials[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icons[key].label}
            className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-5">
              {icons[key].shape}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
