'use server'

import { randomUUID } from 'node:crypto'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getQuickPlanForCheckout } from '@/lib/quick-plans'
import { stripe } from '@/lib/stripe'
import {
  ADULT_SHIRT_COLORS,
  COMBO_BUNDLES,
  DRAWSTRING_BAG_COLORS,
  HAT_COLORS,
  HOODIE_COLORS,
  KIDS_SHIRT_COLORS,
  PRODUCTS,
  TUMBLER_COLORS,
} from '@/lib/products'
import type { CartItem } from '@/components/cart-context'

const colorOptions: Record<string, { name: string }[]> = {
  'bouncebackfitt-tumbler-cup': TUMBLER_COLORS,
  'bouncebackfitt-snapback-hat': HAT_COLORS,
  'bouncebackfitt-kids-shirt': KIDS_SHIRT_COLORS,
  'bouncebackfitt-adult-shirt': ADULT_SHIRT_COLORS,
  'bouncebackfitt-hoodie': HOODIE_COLORS,
  'bouncebackfitt-drawstring-backpack': DRAWSTRING_BAG_COLORS,
}

export async function createTumblerCheckout(items: CartItem[]) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
    throw new Error('Invalid cart')
  }

  const quantityByProduct = new Map<string, number>()
  const safeItems = items.map((item) => {
    const product = PRODUCTS.find((entry) => entry.id === item.productId)
    const bundle = COMBO_BUNDLES.find((entry) => entry.id === item.productId)
    const quantityIsValid = Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 10

    if (!product || !quantityIsValid) throw new Error('Invalid cart item')

    const productsToCount = bundle?.includes.map((included) => included.productId) ?? [item.productId]
    for (const productId of productsToCount) {
      const aggregateQuantity = (quantityByProduct.get(productId) ?? 0) + item.quantity
      if (aggregateQuantity > 10) throw new Error('Cart quantity limit exceeded')
      quantityByProduct.set(productId, aggregateQuantity)
    }

    let description = product.description
    if (bundle) {
      const selections = item.variantSelections ?? []
      const validSelections = selections.length === bundle.includes.length && bundle.includes.every((included, index) => {
        const selection = selections[index]
        return selection?.productId === included.productId &&
          colorOptions[included.productId]?.some((option) => option.name === selection.color)
      })
      if (!validSelections) throw new Error('Invalid bundle selections')
      description = `${product.description} Selected options: ${selections.map(({ label, color }) => `${label}: ${color}`).join('; ')}.`
    } else {
      const validColor = colorOptions[item.productId]?.some((option) => option.name === item.color)
      if (!validColor || item.variantSelections?.length) throw new Error('Invalid product option')
      description = `${product.description} Color: ${item.color}.`
    }

    return { product, quantity: item.quantity, description }
  })

  const requestHeaders = await headers()
  const origin = requestHeaders.get('origin') ?? 'http://localhost:3000'
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    ui_mode: 'hosted_page',
    line_items: safeItems.map(({ product, quantity, description }) => ({
      price_data: {
        currency: 'usd',
        unit_amount: product.priceInCents,
        product_data: { name: product.name, description },
      },
      quantity,
    })),
    success_url: `${origin}/shop?success=true`,
    cancel_url: `${origin}/shop?canceled=true`,
  })

  if (!session.url) throw new Error('Unable to create checkout session')
  return session.url
}

export async function startQuickPlanCheckout(planSlug: string, _formData: FormData): Promise<void> {
  const planEntry = await getQuickPlanForCheckout(planSlug)
  if (!planEntry) throw new Error('This quick plan is not available for purchase')

  const requestHeaders = await headers()
  const host = requestHeaders.get('host')
  if (!host || !/^(localhost|127\.0\.0\.1)(:\d+)?$|^[a-z0-9.-]+(?::\d+)?$/i.test(host)) {
    throw new Error('Unable to determine checkout return address')
  }

  const requestOrigin = requestHeaders.get('origin')
  if (requestOrigin && new URL(requestOrigin).host.toLowerCase() !== host.toLowerCase()) {
    throw new Error('Invalid checkout request origin')
  }

  const origin = `${/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host) ? 'http' : 'https'}://${host}`
  const priceInCents = planEntry.plan.data.priceInCents
  if (!Number.isSafeInteger(priceInCents) || !priceInCents || priceInCents > 100_000) {
    throw new Error('Quick plan price is invalid')
  }

  const session = await stripe.checkout.sessions.create(
    {
      mode: 'payment',
      ui_mode: 'hosted_page',
      client_reference_id: `quick-plan:${planSlug}`,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: priceInCents,
            product_data: {
              name: planEntry.plan.data.title,
              description: planEntry.plan.data.description,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        productType: 'quick_plan',
        quickPlanSlug: planSlug,
        priceInCents: String(priceInCents),
      },
      payment_intent_data: {
        metadata: {
          productType: 'quick_plan',
          quickPlanSlug: planSlug,
        },
      },
      success_url: `${origin}/quick-plans/access?plan=${encodeURIComponent(planSlug)}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop#quick-plans`,
    },
    { idempotencyKey: randomUUID() },
  )

  if (!session.url) throw new Error('Unable to create quick-plan checkout')
  redirect(session.url)
}
