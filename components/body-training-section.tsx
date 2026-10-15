import Link from 'next/link'

const bodyweightFocus = [
  {
    title: 'Foundational strength',
    text: 'Build control with push-ups, squats, lunges, planks, and progressions that meet your current level.',
  },
  {
    title: 'Mobility and control',
    text: 'Move through a full range of motion while improving balance, stability, posture, and body awareness.',
  },
  {
    title: 'Progressive skills',
    text: 'Work toward stronger holds, explosive movement, and advanced calisthenics skills one focused step at a time.',
  },
]

const sessionFlow = ['Warm up and mobility', 'Strength or skill focus', 'Conditioning finisher', 'Cool down and recovery']

export function BodyTrainingSection() {
  return (
    <section id="body-training" className="scroll-mt-24 border-y border-border/70 bg-card/35">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-16">
          <div>
            <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
              Body Training
            </p>
            <h2 className="mt-7 max-w-xl font-heading text-4xl font-black leading-[0.98] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Get stronger with nothing but your body.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Calisthenics-style training uses your own bodyweight to build real-world strength,
            coordination, mobility, and confidence. Every session is adapted to your ability and
            designed to help you move better in everyday life.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
          {bodyweightFocus.map((item, index) => (
            <article key={item.title} className="rounded-2xl border border-border bg-background/60 p-6 sm:p-8">
              <span className="font-heading text-sm font-bold text-primary">0{index + 1}</span>
              <h3 className="mt-8 font-heading text-xl font-bold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-8 rounded-3xl bg-secondary p-6 text-secondary-foreground sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">A typical session</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {sessionFlow.map((step, index) => (
                <div key={step} className="flex items-center gap-3 text-sm text-secondary-foreground/80">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  {step}
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 md:w-auto"
          >
            Build your bodyweight plan
          </Link>
        </div>
      </div>
    </section>
  )
}
export default BodyTrainingSection
