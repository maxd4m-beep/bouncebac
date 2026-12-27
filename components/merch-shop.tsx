'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Maximize2, ShoppingBag } from 'lucide-react'
import { ComboShop } from '@/components/combo-shop'
import { ProductQuickView } from '@/components/product-quick-view'
import {
  ADULT_SHIRT_COLORS,
  COMBO_BUNDLES,
  DRAWSTRING_BAG_COLORS,
  HAT_COLORS,
  HOODIE_COLORS,
  KIDS_SHIRT_COLORS,
  TUMBLER_COLORS,
} from '@/lib/products'
import { useCart } from '@/components/cart-context'

export type MerchProduct = {
  id: string
  name: string
  price: number
  description: string
  colors: { name: string; front: string; back?: string }[]
  views?: boolean
}

const colorSwatches: Record<string, string> = {
  Orange: '#f97316', White: '#f8fafc', Black: '#171717', Green: '#15803d',
  Red: '#dc2626', Blue: '#2563eb', Pink: '#ec4899', Purple: '#7c3aed',
  Navy: '#172554', Teal: '#0f766e', Gray: '#737373', Lavender: '#c4a1d8',
  Cream: '#f2e8d5', Charcoal: '#4b4b4b', 'Slate Blue': '#64748b',
  Camo: 'linear-gradient(135deg, #59634a 0 30%, #273221 30% 55%, #a39a76 55% 75%, #394333 75%)',
  'Black & Cream': 'linear-gradient(135deg, #171717 0 50%, #f2e8d5 50%)',
  'Cream & Black': 'linear-gradient(135deg, #f2e8d5 0 50%, #171717 50%)',
  'Black & Red': 'linear-gradient(135deg, #171717 0 50%, #dc2626 50%)',
  'Red & Black': 'linear-gradient(135deg, #dc2626 0 65%, #171717 65%)',
  'White & Red': 'linear-gradient(135deg, #f8fafc 0 50%, #dc2626 50%)',
}

const products: MerchProduct[] = [
  {
    id: 'bouncebackfitt-tumbler-cup',
    name: 'Tumbler Cups',
    price: 25,
    description: 'Insulated handled cup with the BounceBackFiTT logo.',
    colors: TUMBLER_COLORS.map((color) => ({ name: color.name, front: color.image })),
  },
  {
    id: 'bouncebackfitt-snapback-hat',
    name: 'Snapback Hats',
    price: 20,
    description: 'Structured snapback with an embroidered logo patch.',
    colors: HAT_COLORS.map((color) => ({ name: color.name, front: color.image })),
  },
  {
    id: 'bouncebackfitt-adult-shirt',
    name: 'Adult Shirt · Front & Back',
    price: 25,
    description: 'Classic tee with front and back BounceBackFiTT graphics.',
    colors: ADULT_SHIRT_COLORS.map((color) => ({ name: color.name, front: color.front, back: color.back })),
    views: true,
  },
  {
    id: 'bouncebackfitt-kids-shirt',
    name: 'Kids’ Shirts',
    price: 15,
    description: 'Comfortable kids’ tee with bold front and back prints.',
    colors: KIDS_SHIRT_COLORS.map((color) => ({ name: color.name, front: color.front, back: color.back })),
    views: true,
  },
  {
    id: 'bouncebackfitt-hoodie',
    name: 'Hoodies',
    price: 50,
    description: 'Cozy pullover with chest logo and branded sleeve graphics.',
    colors: HOODIE_COLORS.map((color) => ({ name: color.name, front: color.front, back: color.back })),
    views: true,
  },
  {
    id: 'bouncebackfitt-drawstring-backpack',
    name: 'Drawstring Backpacks',
    price: 7,
    description: 'Lightweight cinch-top bag with durable black cords.',
    colors: DRAWSTRING_BAG_COLORS.map((color) => ({ name: color.name, front: color.image })),
  },
]

const productGroups = [
  {
    id: 'apparel',
    eyebrow: 'Apparel',
    title: 'Tees & hoodies',
    productIds: ['bouncebackfitt-adult-shirt', 'bouncebackfitt-kids-shirt', 'bouncebackfitt-hoodie'],
  },
  {
    id: 'accessories',
    eyebrow: 'Accessories',
    title: 'Caps, tumblers & bags',
    productIds: ['bouncebackfitt-snapback-hat', 'bouncebackfitt-tumbler-cup', 'bouncebackfitt-drawstring-backpack'],
  },
].map((group) => ({
  ...group,
  products: group.productIds.flatMap((id) => {
    const product = products.find((entry) => entry.id === id)
    return product ? [product] : []
  }),
}))

const maxBundleSavings = Math.max(
  0,
  ...COMBO_BUNDLES.map((bundle) => bundle.regularPriceInCents - bundle.priceInCents),
)

function formatPriceRange(items: MerchProduct[]) {
  const prices = items.map((product) => product.price)
  if (prices.length === 0) return ''
  const lowest = Math.min(...prices)
  const highest = Math.max(...prices)
  return lowest === highest ? `$${lowest}` : `$${lowest}–$${highest}`
}

