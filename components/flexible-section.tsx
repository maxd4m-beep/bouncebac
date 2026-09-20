const meansForYou = [
  'Train at home, outdoors, or in a private setting that works for you',
  'Flexible scheduling designed to fit around work, family, and travel',
  'A free initial consultation to align goals, expectations, and next steps',
]

const mobileBullets = [
  'Flexible scheduling across Central Florida',
  'Programs tailored to beginners, athletes, seniors, and advanced clients',
  'Free initial consultation to align goals and expectations',
]

function RedBullet() {
  return <span className="mt-1 text-primary" aria-hidden="true">&rsaquo;</span>
}

export function FlexibleSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Flexible Training for Real Lives
        </p>

        <h2 className="max-w-2xl text-balance font-heading text-4xl font-black leading-[1.05] tracking-tight text-foreground md:text-6xl">
          Can&apos;t commit to a gym or travel to a set location? No problem.
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_340px]">
          <div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              To better serve every client, I travel to the location of your choice and work around
              your schedule. That means no gym memberships, no commute, and no rigid studio hours. I
              cover the Central Florida region and am open to discussing options for clients outside
              my immediate area. Your first consultation is free, so you can understand the approach
              before committing to anything.
            </p>

            <h3 className="mt-8 text-sm font-semibold text-foreground">What that means for you</h3>
            <ul className="mt-4 space-y-3">
              {meansForYou.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                  <RedBullet />
                  {item}
                </li>
              ))}
            </ul>

            <figure className="mt-8 rounded-lg border border-border bg-black p-6">
              <blockquote className="font-heading text-lg font-bold text-foreground">
                &quot;There is no space in between what you want to happen &amp; what you have to do
                to make it happen.&quot;
              </blockquote>
              <figcaption className="mt-2 text-xs font-semibold text-primary">
                &mdash; Fred @ BounceBackFiTTLLC
              </figcaption>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                Fitness is not just about the workout. It&apos;s about the habits, the
                accountability, and the daily decisions that make progress feel sustainable.
                That&apos;s where coaching comes in.
              </p>
            </figure>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg bg-secondary-foreground p-6 text-background">
              <h3 className="font-heading text-lg font-bold">
                BounceBackFiTTLLC is a Mobile Business!
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-background/70">
                That means I meet you where you are, adapt to your schedule, and build programs that
                fit your life instead of forcing you into someone else&apos;s system.
              </p>
              <ul className="mt-5 space-y-3">
                {mobileBullets.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-background/80">
                    <span className="mt-1 text-primary" aria-hidden="true">&rsaquo;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-base font-bold text-foreground">
                Are you ready for changes?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                If you&apos;re tired of starting over, tired of feeling stuck, or tired of training
                alone without direction, let&apos;s build a plan that actually works for you.
              </p>
              <a
                href="#contact"
                className="mt-5 flex h-10 w-full items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Make it happen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
