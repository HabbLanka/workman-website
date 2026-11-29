import Image from "next/image";
import { ArrowLink } from "@/components/common/ArrowLink";
import type { Service } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  const inquiry = `/contact?service=${encodeURIComponent(service.title)}#inquiry`;

  return (
    <article
      id={service.id}
      className="reveal group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 target:ring-2 target:ring-brand hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(20_18_16/0.3)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-night/60 to-transparent"
        />
        <span className="absolute top-4 left-4 grid size-12 place-items-center rounded-2xl bg-white shadow-lg">
          <Icon aria-hidden strokeWidth={1.75} className="size-6 text-brand" />
        </span>
        <p className="absolute right-4 bottom-4 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase backdrop-blur">
          {service.tag}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-2xl font-bold text-heading">{service.title}</h3>
        <p className="mt-3 mb-6 text-[15px] leading-7 text-muted">
          {service.description}
        </p>
        <div className="mt-auto">
          <ArrowLink href={inquiry} about={service.title} label="Request this service" />
        </div>
      </div>
    </article>
  );
}
