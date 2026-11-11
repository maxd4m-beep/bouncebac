'use client'

import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { DRAWSTRING_BAG_COLORS } from '@/lib/products'
import { useCart } from '@/components/cart-context'

export function DrawstringShop() {
  const [selectedColor, setSelectedColor] = useState(DRAWSTRING_BAG_COLORS[0])
  const { addItem } = useCart()

  return (
    <section className="mt-20 border-t border-border pt-16 md:mt-28 md:pt-20" aria-labelledby="drawstring-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">BounceBackFiTT LLC merch</p>
        <h2 id="drawstring-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Drawstring Backpacks</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">Lightweight, easy to carry, and finished with the BounceBackFiTT LLC logo.</p>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] md:items-center md:gap-12">
        <div className="group overflow-hidden rounded-2xl bg-secondary/40 p-6 sm:p-10">
          <img src={selectedColor.image} alt={`${selectedColor.name} BounceBackFiTT LLC drawstring backpack`} className="mx-auto aspect-[4/5] max-h-[520px] w-full object-contain transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Available now</p>
          <h3 className="mt-2 font-heading text-2xl font-black text-foreground">BounceBackFiTT LLC Drawstring Backpack</h3>
          <p className="mt-4 text-3xl font-black text-foreground">$15.00 <span className="text-sm font-medium text-muted-foreground">each</span></p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">A roomy cinch-top bag with durable black drawstrings and a bold logo.</p>
          <p className="mt-7 text-sm font-semibold text-foreground">Color: <span className="font-normal text-muted-foreground">{selectedColor.name}</span></p>
          <div className="mt-3 grid grid-cols-3 gap-2" aria-label="Choose backpack color">
            {DRAWSTRING_BAG_COLORS.map((color) => <button key={color.name} type="button" title={color.name} aria-label={`Choose ${color.name}`} aria-pressed={selectedColor.name === color.name} onClick={() => setSelectedColor(color)} className={`overflow-hidden rounded-lg border-2 bg-secondary/50 p-0.5 transition-all hover:-translate-y-1 hover:border-primary ${selectedColor.name === color.name ? 'border-primary ring-2 ring-primary/25' : 'border-border'}`}><img src={color.image} alt="" className="aspect-square w-full object-contain" /></button>)}
          </div>
          <button type="button" onClick={() => addItem('bouncebackfitt-drawstring-backpack', 'BounceBackFiTT LLC Drawstring Backpack', selectedColor.name, 1)} className="poppy-button mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"><ShoppingBag className="size-4" />Add to cart</button>
          <p className="mt-3 text-center text-xs text-muted-foreground">$15 each · secure checkout powered by Stripe</p>
        </div>
      </div>
    </section>
  )
}
