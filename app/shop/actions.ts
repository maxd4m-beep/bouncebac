'use server'

import { headers } from 'next/headers'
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
  'bouncebackfitt-adult-shirt-front-only': ADULT_SHIRT_COLORS,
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
