'use client'

import { useEffect, useRef } from 'react'
import { ShoppingBag, X } from 'lucide-react'
import type { MerchProduct } from '@/components/merch-shop'

type ProductQuickViewProps = {
  product: MerchProduct
  colorIndex: number
  back: boolean
  onColorChange: (index: number) => void
  onBackChange: (back: boolean) => void
  onAddToCart: () => void
  onClose: () => void
}

const colorSwatches: Record<string, string> = {
  Orange: '#f97316', White: '#f8fafc', Black: '#171717', Green: '#15803d',
  Red: '#dc2626', Blue: '#2563eb', Pink: '#ec4899', Purple: '#7c3aed',
  Navy: '#172554', Teal: '#0f766e', Gray: '#737373',
  Cream: '#f2e8d5', Charcoal: '#4b4b4b', 'Slate Blue': '#64748b',
  Camo: 'linear-gradient(135deg, #59634a 0 30%, #273221 30% 55%, #a39a76 55% 75%, #394333 75%)',
  'Black & Cream': 'linear-gradient(135deg, #171717 0 50%, #f2e8d5 50%)',
  'Cream & Black': 'linear-gradient(135deg, #f2e8d5 0 50%, #171717 50%)',
  'Black & Red': 'linear-gradient(135deg, #171717 0 50%, #dc2626 50%)',
  'Red & Black': 'linear-gradient(135deg, #dc2626 0 65%, #171717 65%)',
  'White & Red': 'linear-gradient(135deg, #f8fafc 0 50%, #dc2626 50%)',
}

export function ProductQuickView({
  product,
  colorIndex,
  back,
  onColorChange,
  onBackChange,
  onAddToCart,
  onClose,
}: ProductQuickViewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const color = product.colors[colorIndex] ?? product.colors[0]
  const image = back && color.back ? color.back : color.front

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  function close() {
    dialogRef.current?.close()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quick-view-title"
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) close()
      }}
      className="m-auto max-h-[calc(100dvh-1rem)] w-[min(960px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl border border-border bg-transparent p-0 text-foreground shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative max-h-[calc(100dvh-1rem)] overflow-y-auto rounded-3xl bg-card">
        <button type="button" onClick={close} aria-label="Close product details" className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition hover:bg-secondary sm:right-4 sm:top-4">
          <X className="size-4" aria-hidden="true" />
        </button>
        <div className="grid md:grid-cols-[1.05fr_0.95fr]">
          <div className="relative flex min-h-[300px] items-center justify-center bg-secondary/30 p-6 sm:min-h-[440px] sm:p-10">
            <img key={image} src={image} alt={`${color.name} ${product.name}${back ? ', back' : ''}`} className="product-image-swap max-h-[70vh] w-full object-contain" />
            {product.views && (
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full border border-border/70 bg-background/90 p-1 backdrop-blur" role="group" aria-label={`${product.name} image view`}>
                {(['front', 'back'] as const).map((view) => (
                  <button key={view} type="button" aria-label={`${view} view of ${product.name}`} aria-pressed={back === (view === 'back')} onClick={() => onBackChange(view === 'back')} className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition-colors duration-200 ${back === (view === 'back') ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                    {view}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col p-5 sm:p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">BounceBackFiTT LLC collection</p>
            <h2 id="quick-view-title" className="mt-3 pr-10 font-heading text-2xl font-black leading-tight text-foreground sm:text-3xl">{product.name}</h2>
            <p className="mt-4 font-heading text-3xl font-black text-foreground">${product.price.toFixed(2)} <span className="text-sm font-medium text-muted-foreground">each</span></p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{product.description}</p>

            <div className="mt-7">
              <p className="text-sm font-semibold text-foreground">Color <span className="font-normal text-muted-foreground">· {color.name}</span></p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((option, index) => (
                  <button key={option.name} type="button" title={option.name} aria-label={`Choose ${option.name} ${product.name}`} aria-pressed={colorIndex === index} onClick={() => onColorChange(index)} className={`size-10 overflow-hidden rounded-xl border bg-secondary/50 p-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary ${colorIndex === index ? 'border-primary ring-2 ring-primary/25' : 'border-border'}`}>
                    <span aria-hidden="true" className="block size-full rounded-lg" style={{ background: colorSwatches[option.name] ?? '#737373' }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-8">
              <button type="button" onClick={() => { onAddToCart(); close() }} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <ShoppingBag className="size-4" aria-hidden="true" /> Add to cart · ${product.price.toFixed(2)}
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">Secure checkout powered by Stripe</p>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
