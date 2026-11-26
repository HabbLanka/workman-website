import Link from "next/link";
import type { ComponentProps } from "react";

const sizes = {
  md: "min-h-10 px-5 text-[15px] font-semibold",
  lg: "min-h-[59px] min-w-[248px] px-5 text-lg font-bold sm:text-xl",
};

type Size = keyof typeof sizes;

export const buttonClass = (size: Size = "md") =>
  `inline-flex items-center justify-center gap-2 rounded-md bg-brand text-heading transition duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/30 active:translate-y-0 ${sizes[size]}`;

export function ButtonLink({
  size = "md",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { size?: Size }) {
  return <Link {...props} className={`${buttonClass(size)} ${className}`} />;
}
