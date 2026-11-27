import Image from "next/image";
import { ArrowLink } from "@/components/common/ArrowLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { categories } from "@/lib/content";

export function Categories() {
  return (
    <section aria-labelledby="categories-heading" className="container-x pt-14">
      <SectionHeading
        id="categories-heading"
        label="Categories"
        title="What Do You Need Help With?"
        description="Find the right skills for the jobs you need done. Experienced, vetted trade specialists on call."
      />
      <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-[45px]">
        {categories.map((category) => (
          <li
            key={category.title}
            className="reveal flex flex-col items-start rounded-xl border border-outline p-[18px] pt-4 transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lg xl:min-h-[265px]"
          >
            <Image
              src={category.icon}
              alt=""
              width={37}
              height={34}
              className="h-[34px] w-[37px] object-contain"
            />
            <h3 className="mt-6 text-xl font-semibold text-heading">
              {category.title}
            </h3>
            <p className="mt-4 mb-4 text-[15px] leading-6 text-muted">
              {category.description}
            </p>
            <div className="mt-auto">
              <ArrowLink href={category.href} about={category.title} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
