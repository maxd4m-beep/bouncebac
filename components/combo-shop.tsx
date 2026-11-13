'use client'

import { useState } from 'react'
import { PackageCheck, ShoppingBag } from 'lucide-react'
import { COMBO_BUNDLES, DRAWSTRING_BAG_COLORS, HAT_COLORS, HOODIE_COLORS, ADULT_SHIRT_COLORS, TUMBLER_COLORS } from '@/lib/products'
import type { CartVariantSelection } from '@/components/cart-context'
import { useCart } from '@/components/cart-context'

const colorsByProduct: Record<string, { name: string; image: string }[]> = {
  'bouncebackfitt-snapback-hat': HAT_COLORS.map(({ name, image }) => ({ name, image })),
  'bouncebackfitt-hoodie': HOODIE_COLORS.map(({ name, front }) => ({ name, image: front })),
  'bouncebackfitt-adult-shirt': ADULT_SHIRT_COLORS.map(({ name, front }) => ({ name, image: front })),
  'bouncebackfitt-tumbler-cup': TUMBLER_COLORS.map(({ name, image }) => ({ name, image })),
  'bouncebackfitt-drawstring-backpack': DRAWSTRING_BAG_COLORS.map(({ name, image }) => ({ name, image })),
}

export function ComboShop() {
  const { addItem } = useCart()
  const [selections, setSelections] = useState<Record<string, CartVariantSelection[]>>({})

  function getSelections(bundle: (typeof COMBO_BUNDLES)[number]) {
    return selections[bundle.id] ?? bundle.includes.map((item) => ({
      productId: item.productId,
      label: item.label,
      color: colorsByProduct[item.productId][0].name,
    }))
  }

  function setColor(bundleId: string, productId: string, color: string, label: string) {
    setSelections((current) => {
      const bundle = COMBO_BUNDLES.find((item) => item.id === bundleId)
      if (!bundle) return current
      const currentSelections = current[bundleId] ?? bundle.includes.map((item) => ({
        productId: item.productId,
        label: item.label,
        color: colorsByProduct[item.productId][0].name,
      }))
      return {
        ...current,
        [bundleId]: currentSelections.map((item) => item.productId === productId ? { ...item, color, label } : item),
      }
    })
  }

  return (
    <section className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16" aria-labelledby="combo-packages-heading">
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Better together</p>
        <h3 id="combo-packages-heading" className="mt-3 font-heading text-2xl font-black tracking-tight text-foreground sm:text-3xl">Combo packages</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">Complete the set and save. Choose the colors for each item before adding a package to your cart.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {COMBO_BUNDLES.map((bundle) => {
          const bundleSelections = getSelections(bundle)
          const savings = bundle.regularPriceInCents - bundle.priceInCents
          return (
            <article key={bundle.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary"><PackageCheck className="size-3.5" /> Bundle deal</span>
                  <h4 className="mt-2 font-heading text-lg font-bold text-foreground">{bundle.name}</h4>
                </div>
                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">Save ${(savings / 100).toFixed(0)}</span>
              </div>

              <div className={`mt-5 grid gap-2 ${bundle.includes.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`} aria-label={`${bundle.name} included products`}>
                {bundleSelections.map((selection) => {
                  const option = colorsByProduct[selection.productId].find(({ name }) => name === selection.color)
                  return (
                    <div key={selection.productId} className="relative overflow-hidden rounded-xl bg-secondary/35 p-2">
                      {option && <img src={option.image} alt={`${selection.color} ${selection.label}`} loading="lazy" decoding="async" className="aspect-square w-full object-contain" />}
                      <span className="mt-1 block truncate text-center text-[10px] text-muted-foreground">{selection.label}</span>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 flex flex-col gap-3">
                {bundle.includes.map((included, index) => (
                  <label key={included.productId} className="grid grid-cols-[minmax(0,1fr)_minmax(140px,0.9fr)] items-center gap-3 text-sm">
                    <span className="text-muted-foreground">{included.label}</span>
                    <select
                      value={bundleSelections[index]?.color ?? ''}
                      onChange={(event) => setColor(bundle.id, included.productId, event.target.value, included.label)}
                      aria-label={`Choose ${included.label} color for ${bundle.name}`}
                      className="h-10 min-w-0 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      {colorsByProduct[included.productId].map(({ name }) => <option key={name} value={name}>{name}</option>)}
                    </select>
                  </label>
                ))}
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted-foreground">Regular total <span className="line-through">${(bundle.regularPriceInCents / 100).toFixed(2)}</span></p>
                  <p className="mt-1 font-heading text-2xl font-black text-foreground">${(bundle.priceInCents / 100).toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(bundle.id, `BounceBackFiTT LLC ${bundle.name}`, JSON.stringify(bundleSelections.map(({ productId, color }) => ({ productId, color }))), 1, bundleSelections)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ShoppingBag className="size-4" /> Add bundle
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
