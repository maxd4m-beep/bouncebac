import Link from 'next/link'

const meansForYou = [
  'Train at home, outdoors, or in a private setting that works for you',
  'Flexible scheduling designed to fit around work, family, and travel',
  'A free initial consultation to align goals, expectations, and next steps',
]

const mobileBullets = [
  'Flexible scheduling throughout Metro Atlanta and North Georgia',
  'Programs tailored to beginners, athletes, seniors, and advanced clients',
  'Free initial consultation to align goals and expectations',
]

function Bullet() {
  return (
    <span
      className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-primary"
      aria-hidden="true"
    />
  )
}

export function FlexibleSection() {
  return (
    <section className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
          Flexible Training for Real Lives
        </p>

        <h2 className="mt-8 max-w-2xl text-pretty font-heading text-4xl font-black leading-[1.12] tracking-[-0.02em] text-foreground md:text-6xl md:leading-[1.08]">
          Can&apos;t commit to a gym or travel to a set location? No problem.
        </h2>

        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-[1fr_380px]">
          <div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              To better serve every client, I travel to the location of your choice and work around
              your schedule. That means no gym memberships, no commute, and no rigid studio hours. I
              serve Metro Atlanta to North Georgia and am open to discussing options beyond
              those areas. Your first consultation is free, so you can understand the approach
              before committing to anything.
            </p>

            <h3 className="mt-10 font-heading text-base font-bold text-foreground">
              What that means for you
            </h3>
            <ul className="mt-5 space-y-3.5">
              {meansForYou.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
                  <Bullet />
                  {item}
                </li>
              ))}
            </ul>

            <figure className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <blockquote className="font-heading text-xl font-bold leading-snug text-foreground">
                &quot;There is no space in between what you want to happen &amp; what you have to do
                to make it happen.&quot;
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-primary">
                &mdash; Fred @ BounceBackFiTT LLC
              </figcaption>
              <p className="mt-6 border-t border-border pt-6 text-base leading-relaxed text-muted-foreground">
                Fitness is not just about the workout. It&apos;s about the habits, the
                accountability, and the daily decisions that make progress feel sustainable.
                That&apos;s where coaching comes in.
              </p>
            </figure>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-secondary p-6 text-secondary-foreground sm:p-8">
              <h3 className="font-heading text-lg font-bold">
                BounceBackFiTT LLC is a Mobile Business!
              </h3>
              <p className="mt-4 text-base leading-relaxed text-secondary-foreground/70">
                That means I meet you where you are, adapt to your schedule, and build programs that
                fit your life instead of forcing you into someone else&apos;s system.
              </p>
              <ul className="mt-6 space-y-3.5">
                {mobileBullets.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-secondary-foreground/80"
                  >
                    <span
                      className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-glow rounded-2xl border border-border p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-foreground">
                Are you ready for changes?
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                If you&apos;re tired of starting over, tired of feeling stuck, or tired of training
                alone without direction, let&apos;s build a plan that actually works for you.
              </p>
              <Link
                href="/contact"
                className="poppy-button mt-6 flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Make it happen
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
