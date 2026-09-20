const certifiedIn = ['Master Trainer', 'Personal Trainer', 'Sports Nutritionist']
const programsFor = ['Beginners', 'Intermediates', 'Advanced', 'Youth', 'Seniors']

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
      <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden="true" />
      {children}
    </p>
  )
}

export function StorySection() {
  return (
    <section id="home" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Eyebrow>Personalized Fitness for Central Florida</Eyebrow>

        <div className="grid items-start gap-8 md:grid-cols-[1fr_360px]">
          <div>
            <h1 className="font-heading text-5xl font-black tracking-tight text-foreground md:text-7xl">
              My Story
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              BounceBackFiTT is built for people who want to reclaim their fitness without losing
              momentum to schedules, travel, or motivation. We bring the training to you.
            </p>
          </div>

          <div className="flex aspect-video items-center justify-center rounded-lg border border-border bg-card">
            <span className="font-heading text-2xl font-bold text-muted-foreground">Video</span>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-[1fr_360px]">
          <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <p>
              Hello, I&apos;m Frederick, owner of BounceBackFiTTLLC. People often ask why I chose
              this route. It&apos;s simple: most of us have been in a place where life moved us away
              from our health and fitness goals. When it&apos;s time to get back on track, we say
              &quot;I need to bounce back.&quot; I say &quot;BounceBackFiTT&quot; &mdash; with the
              two T&apos;s representing the training and tension that help people move forward with
              confidence.
            </p>
          </div>

          <aside className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">Areas of Expertise</h2>

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Certified In
              </p>
              <ul className="mt-3 space-y-2">
                {certifiedIn.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="text-primary" aria-hidden="true">
                      &rsaquo;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Programs For
              </p>
              <ul className="mt-3 space-y-2">
                {programsFor.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="text-primary" aria-hidden="true">
                      &rsaquo;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div id="about" className="mt-12 scroll-mt-20 grid gap-6 rounded-lg border border-border bg-card p-6 md:grid-cols-[220px_1fr]">
          <img
            src="/images/frederick.png"
            alt="Frederick, owner and Master Trainer at BounceBackFiTT"
            className="h-full w-full rounded-lg object-cover"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Founder
            </p>
            <h3 className="mt-2 font-heading text-lg font-bold text-foreground">
              Master Trainer · Personal Trainer · Sports Nutritionist
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              I created BounceBackFiTT because I believe fitness should be flexible, supportive, and
              rooted in real accountability. Whether you&apos;re starting from zero, rebuilding
              after a setback, or preparing for performance, the goal is the same: build a healthier
              lifestyle that actually lasts.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
