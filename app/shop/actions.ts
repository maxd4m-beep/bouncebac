'use server'

import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe'
import { PRODUCTS, TUMBLER_COLORS } from '@/lib/products'

interface CartItem {
  color: string
  quantity: number
}

export async function createTumblerCheckout(items: CartItem[]) {
  const product = PRODUCTS[0]
  const safeItems = items
    .map((item) => ({
      color: TUMBLER_COLORS.find((color) => color.name === item.color),
      quantity: Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 10 ? item.quantity : 0,
    }))
    .filter((item) => item.color && item.quantity)

  if (!safeItems.length || safeItems.length > TUMBLER_COLORS.length) {
    throw new Error('Invalid cart')
  }

  const requestHeaders = await headers()
  const origin = requestHeaders.get('origin') ?? 'http://localhost:3000'
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    ui_mode: 'hosted_page',
    line_items: safeItems.map(({ color, quantity }) => ({
      price_data: {
        currency: 'usd',
        unit_amount: product.priceInCents,
        product_data: {
          name: `${product.name} — ${color!.name}`,
          description: product.description,
        },
      },
      quantity,
    })),
    success_url: `${origin}/shop?success=true`,
    cancel_url: `${origin}/shop?canceled=true`,
  })

  if (!session.url) throw new Error('Unable to create checkout session')
  return session.url
}
