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
        <Eyebrow>Meet the founder</Eyebrow>

        <div
          id="about"
          className="mt-8 grid scroll-mt-24 items-center gap-6 rounded-2xl border border-border bg-card p-6 sm:gap-8 sm:p-8 md:grid-cols-[260px_1fr] md:p-10"
        >
          <img
            src="/images/founder.webp"
            alt="Frederick, owner and Master Trainer at BounceBackFiTT LLC"
            className="mx-auto aspect-[9/16] w-full max-w-[280px] rounded-xl bg-muted object-contain object-center md:mx-0 md:max-w-none"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Frederick · Founder
            </p>
            <h1 className="mt-3 font-heading text-4xl font-black leading-[0.98] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              The person behind the bounce back.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Hello, I&apos;m Frederick, owner of BounceBackFiTT LLC. I created this business because I
              believe fitness should be flexible, supportive, and rooted in real accountability.
              Whether you&apos;re starting from zero, rebuilding after a setback, or preparing for
              performance, the goal is the same: build a healthier lifestyle that actually lasts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              I&apos;m a Master Trainer, Personal Trainer, and Sports Nutritionist, here to help you
              build confidence, strength, and momentum one practical step at a time.
            </p>
          </div>
        </div>

        <div className="mt-16 grid items-center gap-8 md:grid-cols-[1fr_420px] md:gap-10">
          <div>
            <Eyebrow>About the business</Eyebrow>
            <h2 className="mt-6 font-heading text-5xl font-black leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl">
              My Story
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              BounceBackFiTT LLC is built for people who want to reclaim their fitness without losing
              momentum to schedules, travel, or motivation. We bring the training to you.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
        People often ask why I chose this route. It&apos;s simple: most of us have been in a place
        where life moved us away from our health and fitness goals. When it&apos;s time to get back
        on track, we say &quot;I need to bounce back.&quot; This inspired my decision in the business name
        &quot;BounceBackFiTT LLC&quot; — with the two T&apos;s representing training and tension which is needed
        to move forward with confidence.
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

        <aside className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-foreground">Areas of Expertise</h2>
          <div className="mt-6 grid gap-7 sm:grid-cols-2">
            <ExpertiseList label="Certified In" items={certifiedIn} />
            <ExpertiseList label="Programs For" items={programsFor} />
          </div>
        </aside>
      </div>
    </section>
  )
}
