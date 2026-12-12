import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

const sizes = {
  md: "min-h-11 px-5 text-base",
  lg: "min-h-14 px-7 text-lg",
};

const variants = {
  primary: "bg-ink text-white hover:bg-brand hover:text-ink",
  brand: "bg-brand text-ink hover:bg-white",
  white: "bg-white text-ink hover:bg-ink hover:text-white",
};

type Size = keyof typeof sizes;
type Variant = keyof typeof variants;

export const buttonClass = (size: Size = "md", variant: Variant = "primary") =>
  `group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap transition-colors duration-300 ${sizes[size]} ${variants[variant]}`;

export function ButtonLink({
  size = "md",
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { size?: Size; variant?: Variant }) {
  return (
    <Link {...props} className={`${buttonClass(size, variant)} ${className}`}>
      {children}
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.75}
        className="size-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      />
    </Link>
  );
}
