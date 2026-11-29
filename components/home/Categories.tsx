import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { categories } from "@/lib/content";

export function Categories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="container-x py-20 lg:py-28 xl:px-14"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="categories-heading"
          label="Our Services"
          title="What do you need help with?"
          description="Experienced, vetted trade specialists for the jobs around your home and business."
        />
        <ButtonLink href="/services" variant="outline" className="self-start lg:self-auto">
          View all services
        </ButtonLink>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {categories.map(({ icon: Icon, ...category }) => (
          <li key={category.title} className="reveal">
            <Link
              href={category.href}
              className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-5 transition sm:p-7 duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-night hover:shadow-[0_24px_50px_-20px_rgb(20_18_16/0.5)]"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-brand/10 transition-colors group-hover:bg-brand">
                <Icon
                  aria-hidden
                  strokeWidth={1.75}
                  className="size-6 text-brand transition-colors group-hover:text-night"
                />
              </span>
              <ArrowUpRight
                aria-hidden
                className="absolute top-5 right-5 size-5 sm:top-7 sm:right-7 text-muted transition group-hover:rotate-45 group-hover:text-brand"
              />
              <h3 className="mt-5 text-base leading-snug font-bold sm:mt-7 sm:text-xl text-heading transition-colors group-hover:text-white">
                {category.title}
              </h3>
              <p className="mt-3 hidden text-[15px] leading-6 text-muted transition-colors sm:block group-hover:text-white/70">
                {category.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
