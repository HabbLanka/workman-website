import Link from "next/link";
import type { ComponentProps } from "react";

const sizes = {
  md: "min-h-11 px-5 text-[15px]",
  lg: "min-h-14 px-7 text-base sm:text-lg",
};

const variants = {
  /** orange, the main action */
  primary:
    "bg-brand text-night hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/30",
  /** navy, for light backgrounds */
  dark: "bg-navy text-white hover:bg-night hover:shadow-lg hover:shadow-navy/30",
  /** white outline, for dark backgrounds and over video */
  light:
    "border border-white/50 bg-white/5 text-white backdrop-blur hover:border-white hover:bg-white hover:text-night",
  /** navy outline, for light backgrounds */
  outline:
    "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white",
};

type Size = keyof typeof sizes;
type Variant = keyof typeof variants;

export const buttonClass = (size: Size = "md", variant: Variant = "primary") =>
  `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${sizes[size]} ${variants[variant]}`;

export function ButtonLink({
  size = "md",
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { size?: Size; variant?: Variant }) {
  return (
    <Link {...props} className={`${buttonClass(size, variant)} ${className}`} />
  );
}
