import Image from "next/image";
import { ArrowLink } from "@/components/common/ArrowLink";
import type { Service } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  const inquiry = `/contact?service=${encodeURIComponent(service.title)}#inquiry`;

  return (
    <article
      id={service.id}
      className="reveal group flex h-full flex-col rounded-xl bg-surface p-[11px] pt-[21px] transition duration-200 target:ring-2 target:ring-brand hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[399/208] overflow-hidden rounded-xl">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1440px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Image
          src={service.icon}
          alt=""
          width={45}
          height={42}
          className="absolute top-4 left-[9px]"
        />
      </div>
      <h3 className="mt-3 text-xl font-semibold text-heading">
        {service.title}
      </h3>
      <p className="mt-2.5 mb-3.5 max-w-[360px] text-[15px] leading-6 text-heading">
        {service.description}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 border-t border-slate-300 pt-1.5">
        <ArrowLink href={inquiry} about={service.title} />
        <p className="text-[13px] font-bold text-slate-500 uppercase">
          {service.tag}
        </p>
      </div>
    </article>
  );
}
