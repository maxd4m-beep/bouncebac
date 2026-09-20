const pillars = [
  { title: 'Discipline', text: 'Showing up consistently even when motivation is low' },
  { title: 'Dedication', text: 'Committing to the process and trusting the plan' },
  { title: 'Drive', text: 'Pushing through discomfort and staying focused on the outcome' },
  {
    title: 'Consistency',
    text: 'Turning healthy habits into the default instead of the exception',
  },
]

export function ResultsSection() {
  return (
    <section className="border-b border-border bg-black">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Accountability and Results
        </p>

        <h2 className="font-heading text-4xl font-black tracking-tight text-foreground md:text-6xl">
          100% Results Guaranteed
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_340px]">
          <div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              What has become a cornerstone of success throughout my journey are four words:
              discipline, dedication, drive, and consistency. These attributes are not just nice to
              have &mdash; they are the foundation of a daily healthy lifestyle and the only
              reliable way to hold yourself accountable to your fitness goals.
            </p>

            <h3 className="mt-8 text-sm font-semibold text-foreground">
              The four pillars of progress
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-lg border border-border bg-card p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                    {pillar.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-border p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                A guarantee is not a magic promise. It&apos;s a commitment to coaching,
                accountability, and a clear plan. If you show up, do the work, and stay consistent,
                the results will follow. That&apos;s what BounceBackFiTT is built on.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-base font-bold text-foreground">
                Workout Inspirations
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                When I was younger, I was inspired by athletes who were muscular, athletic, and in
                incredible shape. I started with push-ups, squats, sit-ups, and jogging, and over
                time I developed a passion for health, fitness, and helping others achieve their
                goals. The goal is not just to move &mdash; it&apos;s to build a prosperous journey
                toward better health, better performance, and a stronger sense of self.
              </p>
            </div>

            <div className="rounded-lg bg-primary p-6 text-primary-foreground">
              <h3 className="font-heading text-base font-bold">
                So let&apos;s embark on a prosperous journey.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
                Whether you&apos;re rebuilding after a setback, preparing for performance, or simply
                looking for a more sustainable way to live, the first step is the same: start with a
                clear plan, a supportive coach, and the discipline to see it through.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
