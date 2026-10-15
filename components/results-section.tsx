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
    <section className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="rounded-3xl border border-border bg-card/60 px-5 py-14 sm:px-6 sm:py-20 md:px-14 md:py-28">
          <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
            Accountability and Results
          </p>

          <h2 className="mt-8 font-heading text-4xl font-black tracking-tight text-foreground md:text-6xl">
            100% Results Guaranteed
          </h2>

          <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-[1fr_380px]">
            <div>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                What has become a cornerstone of success throughout my journey are four words:
                discipline, dedication, drive, and consistency. These attributes are not just nice
                to have &mdash; they are the foundation of a daily healthy lifestyle and the only
                reliable way to hold yourself accountable to your fitness goals.
              </p>

              <h3 className="mt-10 font-heading text-base font-bold text-foreground">
                The four pillars of progress
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-border bg-background/60 p-6"
                  >
                    <p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-primary">
                      {pillar.title}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-dashed border-border p-6">
                <p className="text-base leading-relaxed text-muted-foreground">
                  A guarantee is not a magic promise. It&apos;s a commitment to coaching,
                  accountability, and a clear plan. If you show up, do the work, and stay
                  consistent, the results will follow. That&apos;s what BounceBackFiTT LLC is built on.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-background/60 p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Workout Inspirations
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  When I was younger, I was inspired by athletes who were muscular, athletic, and in
                  incredible shape. I started with push-ups, squats, sit-ups, and jogging, and over
                  time I developed a passion for health, fitness, and helping others achieve their
                  goals. The goal is not just to move &mdash; it&apos;s to build a prosperous
                  journey toward better health, better performance, and a stronger sense of self.
                </p>
              </div>

              <div className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
                <h3 className="font-heading text-lg font-bold">
                  So let&apos;s embark on a prosperous journey.
                </h3>
                <p className="mt-4 text-base leading-relaxed text-primary-foreground/85">
                  Whether you&apos;re rebuilding after a setback, preparing for performance, or
                  simply looking for a more sustainable way to live, the first step is the same:
                  start with a clear plan, a supportive coach, and the discipline to see it through.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
