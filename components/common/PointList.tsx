import type { LucideIcon } from "lucide-react";

export type Point = { title: string; description: string; icon: LucideIcon };

export function PointList({ items }: { items: Point[] }) {
  return (
    <ul className="mt-14 grid gap-4 md:grid-cols-3">
      {items.map(({ icon: Icon, title, description }) => (
        <li
          key={title}
          className="rise flex min-h-72 flex-col rounded-[1.75rem] bg-mist p-7 sm:p-8"
        >
          <span className="grid size-14 place-items-center rounded-full bg-brand">
            <Icon aria-hidden strokeWidth={1.5} className="size-6" />
          </span>
          <h3 className="mt-auto pt-12 text-2xl sm:text-[1.75rem]">{title}</h3>
          <p className="mt-3 text-base leading-6 text-muted">{description}</p>
        </li>
      ))}
    </ul>
  );
}
