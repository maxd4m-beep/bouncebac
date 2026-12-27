'use client'

import { useCallback, useState } from 'react'
import { ChevronDown, Maximize2, ShoppingBag } from 'lucide-react'
import { COMBO_BUNDLES, DRAWSTRING_BAG_COLORS, HAT_COLORS, HOODIE_COLORS, ADULT_SHIRT_COLORS, TUMBLER_COLORS } from '@/lib/products'
import type { CartVariantSelection } from '@/components/cart-context'
import { useCart } from '@/components/cart-context'
import { PhotoLightbox, type LightboxPhoto } from '@/components/photo-lightbox'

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
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null)
  const closeLightbox = useCallback(() => setLightboxPhoto(null), [])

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
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {COMBO_BUNDLES.map((bundle) => {
          const bundleSelections = getSelections(bundle)
          const savings = bundle.regularPriceInCents - bundle.priceInCents

          return (
            <article key={bundle.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <h4 className="min-w-0 font-heading text-lg font-bold text-foreground">{bundle.name}</h4>
                <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                  Save ${(savings / 100).toFixed(0)}
                </span>
              </div>

              <div className="mt-4 flex w-fit max-w-full flex-wrap items-center gap-2 rounded-xl border border-border/60 bg-secondary/20 p-2.5" aria-label={`${bundle.name} included products`}>
                {bundleSelections.map((selection) => {
                  const option = colorsByProduct[selection.productId].find(({ name }) => name === selection.color)
                  if (!option) return null
                  return (
                    <button
                      key={selection.productId}
                      type="button"
                      onClick={() => setLightboxPhoto({
                        src: option.image,
                        alt: `${selection.color} ${selection.label}`,
                        title: bundle.name,
                        subtitle: `${selection.color} · ${selection.label}`,
                      })}
                      aria-label={`Enlarge photo of ${selection.color} ${selection.label} from ${bundle.name}`}
                      aria-haspopup="dialog"
                      title={`Enlarge ${selection.label}`}
                      className="group/thumb relative flex size-16 cursor-zoom-in items-center justify-center rounded-xl bg-background/60 p-1.5 transition hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-20"
                    >
                      <img src={option.image} alt={`${selection.color} ${selection.label}`} loading="lazy" decoding="async" className="size-full object-contain transition-transform duration-300 group-hover/thumb:scale-105" />
                      <span className="pointer-events-none absolute bottom-1 right-1 flex size-5 items-center justify-center rounded-md bg-background/90 text-muted-foreground opacity-70 shadow-sm transition-opacity group-hover/thumb:opacity-100" aria-hidden="true">
                        <Maximize2 className="size-3" />
                      </span>
                    </button>
                  )
                })}
              </div>

              <details className="group/colors mt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  <span>Customize colors</span>
                  <ChevronDown className="size-4 transition-transform group-open/colors:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {bundle.includes.map((included, index) => (
                    <label key={included.productId} className="grid gap-1.5 text-xs text-muted-foreground">
                      <span className="font-medium">{included.label}</span>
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
              </details>

              <div className="mt-3 flex items-end justify-between gap-4 border-t border-border pt-4">
                <div className="flex items-baseline gap-2">
                  <p className="font-heading text-2xl font-black text-foreground">${(bundle.priceInCents / 100).toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground line-through">${(bundle.regularPriceInCents / 100).toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(bundle.id, `BounceBackFiTT LLC ${bundle.name}`, JSON.stringify(bundleSelections.map(({ productId, color }) => ({ productId, color }))), 1, bundleSelections)}
                  aria-label={`Add ${bundle.name} bundle to cart`}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ShoppingBag className="size-4" /> Add bundle
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <PhotoLightbox photo={lightboxPhoto} onClose={closeLightbox} />
    </>
  )
}
