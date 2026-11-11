'use server'

import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe'
import { ADULT_SHIRT_COLORS, DRAWSTRING_BAG_COLORS, HAT_COLORS, HOODIE_COLORS, KIDS_SHIRT_COLORS, PRODUCTS, TUMBLER_COLORS } from '@/lib/products'
import type { CartItem } from '@/components/cart-context'

export async function createTumblerCheckout(items: CartItem[]) {
  const safeItems = items.map((item) => {
    const product = PRODUCTS.find((entry) => entry.id === item.productId)
    const colors = item.productId === 'bouncebackfitt-snapback-hat' ? HAT_COLORS : item.productId === 'bouncebackfitt-kids-shirt' ? KIDS_SHIRT_COLORS : item.productId === 'bouncebackfitt-adult-shirt' ? ADULT_SHIRT_COLORS : item.productId === 'bouncebackfitt-hoodie' ? HOODIE_COLORS : item.productId === 'bouncebackfitt-drawstring-backpack' ? DRAWSTRING_BAG_COLORS : TUMBLER_COLORS
    return {
      product,
      color: colors.find((color) => color.name === item.color),
      quantity: Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 10 ? item.quantity : 0,
    }
  }).filter((item) => item.product && item.color && item.quantity)

  if (!safeItems.length || safeItems.length > TUMBLER_COLORS.length + HAT_COLORS.length) {
    throw new Error('Invalid cart')
  }

  const requestHeaders = await headers()
  const origin = requestHeaders.get('origin') ?? 'http://localhost:3000'
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    ui_mode: 'hosted_page',
    line_items: safeItems.map(({ product, color, quantity }) => ({
      price_data: {
        currency: 'usd',
        unit_amount: product!.priceInCents,
        product_data: {
          name: `${product!.name} — ${color!.name}`,
          description: product!.description,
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
