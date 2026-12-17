import 'server-only'

import { cms } from '@/lib/cms'
import { stripe } from '@/lib/stripe'

export const QUICK_PLAN_FILES = {
  'meal-plan-2000-calorie': 'meal-plan-2000-calorie.pdf',
  'meal-plan-2500-calorie': 'meal-plan-2500-calorie.pdf',
  'meal-plan-3000-calorie': 'meal-plan-3000-calorie.pdf',
  'meal-plan-3500-calorie': 'meal-plan-3500-calorie.pdf',
  'weight-training-plan': 'quick-plan-intensive-push-pull-legs.pdf',
  'weighted-body-part-split': 'quick-plan-weighted-body-part-split.pdf',
  'weighted-full-body-strength': 'quick-plan-weighted-full-body.pdf',
  'intense-weighted-full-body-strength': 'quick-plan-intense-weighted-full-body.pdf',
  '30-day-burpee-challenge': '30-day-burpee-challenge.pdf',
  '30-day-advanced-burpee-challenge': '30-day-advanced-burpee-challenge.pdf',
  '30-day-full-body-calisthenics': '30-day-full-body-calisthenics.pdf',
  '30-day-intense-full-body-calisthenics': '30-day-intense-full-body-calisthenics.pdf',
  '30-day-advanced-pushup-routine': '30-day-advanced-pushup-routine.pdf',
  '30-day-pushup-routine': '30-day-pushup-routine.pdf',
} as const

type PurchasableQuickPlanSlug = keyof typeof QUICK_PLAN_FILES

export async function getQuickPlansForCatalog() {
  const entries = await cms.getEntries('quickPlans')
  return entries
    .filter(({ data }) => data.status !== 'draft')
    .sort((left, right) => left.data.sortOrder - right.data.sortOrder)
}

export async function getQuickPlanForCheckout(slug: string) {
  const fileName = QUICK_PLAN_FILES[slug as PurchasableQuickPlanSlug]
  if (!fileName) return null

  const plan = await cms.getEntry('quickPlans', slug as PurchasableQuickPlanSlug)
  if (
    !plan ||
    plan.data.status !== 'published' ||
    !Number.isSafeInteger(plan.data.priceInCents) ||
    !plan.data.priceInCents ||
    plan.data.priceInCents > 100_000
  ) {
    return null
  }

  return { plan, fileName }
}

export async function verifyQuickPlanPurchase(sessionId: string | null, slug: string) {
  const fileName = QUICK_PLAN_FILES[slug as PurchasableQuickPlanSlug]
  if (!fileName || !sessionId || sessionId.length > 255 || !sessionId.startsWith('cs_')) return null

  try {
    const plan = await cms.getEntry('quickPlans', slug as PurchasableQuickPlanSlug)
    if (!plan) return null

    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ['line_items'] })
    const paidAmount = Number(session.metadata?.priceInCents)
    const lineItems = session.line_items?.data ?? []
    const lineItem = lineItems[0]

    if (
      session.mode !== 'payment' ||
      session.status !== 'complete' ||
      session.payment_status !== 'paid' ||
      session.currency !== 'usd' ||
      session.metadata?.productType !== 'quick_plan' ||
      session.metadata?.quickPlanSlug !== slug ||
      !Number.isSafeInteger(paidAmount) ||
      paidAmount <= 0 ||
      session.amount_total !== paidAmount ||
      lineItems.length !== 1 ||
      lineItem?.quantity !== 1 ||
      lineItem.amount_total !== paidAmount
    ) {
      return null
    }

    return { plan, fileName }
  } catch {
    return null
  }
}
