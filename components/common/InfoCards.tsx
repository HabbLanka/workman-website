import type { LucideIcon } from "lucide-react";

export type InfoCard = { title: string; description: string; icon: LucideIcon };

export function InfoCards({ items }: { items: InfoCard[] }) {
  return (
    <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, ...item }, i) => (
        <li
          key={item.title}
          className="reveal group relative overflow-hidden rounded-3xl border border-line bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-20px_rgb(11_27_48/0.25)]"
        >
          <span
            aria-hidden
            className="absolute top-6 right-7 font-display text-5xl font-extrabold text-line transition-colors group-hover:text-brand/20"
          >
            0{i + 1}
          </span>
          <span className="grid size-14 place-items-center rounded-2xl bg-brand/10">
            <Icon aria-hidden strokeWidth={1.75} className="size-6 text-brand" />
          </span>
          <h3 className="mt-6 text-xl font-bold text-heading">{item.title}</h3>
          <p className="mt-3 text-[15px] leading-7 text-muted">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