export function MerchShop() {
  const { addItem } = useCart()
  const [selections, setSelections] = useState<Record<string, { color: number; back: boolean }>>({})
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null)
  const quickViewProduct = products.find((product) => product.id === quickViewProductId)

  function getSelection(id: string) {
    return selections[id] ?? { color: 0, back: false }
  }

  function updateSelection(id: string, update: Partial<{ color: number; back: boolean }>) {
    setSelections((current) => ({
      ...current,
      [id]: { ...(current[id] ?? { color: 0, back: false }), ...update },
    }))
  }

  return (
    <>
      <div className="mt-8 flex flex-col gap-3">
        {productGroups.map((group) => (
          <details key={group.id} className="group rounded-2xl border border-border bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{group.eyebrow}</span>
                <span className="font-heading text-lg font-bold text-foreground">{group.title}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
                <span className="hidden sm:inline">
                  {group.products.length} styles · {formatPriceRange(group.products)}
                </span>
                <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </span>
            </summary>
            <div className="border-t border-border p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {group.products.map((product) => {
                  const selection = getSelection(product.id)
                  const color = product.colors[selection.color] ?? product.colors[0]
                  const image = selection.back && color.back ? color.back : color.front

                  return (
                    <article key={product.id} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
                      <div className="relative aspect-[1.35/1] overflow-hidden bg-secondary/35 p-4 sm:p-5">
                        <button type="button" onClick={() => setQuickViewProductId(product.id)} aria-label={`Open details for ${product.name}`} aria-haspopup="dialog" className="group/image absolute inset-0 z-0 flex size-full cursor-zoom-in items-center justify-center p-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary sm:p-5">
                          <img key={image} src={image} alt={`${color.name} ${product.name}${selection.back ? ', back' : ''}`} loading="lazy" decoding="async" className="product-image-swap size-full object-contain transition-transform duration-300 group-hover/image:scale-[1.03]" />
                          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/90 px-3 py-1.5 text-[11px] font-semibold text-foreground opacity-100 shadow-sm transition-opacity sm:opacity-0 sm:group-hover/image:opacity-100">
                            <Maximize2 className="size-3" aria-hidden="true" /> Quick view
                          </span>
                        </button>
                        <span key={color.name} className="product-color-swap pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-border/70 bg-background/85 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">{color.name}</span>
                        {product.views && (
                          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 rounded-full border border-border/70 bg-background/90 p-1 backdrop-blur" role="group" aria-label={`${product.name} image view`}>
                            {(['front', 'back'] as const).map((view) => (
                              <button key={view} type="button" aria-label={`${view} view of ${product.name}`} onClick={() => updateSelection(product.id, { back: view === 'back' })} aria-pressed={selection.back === (view === 'back')} className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-colors duration-200 ease-out ${selection.back === (view === 'back') ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{view}</button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-heading text-lg font-bold leading-tight text-foreground"><button type="button" onClick={() => setQuickViewProductId(product.id)} aria-haspopup="dialog" className="text-left transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{product.name}</button></h3>
                            <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">{product.description}</p>
                          </div>
                          <p className="shrink-0 font-heading text-lg font-black text-foreground">${product.price}</p>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <div className="flex min-w-0 flex-wrap gap-1.5" aria-label={`Choose ${product.name} color`}>
                            {product.colors.map((option, index) => (
                              <button key={option.name} type="button" title={option.name} aria-label={`Choose ${option.name} ${product.name}`} aria-pressed={selection.color === index} onClick={() => updateSelection(product.id, { color: index })} className={`size-8 overflow-hidden rounded-lg border bg-secondary/50 p-0.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary active:scale-95 ${selection.color === index ? 'border-primary ring-2 ring-primary/25' : 'border-border'}`}>
                                <span aria-hidden="true" className="block size-full rounded-[5px]" style={{ background: colorSwatches[option.name] ?? '#737373' }} />
                              </button>
                            ))}
                          </div>
                          <span className="shrink-0 text-xs text-muted-foreground">{product.colors.length} colors</span>
                        </div>

                        <button type="button" onClick={() => addItem(product.id, `BounceBackFiTT LLC ${product.name.replace(/s$/, '')}`, color.name, 1)} className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                          <ShoppingBag className="size-4" /> Add to cart <ArrowUpRight className="ml-auto size-4 opacity-70" />
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </details>
        ))}

        <details className="group rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Bundle deals</span>
              <span className="font-heading text-lg font-bold text-foreground">Complete the set and save</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
              <span className="hidden sm:inline">
                {COMBO_BUNDLES.length} packages · save up to ${(maxBundleSavings / 100).toFixed(0)}
              </span>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-border p-4 sm:p-6">
            <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">Choose the colors for each item before adding a package to your cart.</p>
            <ComboShop />
          </div>
        </details>
      </div>

      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          colorIndex={getSelection(quickViewProduct.id).color}
          back={getSelection(quickViewProduct.id).back}
          onColorChange={(color) => updateSelection(quickViewProduct.id, { color })}
          onBackChange={(back) => updateSelection(quickViewProduct.id, { back })}
          onAddToCart={() => {
            const selection = getSelection(quickViewProduct.id)
            const selectedColor = quickViewProduct.colors[selection.color] ?? quickViewProduct.colors[0]
            addItem(quickViewProduct.id, `BounceBackFiTT LLC ${quickViewProduct.name.replace(/s$/, '')}`, selectedColor.name, 1)
          }}
          onClose={() => setQuickViewProductId(null)}
        />
      )}
    </>
  )
}
