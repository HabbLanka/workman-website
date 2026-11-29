import { Megaphone } from "lucide-react";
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
        title="What's happening"
        accent="at WorkMan."
        description="Company announcements will be published here. In the meantime, explore our practical guides."
        image="/images/services/team-meeting.jpg"
        position="50% 30%"
      />

      <section aria-labelledby="guides-heading" className="container-x py-20 lg:py-28 xl:px-14">
        <div className="reveal mb-14 flex flex-col items-start gap-4 rounded-3xl bg-cream p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-night">
            <Megaphone aria-hidden className="size-5" />
          </span>
          <p className="text-base leading-7 text-ink">
            <strong className="text-heading">Announcements are on the way.</strong>{" "}
            Launch news, new service areas and partner updates will appear here
            first.
          </p>
        </div>
        <SectionHeading
          id="guides-heading"
          label="Guides"
          title="Get the most from skilled services."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.title} className="reveal">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(20_18_16/0.3)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={guide.image}
                    alt={guide.alt}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <p className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wide text-navy uppercase shadow">
                    {guide.audience}
                  </p>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold text-heading">{guide.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-muted">{guide.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <FinalCTA />
    </>
  );
}
