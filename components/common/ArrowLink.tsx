import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ArrowLink({
  href,
  about,
  label = "Learn More",
}: {
  href: string;
  about: string;
  label?: string;
}) {
  return (
    <Link
      href={href}
      className="group/link inline-flex items-center gap-2 py-1 text-sm font-bold whitespace-nowrap text-navy transition-colors hover:text-brand"
    >
      <span>
        {label}
        <span className="sr-only"> about {about}</span>
      </span>
      <span className="grid size-7 place-items-center rounded-full bg-brand/15 text-brand transition group-hover/link:translate-x-1 group-hover/link:bg-brand group-hover/link:text-night">
        <ArrowRight aria-hidden className="size-3.5" />
      </span>
    </Link>
  );
}
