import { MapPin } from "lucide-react";
import { Suspense } from "react";
import { PageIntro } from "@/components/common/PageIntro";
import {
  ContactForm,
  PrefilledContactForm,
} from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Contact WorkMan about skilled services, becoming a service provider or general inquiries.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Let’s Talk About"
        accent="What You Need."
        description="Ask about a service, join as a service provider, or send us a general inquiry."
      />
      <div
        id="inquiry"
        className="container-x grid gap-8 py-14 lg:grid-cols-[2fr_3fr]"
      >
        <section
          aria-labelledby="office-heading"
          className="rounded-[20px] bg-navy p-7 text-white sm:p-9"
        >
          <h2 id="office-heading" className="text-2xl font-bold">
            Our Office
          </h2>
          <address className="mt-6 flex gap-3 leading-7 text-white/85 not-italic">
            <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
            {site.address}
          </address>
          {site.contactEmail && (
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-5 block text-brand underline"
            >
              {site.contactEmail}
            </a>
          )}
          <div className="mt-8">
            <SocialLinks />
          </div>
        </section>
        <section
          aria-labelledby="inquiry-heading"
          className="rounded-[20px] bg-surface p-6 sm:p-9"
        >
          <h2 id="inquiry-heading" className="mb-6 text-2xl font-bold text-heading">
            Send an Inquiry
          </h2>
          <Suspense fallback={<ContactForm />}>
            <PrefilledContactForm />
          </Suspense>
        </section>
      </div>
    </>
  );
}
