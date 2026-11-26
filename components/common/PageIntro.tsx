export function PageIntro({
  label,
  title,
  accent,
  description,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <section className="container-x pt-6 sm:pt-12">
      <div className="rounded-lg bg-surface px-5 py-12 text-center shadow-[0_0_18px_rgb(15_23_42/0.07)] sm:px-10 sm:py-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-brand bg-brand/5 px-3 py-1.5 text-[11px] font-bold tracking-wide text-navy uppercase">
          <span aria-hidden className="size-2 rounded-full bg-brand" />
          {label}
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.12] font-extrabold tracking-tight text-balance text-heading sm:text-5xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="block text-brand">{accent}</span>
            </>
          )}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ink sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
