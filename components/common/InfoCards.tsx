import Image from "next/image";

export type InfoCard = { title: string; description: string; icon: string };

export function InfoCards({ items }: { items: InfoCard[] }) {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.title}
          className="reveal rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-lg"
        >
          <Image
            src={`/images/icons/${item.icon}.png`}
            alt=""
            width={45}
            height={42}
            className="h-[42px] w-[45px] object-contain"
          />
          <h3 className="mt-5 text-xl font-semibold text-heading">
            {item.title}
          </h3>
          <p className="mt-3 text-[15px] leading-6 text-muted">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
