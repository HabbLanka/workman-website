import { Check, MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { services } from "@/lib/content";

/** Phone frame, cropped by the panel it stands in. Contents are illustrative. */
function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="relative mx-auto h-[430px] w-[300px] max-w-full sm:h-[480px] sm:w-[330px]">
      <div
        aria-hidden
        className="rise absolute inset-x-0 top-0 h-[calc(100%+6rem)] rounded-[3.4rem] bg-linear-to-br from-[#5a646e] via-black to-[#2a343c] p-[3px] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.5)]"
      >
        <div className="h-full rounded-[3.25rem] bg-black p-2.5">
          <div className="relative h-full overflow-hidden rounded-[2.7rem] bg-white px-4 pt-14 text-ink">
            <span className="absolute top-3 left-1/2 h-6 w-22 -translate-x-1/2 rounded-full bg-black" />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function Logo({ suffix }: { suffix?: string }) {
  return (
    <p className="flex items-center gap-2 text-base font-semibold tracking-tight">
      <Image src="/images/brand/mark.png" alt="" width={20} height={24} className="h-6 w-auto" />
      WorkMan{suffix && <span className="font-normal text-muted">{suffix}</span>}
    </p>
  );
}

export function CustomerScreen() {
  return (
    <Phone label="Preview of the WorkMan customer app: a grid of trades and the status of a booked job">
      <Logo />
      <p className="mt-4 text-2xl leading-7 font-medium tracking-[-0.035em]">What do you need help with?</p>
      <ul className="mt-4 grid grid-cols-3 gap-2">
        {services
          .filter(({ id }) => id !== "maintenance" && id !== "gardening")
          .map(({ id, short, image, tint }) => (
            <li key={id} className={`rounded-2xl pb-2 text-center text-sm font-medium ${tint}`}>
              <Image src={image} alt="" width={160} height={160} className="on-tint mx-auto h-auto w-14" />
              {short}
            </li>
          ))}
      </ul>
      <div className="mt-3 rounded-2xl bg-ink p-4 text-white">
        <p className="text-sm text-white/80">Your plumbing job</p>
        <p className="text-lg font-medium tracking-tight">Workman on the way</p>
        <div className="mt-3 grid grid-cols-4 gap-1">
          {[1, 1, 0, 0].map((on, i) => (
            <span key={i} className={`h-1.5 rounded-full ${on ? "bg-brand" : "bg-white/25"}`} />
          ))}
        </div>
      </div>
    </Phone>
  );
}

export function ProviderScreen() {
  return (
    <Phone label="Preview of the WorkMan Provider app: a new job request with accept and decline buttons, and job stages">
      <Logo suffix="Provider" />
      <p className="mt-4 text-2xl leading-7 font-medium tracking-[-0.035em]">New job request</p>
      <div className="mt-4 rounded-2xl bg-mist p-4">
        <p className="text-lg font-medium tracking-tight">Leaking kitchen tap</p>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin className="size-4" strokeWidth={1.75} /> Plumbing, in your service area
        </p>
        <div className="relative mt-3 h-24 overflow-hidden rounded-xl">
          <Image src="/images/scenes/plumbing.jpg" alt="" fill sizes="300px" className="object-cover" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center text-base font-medium">
          <span className="rounded-full bg-white py-2.5">Decline</span>
          <span className="rounded-full bg-brand py-2.5">Accept</span>
        </div>
      </div>
      <ul className="mt-3 space-y-2 text-base">
        {["Accepted", "On the way", "In progress"].map((stage, i) => (
          <li key={stage} className="flex items-center gap-3">
            <span className={`grid size-6 place-items-center rounded-full ${i ? "bg-mist" : "bg-brand"}`}>
              {!i && <Check className="size-4" strokeWidth={2} />}
            </span>
            {stage}
          </li>
        ))}
      </ul>
    </Phone>
  );
}
