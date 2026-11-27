import { HeroSlider } from "./HeroSlider";

export function Hero() {
  return (
    <section className="bg-radial from-brand/8 to-transparent to-70%">
      <h1 className="sr-only">
        Sri Lanka&apos;s On-Demand Skilled Services Platform
      </h1>
      <HeroSlider />
    </section>
  );
}
