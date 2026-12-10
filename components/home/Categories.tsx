
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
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

        <ButtonLink
          href="/services"
          variant="outline"
          className="self-start lg:self-auto"
        >
          View all services
        </ButtonLink>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {categories.map((category) => (
          <li key={category.title} className="reveal">
            <Link
              href={category.href}
              className="group relative flex h-full flex-col rounded-3xl border border-line bg-cream p-5 transition duration-300 sm:p-7 hover:-translate-y-1 hover:border-transparent hover:bg-night hover:shadow-[0_24px_50px_-20px_rgb(11_27_48/0.35)]"
            >
              {/* 3D Service Icon */}
              <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-xs sm:size-20">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="80px"
                  unoptimized={category.image.endsWith(".svg")}
                  className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                />
              </span>

              {/* Arrow Icon */}
              <ArrowUpRight
                aria-hidden
                strokeWidth={1.75}
                className="absolute top-5 right-5 size-5 text-muted transition group-hover:rotate-45 group-hover:text-brand sm:top-7 sm:right-7"
              />

              {/* Service Title */}
              <h3 className="mt-5 text-base leading-snug font-bold text-heading transition-colors group-hover:text-white sm:mt-7 sm:text-xl">
                {category.title}
              </h3>

              {/* Service Description */}
              <p className="mt-3 hidden text-[15px] leading-6 text-muted transition-colors group-hover:text-white/80 sm:block">
                {category.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
