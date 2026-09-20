export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 pb-6 pt-20 md:pt-28">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-8 max-w-3xl text-balance font-heading text-5xl font-black leading-[0.98] tracking-tight text-foreground md:text-7xl">
          {title}
        </h1>
        <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  )
}
