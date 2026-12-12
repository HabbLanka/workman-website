import Image from "next/image";
import { ClosingBanner } from "@/components/common/ClosingBanner";
import { PageIntro } from "@/components/common/PageIntro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "News",
  "WorkMan news and practical guidance for customers and skilled service providers in Sri Lanka.",
  "/news",
);

const guides = [
  {
    audience: "For customers",
    title: "Describing your job clearly",
    text: "Note what needs doing, where it is and when you need it. A few photos help a specialist understand the task before arriving.",
    image: "/images/scenes/request.jpg",
    alt: "A woman describing a job on her phone",
  },
  {
    audience: "For customers",
    title: "Preparing for a service visit",
    text: "Clear the work area, share access instructions and agree the scope before work begins.",
    image: "/images/scenes/arrival.jpg",
    alt: "A homeowner talking through the work with a tradesperson",
  },
  {
    audience: "For service providers",
    title: "Showcasing your trade experience",
    text: "Gather your qualifications, examples of past work and the areas you serve so customers can see what you do best.",
    image: "/images/scenes/workman.jpg",
    alt: "A carpenter holding a wooden frame in his workshop",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageIntro
        title="News and guides"
        description="Launch news, new service areas and partner updates will appear here first. In the meantime, these short guides help you get the most from skilled services."
      />

      <section aria-label="Guides" className="container-x section-y">
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.title}>
              <article>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src={guide.image}
                    alt={guide.alt}
                    fill
                    sizes="(min-width: 768px) 32vw, 92vw"
                    quality={90}
                    className="object-cover object-[75%_50%]"
                  />
                </div>
                <p className="mt-5 text-base font-medium text-muted">{guide.audience}</p>
                <h2 className="mt-1 text-2xl sm:text-3xl">{guide.title}</h2>
                <p className="mt-3 text-lg leading-7 text-muted">{guide.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <ClosingBanner />
    </>
  );
}
