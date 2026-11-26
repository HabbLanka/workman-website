type Props = {
  id: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "navy" | "brand";
  /** larger supporting text, as on the Services page */
  roomy?: boolean;
};

export function SectionHeading({
  id,
  label,
  title,
  description,
  align = "left",
  tone = "navy",
  roomy = false,
}: Props) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p
        className={`text-[11px] font-bold tracking-wider uppercase ${tone === "brand" ? "text-brand" : "text-navy"}`}
      >
        {label}
      </p>
      <h2
        id={id}
        className="mt-3 text-[28px] leading-tight font-bold tracking-tight text-balance text-heading sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-ink ${roomy ? "text-base leading-7 sm:text-lg" : "text-[15px] leading-6"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
