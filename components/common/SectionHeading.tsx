import type { ReactNode } from "react";
type Props = {
  id: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** "dark" for headings on navy backgrounds */
  theme?: "light" | "dark";
};

/** Eyebrow label, display heading and optional intro used by every section. */
export function SectionHeading({
  id,
  label,
  title,
  description,
  align = "left",
  theme = "light",
}: Props) {
  const center = align === "center";
  const dark = theme === "dark";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow center={center}>{label}</Eyebrow>
      <h2
        id={id}
        className={`mt-4 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl lg:text-[44px] ${dark ? "text-white" : "text-heading"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg ${dark ? "text-white/70" : "text-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Eyebrow({
  children,
  center = false,
}: {
  children: ReactNode;
  center?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-brand uppercase ${center ? "justify-center" : ""}`}
    >
      <span aria-hidden className="h-0.5 w-8 rounded-full bg-brand" />
      {children}
      {center && <span aria-hidden className="h-0.5 w-8 rounded-full bg-brand" />}
    </p>
  );
}
