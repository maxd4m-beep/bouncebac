'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'

type MediaItem =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; label: string }

const media: MediaItem[] = [
  {
    type: 'image',
    src: '/images/frederick.png',
    alt: 'Frederick, owner and Master Trainer at BounceBackFiTT',
  },
  { type: 'video', src: '/gallery/clip-1.mp4', label: 'Training session in motion' },
  {
    type: 'image',
    src: '/gallery/photo-1.avif',
    alt: 'Mobile personal training session',
  },
  { type: 'video', src: '/gallery/clip-2.mp4', label: 'Conditioning drill' },
  {
    type: 'image',
    src: '/gallery/photo-2.avif',
    alt: 'Strength and conditioning work',
  },
  {
    type: 'image',
    src: '/gallery/photo-3.avif',
    alt: 'Performance training moment',
  },
  { type: 'video', src: '/gallery/clip-3.mp4', label: 'Mobile training highlight' },
]

function VideoTile({ src, label }: { src: string; label: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className="group relative block break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card">
      <video
        className="w-full object-cover"
        src={src}
        muted
        loop
        playsInline
        controls={playing}
        aria-label={label}
        onClick={(e) => {
          const el = e.currentTarget
          if (el.paused) {
            void el.play()
            setPlaying(true)
          }
        }}
      />
      {!playing && (
        <button
          type="button"
          onClick={(e) => {
            const el =
              e.currentTarget.parentElement?.querySelector('video')
            if (el) {
              void el.play()
              setPlaying(true)
            }
          }}
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/40"
          aria-label={`Play ${label}`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-105">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="ml-1"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </figure>
  )
}

export function GalleryGrid() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  const close = useCallback(() => setLightbox(null), [])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, close])

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {media.map((item) =>
          item.type === 'image' ? (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightbox({ src: item.src, alt: item.alt })}
              className="group block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card"
              aria-label={`Expand image: ${item.alt}`}
            >
              <img
                src={item.src || '/placeholder.svg'}
                alt={item.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ) : (
            <VideoTile key={item.src} src={item.src} label={item.label} />
          ),
        )}

        <div className="surface-glow break-inside-avoid rounded-2xl border border-border p-8">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Want to be in the next photo?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Your first consultation is completely free. Let&apos;s talk about your goals and build a
            plan that actually works for your life.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book your free consultation
          </Link>
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={close}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-10"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <img
            src={lightbox.src || '/placeholder.svg'}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  )
}
