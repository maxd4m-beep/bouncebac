'use client'

import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { ADULT_SHIRT_COLORS } from '@/lib/products'
import { useCart } from '@/components/cart-context'

export function AdultShirtShop() {
  const [selectedColor, setSelectedColor] = useState(ADULT_SHIRT_COLORS[0])
  const [side, setSide] = useState<'front' | 'back'>('front')
  const { addItem } = useCart()

  return (
    <section className="mt-20 border-t border-border pt-16 md:mt-28 md:pt-20" aria-labelledby="adult-shirts-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">BounceBackFiTT LLC merch</p>
        <h2 id="adult-shirts-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Adult Shirts</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">Everyday training gear with the BounceBackFiTT LLC mark on both sides.</p>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] md:items-center md:gap-12">
        <div className="group overflow-hidden rounded-2xl bg-secondary/40 p-6 sm:p-10">
          <img src={selectedColor[side]} alt={`${selectedColor.name} adult BounceBackFiTT LLC shirt, ${side} view`} className="mx-auto aspect-[4/5] max-h-[520px] w-full object-contain transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Available now</p>
          <h3 className="mt-2 font-heading text-2xl font-black text-foreground">BounceBackFiTT LLC Adult Shirt</h3>
          <p className="mt-4 text-3xl font-black text-foreground">$25.00 <span className="text-sm font-medium text-muted-foreground">each</span></p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">A classic tee with the circular front logo and bold vertical back graphic.</p>
          <div className="mt-7 flex rounded-full border border-border p-1" role="group" aria-label="Choose shirt view">
            {(['front', 'back'] as const).map((view) => <button key={view} type="button" onClick={() => setSide(view)} className={`flex-1 rounded-full py-2 text-xs font-semibold capitalize transition-colors ${side === view ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{view}</button>)}
          </div>
          <p className="mt-6 text-sm font-semibold text-foreground">Color: <span className="font-normal text-muted-foreground">{selectedColor.name}</span></p>
          <div className="mt-3 grid grid-cols-4 gap-2" aria-label="Choose adult shirt color">
            {ADULT_SHIRT_COLORS.map((color) => <button key={color.name} type="button" title={color.name} aria-label={`Choose ${color.name}`} aria-pressed={selectedColor.name === color.name} onClick={() => setSelectedColor(color)} className={`overflow-hidden rounded-lg border-2 bg-secondary/50 p-0.5 transition-all hover:-translate-y-1 hover:border-primary ${selectedColor.name === color.name ? 'border-primary ring-2 ring-primary/25' : 'border-border'}`}><img src={color.front} alt="" className="aspect-[4/5] w-full object-contain" /></button>)}
          </div>
          <button type="button" onClick={() => addItem('bouncebackfitt-adult-shirt', 'BounceBackFiTT LLC Adult Shirt', selectedColor.name, 1)} className="poppy-button mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"><ShoppingBag className="size-4" />Add to cart</button>
          <p className="mt-3 text-center text-xs text-muted-foreground">$25 each · secure checkout powered by Stripe</p>
        </div>
      </div>
    </section>
  )
}
