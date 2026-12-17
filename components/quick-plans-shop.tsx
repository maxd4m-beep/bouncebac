import Link from 'next/link'
import { ArrowUpRight, Check, ChevronDown, LockKeyhole } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { startQuickPlanCheckout } from '@/app/shop/actions'
import { getQuickPlansForCatalog } from '@/lib/quick-plans'

type QuickPlanEntry = Awaited<ReturnType<typeof getQuickPlansForCatalog>>[number]

function formatPrice(priceInCents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(priceInCents / 100)
}

function QuickPlanCard({ entry }: { entry: QuickPlanEntry }) {
  const priceInCents = entry.data.priceInCents
  if (!priceInCents || !Number.isSafeInteger(priceInCents)) return null

  const categoryLabel = entry.data.category === 'meal-plan'
    ? 'Meal plan'
    : entry.data.category === 'calisthenics'
      ? 'Calisthenics'
      : 'Weight training'

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">{categoryLabel} · Ready-made</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-secondary-foreground">{entry.data.duration}</span>
      </div>
      <h4 className="mt-4 font-heading text-lg font-bold leading-snug text-foreground">{entry.data.title}</h4>
      {entry.data.calorieTarget && <p className="mt-2 text-sm font-semibold text-foreground">{entry.data.calorieTarget}</p>}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{entry.data.description}</p>
      <ul className="mt-4 flex flex-col gap-2">
        {entry.data.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
            <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-4">
        <p className="font-heading text-2xl font-black text-foreground">{formatPrice(priceInCents)}</p>
        <form action={startQuickPlanCheckout.bind(null, entry.slug)} className="mt-3">
          <Button type="submit" size="lg" aria-label={`Buy ${entry.data.title} for ${formatPrice(priceInCents)} and unlock PDF`} className="h-11 w-full rounded-full">
            <LockKeyhole data-icon="inline-start" /> Buy &amp; unlock PDF
          </Button>
        </form>
        <p className="mt-2 text-center text-xs text-muted-foreground">Secure one-time checkout</p>
      </div>
    </article>
  )
}

export async function QuickPlansShop() {
  const plans = await getQuickPlansForCatalog()
  const mealPlans = plans.filter(({ data }) => data.category === 'meal-plan' && data.status === 'published')
  const weightTrainingPlans = plans.filter(({ data }) => data.category === 'weight-training' && data.status === 'published')
  const calisthenicsPlans = plans.filter(({ data }) => data.category === 'calisthenics' && data.status === 'published')

  return (
    <section id="quick-plans" aria-labelledby="quick-plans-heading" className="mt-20 scroll-mt-28 border-t border-border pt-16 md:mt-28 md:pt-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Ready-made programs</p>
        <h2 id="quick-plans-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Quick Plans</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">Choose a ready-made plan, pay once, then view or download the full PDF. These fixed plans are not customized to your goals, schedule, health history, or food preferences.</p>
      </div>

      <div className="mt-8 grid gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:grid-cols-2 sm:p-6">
        <div>
          <p className="text-sm font-bold text-foreground">Quick Plan · Ready-made</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A fixed PDF program for a one-time $60 purchase. No personal changes or ongoing coaching are included.</p>
        </div>
        <div>
          <p className="text-sm font-bold text-foreground">Custom coaching · Built around you</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">For a plan tailored to your goals and circumstances, explore <Link href="#training" className="font-semibold text-primary underline underline-offset-4">personalized training and nutrition</Link>.</p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        <details className="group rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Meal Plans</span>
              <span className="font-heading text-lg font-bold text-foreground">Four-week whole-food plans</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
              <span>{mealPlans.length} plans · $60 each</span>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-border p-4 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {mealPlans.map((entry) => <QuickPlanCard key={entry.slug} entry={entry} />)}
            </div>
          </div>
        </details>

        <details className="group rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Weight Training</span>
              <span className="font-heading text-lg font-bold text-foreground">Ready-made strength programs</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
              <span>{weightTrainingPlans.length} plans · $60 each</span>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-border p-4 sm:p-6">
            {weightTrainingPlans.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {weightTrainingPlans.map((entry) => <QuickPlanCard key={entry.slug} entry={entry} />)}
              </div>
            ) : (
              <p className="rounded-2xl border border-border bg-card/60 p-5 text-sm text-muted-foreground">Weight-training Quick Plans are coming soon.</p>
            )}
          </div>
        </details>

        <details className="group rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Calisthenics</span>
              <span className="font-heading text-lg font-bold text-foreground">30-day bodyweight challenges</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
              <span>{calisthenicsPlans.length} plans · $60 each</span>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-border p-4 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {calisthenicsPlans.map((entry) => <QuickPlanCard key={entry.slug} entry={entry} />)}
            </div>
          </div>
        </details>
      </div>

      <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
        Quick Plans are general, ready-made templates—not individualized medical, nutrition, or training advice. Review each plan&apos;s guidance and consult a qualified professional about personal health needs.
      </p>
    </section>
  )
}
