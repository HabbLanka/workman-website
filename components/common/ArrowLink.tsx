import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ArrowLink({ href, about }: { href: string; about: string }) {
  return (
    <Link
      href={href}
      className="group/link inline-flex items-center gap-1.5 py-1 text-[13.5px] font-bold whitespace-nowrap text-brand hover:underline"
    >
      <span>
        Learn More<span className="sr-only"> about {about}</span>
      </span>
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform group-hover/link:translate-x-1"
      />
    </Link>
  );
}
