const certifiedIn = ['Master Trainer', 'Personal Trainer', 'Sports Nutritionist']
const programsFor = ['Beginners', 'Intermediates', 'Advanced', 'Youth', 'Seniors']

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
      <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
      {children}
    </p>
  )
}

function ExpertiseList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm font-medium text-foreground">
            <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function StorySection() {
  return (
    <section id="home" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
        <Eyebrow>Personalized Fitness for Central Florida</Eyebrow>

        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_420px] md:gap-10">
          <div>
            <h1 className="font-heading text-5xl font-black leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-8xl">
              My Story
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:mt-7">
              BounceBackFiTT LLC is built for people who want to reclaim their fitness without losing
              momentum to schedules, travel, or motivation. We bring the training to you.
            </p>
          </div>

          <div className="surface-glow overflow-hidden rounded-2xl border border-border">
            <iframe
              className="aspect-video w-full"
              src="https://www.youtube.com/embed/FJgxoo6D1Pk"
              title="BounceBackFiTT LLC training video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-[1fr_420px] md:gap-10">
          <div className="max-w-xl text-base leading-relaxed text-muted-foreground">
            <p>
              Hello, I&apos;m Frederick, owner of BounceBackFiTT LLC. People often ask why I chose
              this route. It&apos;s simple: most of us have been in a place where life moved us away
              from our health and fitness goals. When it&apos;s time to get back on track, we say
              &quot;I need to bounce back.&quot; I say &quot;BounceBackFiTT LLC&quot; &mdash; with the
              two T&apos;s representing the training and tension that help people move forward with
              confidence.
            </p>
          </div>

          <aside className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-foreground">Areas of Expertise</h2>
            <div className="mt-6 space-y-7">
              <ExpertiseList label="Certified In" items={certifiedIn} />
              <ExpertiseList label="Programs For" items={programsFor} />
            </div>
          </aside>
        </div>

        <div
          id="about"
          className="mt-10 grid scroll-mt-24 items-center gap-6 rounded-2xl border border-border bg-card p-6 sm:gap-8 sm:p-8 md:grid-cols-[260px_1fr] md:p-10"
        >
          <img
            src="/images/frederick.png"
            alt="Frederick, owner and Master Trainer at BounceBackFiTT LLC"
            className="mx-auto aspect-[3/4] w-full max-w-[260px] rounded-xl object-cover md:mx-0 md:max-w-none"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Founder
            </p>
            <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground">
              Master Trainer · Personal Trainer · Sports Nutritionist
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              I created BounceBackFiTT LLC because I believe fitness should be flexible, supportive, and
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
