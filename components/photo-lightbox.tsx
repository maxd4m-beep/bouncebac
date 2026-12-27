'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export type LightboxPhoto = {
  src: string
  alt: string
  title: string
  subtitle?: string
}

export function PhotoLightbox({ photo, onClose }: { photo: LightboxPhoto | null; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!photo) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [photo, onClose])

  if (!photo) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-lightbox-title"
        className="relative flex w-full max-w-2xl flex-col rounded-2xl border border-border bg-card p-4 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close enlarged photo"
          className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:right-4 sm:top-4"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
        <div className="flex min-h-[260px] items-center justify-center rounded-xl bg-secondary/20 p-4 sm:min-h-[360px] sm:p-8">
          <img src={photo.src} alt={photo.alt} className="max-h-[65vh] w-auto max-w-full object-contain" />
        </div>
        <div className="mt-4 pr-12">
          <h3 id="photo-lightbox-title" className="font-heading text-lg font-bold text-foreground">{photo.title}</h3>
          {photo.subtitle && <p className="mt-1 text-sm text-muted-foreground">{photo.subtitle}</p>}
        </div>
      </div>
    </div>
  )
}
