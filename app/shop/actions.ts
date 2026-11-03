'use server'

import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe'
import { PRODUCTS, TUMBLER_COLORS } from '@/lib/products'

export async function createTumblerCheckout(color: string, quantity: number) {
  const product = PRODUCTS[0]
  const selectedColor = TUMBLER_COLORS.find((item) => item.name === color)
  const safeQuantity = Number.isInteger(quantity) && quantity > 0 && quantity <= 10 ? quantity : 0

  if (!selectedColor || !safeQuantity) {
    throw new Error('Invalid tumbler selection')
  }

  const requestHeaders = await headers()
  const origin = requestHeaders.get('origin') ?? 'http://localhost:3000'
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    ui_mode: 'hosted_page',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: product.priceInCents,
          product_data: {
            name: `${product.name} — ${selectedColor.name}`,
            description: product.description,
          },
        },
        quantity: safeQuantity,
      },
    ],
    success_url: `${origin}/shop?success=true`,
    cancel_url: `${origin}/shop?canceled=true`,
  })

  if (!session.url) throw new Error('Unable to create checkout session')
  return session.url
}
