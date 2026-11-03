'use client'

import { useState, useTransition } from 'react'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { TUMBLER_COLORS } from '@/lib/products'
import { createTumblerCheckout } from '@/app/shop/actions'

export function TumblerShop() {
  const [selectedColor, setSelectedColor] = useState(TUMBLER_COLORS[0])
  const [quantity, setQuantity] = useState(1)
  const [cart, setCart] = useState<{ color: string; quantity: number }[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartCount * 25

  function addToCart() {
    setCart((items) => {
      const existing = items.find((item) => item.color === selectedColor.name)
      if (existing) return items.map((item) => item.color === selectedColor.name ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item)
      return [...items, { color: selectedColor.name, quantity }]
    })
    setIsCartOpen(true)
  }

  function checkout() {
    startTransition(async () => {
      const url = await createTumblerCheckout(cart)
      window.location.assign(url)
    })
  }

  return (
    <>
      <div className="fixed right-4 top-24 z-40 sm:right-6" aria-live="polite">
        <button type="button" onClick={() => setIsCartOpen((open) => !open)} aria-expanded={isCartOpen} aria-label={`Open cart with ${cartCount} items`} className="poppy-button inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-bold text-foreground shadow-lg">
          <ShoppingBag className="size-4 text-primary" />
          <span className="hidden sm:inline">Cart</span>
          <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">{cartCount}</span>
        </button>
        {isCartOpen && (
          <div className="absolute right-0 mt-3 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-heading text-base font-bold text-foreground">Your cart</h3>
              <span className="text-sm font-bold text-foreground">${cartTotal.toFixed(2)}</span>
            </div>
            {cart.length === 0 ? (
              <p className="py-4 text-sm text-muted-foreground">Your cart is empty.</p>
            ) : (
              <div className="space-y-3 pt-3">
                {cart.map((item) => (
                  <div key={item.color} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-foreground">{item.color} tumbler <span className="text-muted-foreground">× {item.quantity}</span></span>
                    <button type="button" onClick={() => setCart((items) => items.filter((cartItem) => cartItem.color !== item.color))} className="text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-primary hover:underline">Remove</button>
                  </div>
                ))}
                <button type="button" onClick={checkout} disabled={isPending} className="poppy-button mt-2 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground disabled:cursor-wait disabled:opacity-70">
                  {isPending ? 'Opening checkout…' : `Checkout · $${cartTotal.toFixed(2)}`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      <section className="mt-20 border-t border-border pt-16 md:mt-28 md:pt-20" aria-labelledby="tumbler-cups-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">BounceBackFiTT LLC merch</p>
        <h2 id="tumbler-cups-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          Tumbler Cups
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Pick a color, grab your cup, and carry the BounceBackFiTT LLC mindset with you.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] md:items-center md:gap-12">
        <div className="group relative overflow-hidden rounded-2xl bg-secondary/40 p-6 sm:p-10">
          <img
            src={selectedColor.image}
            alt={`${selectedColor.name} BounceBackFiTT LLC tumbler cup`}
            className="mx-auto aspect-[4/5] max-h-[520px] w-full object-contain transition-all duration-500 group-hover:scale-105"
          />
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
            {selectedColor.name}
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Available now</p>
          <h3 className="mt-2 font-heading text-2xl font-black text-foreground">BounceBackFiTT LLC Tumbler Cup</h3>
          <p className="mt-4 text-3xl font-black text-foreground">$25.00 <span className="text-sm font-medium text-muted-foreground">each</span></p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Insulated, handled, and finished with the BounceBackFiTT LLC logo.</p>

          <div className="mt-7">
            <p className="text-sm font-semibold text-foreground">Color: <span className="font-normal text-muted-foreground">{selectedColor.name}</span></p>
            <div className="mt-3 grid grid-cols-6 gap-2" aria-label="Choose tumbler color">
              {TUMBLER_COLORS.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Choose ${color.name}`}
                  aria-pressed={selectedColor.name === color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`aspect-square overflow-hidden rounded-lg border-2 bg-secondary/50 p-0.5 transition-all hover:-translate-y-1 hover:border-primary ${selectedColor.name === color.name ? 'border-primary ring-2 ring-primary/25' : 'border-border'}`}
                >
                  <img src={color.image} alt="" className="size-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between rounded-full border border-border px-2 py-1.5">
            <span className="pl-3 text-sm font-medium text-muted-foreground">Quantity</span>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="rounded-full p-2 text-foreground transition-colors hover:bg-secondary disabled:opacity-40"><Minus className="size-4" /></button>
              <span className="min-w-4 text-center text-sm font-bold text-foreground">{quantity}</span>
              <button type="button" aria-label="Increase quantity" disabled={quantity === 10} onClick={() => setQuantity((value) => Math.min(10, value + 1))} className="rounded-full p-2 text-foreground transition-colors hover:bg-secondary disabled:opacity-40"><Plus className="size-4" /></button>
            </div>
          </div>

          <button type="button" onClick={addToCart} className="poppy-button mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground">
            <ShoppingBag className="size-4" />
            Add to cart
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">$25 each · secure checkout powered by Stripe</p>
        </div>
      </div>
      </section>
    </>
  )
}
