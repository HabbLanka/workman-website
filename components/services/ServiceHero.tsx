import { ArrowRight, Award, MapPin, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { PageIntro } from "@/components/common/PageIntro";

const trust = [
  { icon: Award, title: "Certified standards", text: "Vetted trade quality" },
  { icon: MapPin, title: "Island-wide reach", text: "Urban and regional" },
  { icon: ShieldCheck, title: "Direct accountability", text: "Transparent work" },
];

export function ServiceHero() {
  return (
    <PageIntro
      label="Our Services"
      title="Skilled hands."
      accent="Reliable solutions."
      description="From everyday home repairs to professional trade work, find the skills that make life easier with WorkMan."
      image="/images/home/discover-phone.jpg"
      position="50% 55%"
    >
      <ButtonLink href="#portfolio" size="lg">
        Browse services <ArrowRight aria-hidden strokeWidth={2} className="size-5" />
      </ButtonLink>
      <ul className="mt-10 grid gap-3 sm:grid-cols-3">
        {trust.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur"
          >
            <Icon aria-hidden strokeWidth={1.75} className="size-6 shrink-0 text-brand" />
            <p className="text-sm leading-5">
              <strong className="block text-white">{title}</strong>
              <span className="text-white/80">{text}</span>
            </p>
          </li>
        ))}
      </ul>
    </PageIntro>
  );
}
