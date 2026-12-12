import type { Metadata } from 'next'
import Link from 'next/link'
import { verifyQuickPlanPurchase } from '@/lib/quick-plans'

export const metadata: Metadata = {
  title: 'Your Quick Plan — BounceBackFiTT LLC',
  robots: { index: false, follow: false },
}

type PageProps = {
  searchParams: Promise<{ plan?: string | string[]; session_id?: string | string[] }>
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function QuickPlanAccessPage({ searchParams }: PageProps) {
  const query = await searchParams
  const planSlug = firstValue(query.plan)
  const sessionId = firstValue(query.session_id)
  const purchase = planSlug && sessionId
    ? await verifyQuickPlanPurchase(sessionId, planSlug)
    : null

  if (!purchase || !planSlug || !sessionId) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-28">
        <div className="rounded-3xl border border-border bg-card p-7 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Quick Plans</p>
          <h1 className="mt-3 font-heading text-3xl font-black text-foreground">We couldn&apos;t verify this purchase</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Plan access is only available after Stripe confirms payment. If you just paid, return to your Stripe confirmation link or contact us for help.</p>
          <Link href="/shop#quick-plans" className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">Back to Quick Plans</Link>
        </div>
      </section>
    )
  }

  const viewUrl = `/api/quick-plans/${encodeURIComponent(planSlug)}/download?session_id=${encodeURIComponent(sessionId)}`
  const downloadUrl = `${viewUrl}&download=1`

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Payment confirmed · Quick Plan unlocked</p>
          <h1 className="mt-2 font-heading text-3xl font-black leading-tight text-foreground sm:text-4xl">{purchase.plan.data.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">Ready-made, non-customized PDF · {purchase.plan.data.duration}</p>
        </div>
        <a href={downloadUrl} className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">Download PDF</a>
      </div>
      <iframe
        title={`${purchase.plan.data.title} PDF`}
        src={viewUrl}
        className="h-[75vh] min-h-[600px] w-full rounded-2xl border border-border bg-card"
      />
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">This is a ready-made plan, not customized coaching or individualized medical or nutrition advice.</p>
    </section>
  )
}
