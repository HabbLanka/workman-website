import type { ReactNode } from "react";

/** Large title on the left, supporting text (and optional action) on the right. */
export function SectionHeading({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
      <h2 id={id} className="title-lg max-w-3xl">
        {title}
      </h2>
      {(description || children) && (
        <div>
          {description && <p className="max-w-md text-lg leading-7 opacity-80">{description}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      )}
    </div>
  );
}
