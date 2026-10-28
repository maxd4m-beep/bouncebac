const methods = [
  {
    title: 'Muscle Gain',
    text: 'Combining strength training with enough calories and protein is the foundation of muscle gain. We focus on progressive overload, recovery, and nutrition timing so you can build lean mass without sacrificing performance or sustainability.',
  },
  {
    title: 'Extreme',
    text: 'High-intensity training is not just about being hard — it\u2019s about being intentional. We use physically demanding exercises that push your limits, improve conditioning, and build resilience without ignoring recovery or safety.',
  },
  {
    title: 'Supersets',
    text: 'Supersets are a powerful resistance training technique where two or three exercises are performed back to back with minimal rest. This approach can increase density, efficiency, and metabolic demand while keeping workouts focused and intense.',
  },
  {
    title: 'Cardio',
    text: 'Cardio is not just about burning calories — it\u2019s about supporting the cardiovascular system, improving endurance, and enhancing recovery. We use exercises designed to benefit heart health, energy, and overall performance.',
  },
  {
    title: 'Burpee Training',
    text: 'Burpees build full-body strength, conditioning, coordination, and mental toughness in one efficient movement. Sessions scale the pace and variations to your fitness level while keeping technique and recovery at the center.',
  },
  {
    title: 'CrossFit',
    text: 'CrossFit-inspired training blends functional movements, strength work, and conditioning into focused workouts that challenge the whole body. Every session is adapted to your experience, goals, and safe movement quality.',
  },
]

const nutritionIncludes = [
  'Understanding what to eat, when to eat, and how to maintain healthy habits',
  'Sport-specific nutrition guidance for athletes and performance clients',
  'A focus on hydration, recovery, and sustainable daily nutrition',
]

export function MethodsSection() {
  return (
    <section id="services" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          <span className="inline-block h-px w-6 bg-primary" aria-hidden="true" />
          Training and Nutrition
        </p>

        <h2 className="mt-8 font-heading text-4xl font-black tracking-tight text-foreground md:text-6xl">
          My Methods
        </h2>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
          {methods.map((method) => (
            <div
              key={method.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
            >
              <h3 className="font-heading text-xl font-bold text-foreground">{method.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{method.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 sm:mt-24 md:grid-cols-[1fr_380px] md:gap-10">
          <div>
            <h3 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Certified Sports Nutritionist
            </h3>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Fitness training nutrition includes eating a healthy, balanced diet with enough
                carbohydrates, protein, and healthy fats. Most importantly, it means staying
                properly hydrated. It begins with understanding what you need to eat, when to eat,
                and how to maintain your eating habits for the long haul.
              </p>
              <p>
                For athletes, I teach the basics of sports nutrition and provide a sport-specific
                nutrition guide to optimize performance. The goal is simple: fuel your body so you
                can recover faster, perform better, and support your goals with confidence.
              </p>
              <p>
                Why nutrition is important? The goal is to ensure you are well-hydrated,
                well-fueled, and well-nourished. If you take care of those three factors, you give
                yourself a serious edge &mdash; improving your ability to gain strength, muscle, and
                endurance, recover faster, heal more quickly from injuries, and perform your best
                when it matters most.
              </p>
            </div>
          </div>

          <div className="surface-glow h-fit rounded-2xl border border-border p-6 sm:p-8">
            <h3 className="font-heading text-lg font-bold text-foreground">
              Nutrition coaching that supports performance
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Good nutrition is not a restriction &mdash; it&apos;s a strategy. We focus on habits
              that support energy, recovery, and long-term progress instead of quick fixes or fad
              diets.
            </p>
            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              What nutrition coaching includes
            </p>
            <ul className="mt-4 space-y-3.5">
              {nutritionIncludes.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span
                    className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
