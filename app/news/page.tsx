import Image from "next/image";
import { PageIntro } from "@/components/common/PageIntro";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FinalCTA } from "@/components/services/FinalCTA";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "News",
  "WorkMan news and practical guidance for customers and skilled service providers in Sri Lanka.",
  "/news",
);

const guides = [
  {
    audience: "For Customers",
    title: "Describing your job clearly",
    text: "Note what needs doing, where it is and when you need it. A few photos help a specialist understand the task before arriving.",
    image: "/images/home/discover-phone.jpg",
    alt: "Phone showing a map with location pins",
  },
  {
    audience: "For Customers",
    title: "Preparing for a service visit",
    text: "Clear the work area, share access instructions and agree the scope before work begins.",
    image: "/images/services/cleaning.jpg",
    alt: "Technician servicing an air conditioner",
  },
  {
    audience: "For Service Providers",
    title: "Showcasing your trade experience",
    text: "Gather your qualifications, examples of past work and the areas you serve so customers can see what you do best.",
    image: "/images/services/carpentry.jpg",
    alt: "Carpenter working in a workshop",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageIntro
        label="News & Updates"
        title="What’s Happening"
        accent="at WorkMan."
        description="Company announcements will be published here. In the meantime, explore our practical guides."
      />
      <section aria-labelledby="guides-heading" className="container-x pt-16">
        <SectionHeading
          id="guides-heading"
          tone="brand"
          label="Guides"
          title="Get the Most from Skilled Services"
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li
              key={guide.title}
              className="reveal rounded-xl bg-surface p-3 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <article>
                <div className="relative aspect-[399/230] overflow-hidden rounded-xl">
                  <Image
                    src={guide.image}
                    alt={guide.alt}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-[11px] font-bold tracking-wider text-brand uppercase">
                  {guide.audience}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-heading">
                  {guide.title}
                </h3>
                <p className="mt-2 pb-2 text-[15px] leading-6 text-ink">
                  {guide.text}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <FinalCTA />
    </>
  );
}
