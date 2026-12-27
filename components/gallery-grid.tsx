'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type MediaItem =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; label: string; poster: string }

const recentPhotos: MediaItem[] = [
  { type: 'image', src: '/gallery/IMG_7776.jpeg', alt: 'Young athlete presses a barbell overhead during outdoor training.' },
  { type: 'image', src: '/gallery/IMG_7792.jpeg', alt: 'Participants practice tire-flip conditioning at a community workout.' },
  { type: 'image', src: '/gallery/IMG_7793.jpeg', alt: 'BounceBackFiTT LLC community members at an outdoor training event.' },
  { type: 'image', src: '/gallery/IMG_8650.jpeg', alt: 'Athletes work through a strength exercise at an outdoor event.' },
  { type: 'image', src: '/gallery/IMG_8651.jpeg', alt: 'Frederick coaches a participant during an outdoor workout.' },
  { type: 'image', src: '/gallery/IMG_8652.jpeg', alt: 'A community training session in progress.' },
  { type: 'image', src: '/gallery/IMG_8653.jpeg', alt: 'Participants take part in a BounceBackFiTT LLC fitness challenge.' },
  { type: 'image', src: '/gallery/IMG_8654.jpeg', alt: 'Athletes gather between outdoor workout stations.' },
  { type: 'image', src: '/gallery/IMG_8657.jpeg', alt: 'A participant practices strength training outdoors.' },
  { type: 'image', src: '/gallery/IMG_8683.jpeg', alt: 'Frederick leads a community conditioning drill.' },
  { type: 'image', src: '/gallery/IMG_8690.jpeg', alt: 'Participants train together at an outdoor fitness event.' },
  { type: 'image', src: '/gallery/IMG_8691.jpeg', alt: 'A BounceBackFiTT LLC workout participant in action.' },
  { type: 'image', src: '/gallery/IMG_8693.jpeg', alt: 'Outdoor strength and conditioning practice.' },
  { type: 'image', src: '/gallery/IMG_8696.jpeg', alt: 'Frederick and participants during a community fitness session.' },
  { type: 'image', src: '/gallery/IMG_8699.jpeg', alt: 'A training demonstration at the BounceBackFiTT LLC event.' },
  { type: 'image', src: '/gallery/IMG_8703.jpeg', alt: 'Participants work on functional fitness movements outdoors.' },
  { type: 'image', src: '/gallery/IMG_8705.jpeg', alt: 'A moment from the outdoor community workout.' },
  { type: 'image', src: '/gallery/IMG_8718.jpeg', alt: 'Athletes and coach share a training session.' },
  { type: 'image', src: '/gallery/IMG_8721.jpeg', alt: 'Frederick coaches an outdoor strength exercise.' },
  { type: 'image', src: '/gallery/IMG_8724.jpeg', alt: 'Community members participate in a fitness challenge.' },
  { type: 'image', src: '/gallery/IMG_8726.jpeg', alt: 'Outdoor training with BounceBackFiTT LLC.' },
  { type: 'image', src: '/gallery/IMG_8728.jpeg', alt: 'An athlete completes a conditioning drill.' },
  { type: 'image', src: '/gallery/IMG_8729.jpeg', alt: 'A participant trains with the group outdoors.' },
  { type: 'image', src: '/gallery/IMG_8756.jpeg', alt: 'Frederick supports athletes at a community fitness event.' },
]

const archivePhotos: MediaItem[] = [
  { type: 'image', src: '/gallery/B92636C2-4F52-4FD1-9F39-D9DC4CB70838.jpeg', alt: 'Frederick and participants flip a large tire at an outdoor training event.' },
  { type: 'image', src: '/gallery/IMG_0105.jpeg', alt: 'Frederick poses outdoors after strength training.' },
  { type: 'image', src: '/gallery/IMG_0307.jpeg', alt: 'BounceBackFiTT LLC championship belts displayed at a fitness event.' },
  { type: 'image', src: '/gallery/IMG_0565.jpeg', alt: 'Frederick flexes after an outdoor workout.' },
  { type: 'image', src: '/gallery/IMG_0884.jpeg', alt: 'Frederick celebrates with a community member at a fitness event.' },
  { type: 'image', src: '/gallery/IMG_2511.jpeg', alt: 'Frederick presents a medal to a young athlete.' },
  { type: 'image', src: '/gallery/IMG_2514.jpeg', alt: 'Frederick celebrates a young athlete holding a football and medal.' },
  { type: 'image', src: '/gallery/IMG_2516.jpeg', alt: 'Frederick and a young athlete celebrate at an outdoor event.' },
  { type: 'image', src: '/gallery/IMG_2519.jpeg', alt: 'Frederick presents medals to participants at a community event.' },
  { type: 'image', src: '/gallery/IMG_2520.jpeg', alt: 'Frederick poses outdoors following a strength workout.' },
  { type: 'image', src: '/gallery/IMG_2522.jpeg', alt: 'Frederick encourages a young participant at a fitness event.' },
  { type: 'image', src: '/gallery/IMG_5790.jpeg', alt: 'Frederick demonstrates an outdoor bodyweight exercise.' },
  { type: 'image', src: '/gallery/IMG_5791.jpeg', alt: 'Frederick works through a medicine-ball core exercise outdoors.' },
  { type: 'image', src: '/gallery/IMG_5796.jpeg', alt: 'Frederick holds a plank during an outdoor conditioning workout.' },
  { type: 'image', src: '/gallery/IMG_5801.jpeg', alt: 'Frederick performs a ground-based strength movement.' },
  { type: 'image', src: '/gallery/IMG_5802.jpeg', alt: 'Frederick pauses between sets during outdoor training.' },
  { type: 'image', src: '/gallery/IMG_5806.jpeg', alt: 'Frederick trains with a large tire at an outdoor workout.' },
  { type: 'image', src: '/gallery/IMG_5807.jpeg', alt: 'Frederick demonstrates a functional fitness drill outdoors.' },
  { type: 'image', src: '/gallery/IMG_5874.jpeg', alt: 'Frederick in a home-gym strength training session.' },
  { type: 'image', src: '/gallery/IMG_7644.jpeg', alt: 'Frederick flexes after a strength-training session.' },
  { type: 'image', src: '/gallery/IMG_7664.jpeg', alt: 'Frederick with a participant at a community fitness event.' },
  { type: 'image', src: '/gallery/IMG_9073.jpeg', alt: 'A collage documenting Frederick’s fitness progress.' },
  { type: 'image', src: '/gallery/photo-1.avif', alt: 'Mobile personal training session.' },
  { type: 'image', src: '/gallery/photo-2.avif', alt: 'Strength and conditioning work.' },
  { type: 'image', src: '/gallery/photo-3.avif', alt: 'Performance training moment.' },
]

const uploadedVideoPaths = [
  '1894687ba1f54233960180e21f5b8ffb.MOV',
  '1c5ad3eb222d44ffa784efc812210c05.MOV',
  '1de7ac5f98f3451db9345926d0acdb97.MOV',
  '1dfeab47cc21417d847e3f27038c868b.MOV',
  '1e32b6eb30bb4eadb65a641724ce9174.MOV',
  '22d84465562144a4b72bbacdf989eb55.MOV',
  '298bf16f90fa41f0be3e733b6217d9e6.MOV',
  '2e7eeb61ddfc4624ac4cfa849328bcae.MOV',
  '2ed87fb206154f06b5c9b5778a81f087.MOV',
  '32b016462aff46ea8d65775de11dc5f5.MOV',
  '3757a6c8465343f78394c4745ea4c846.MOV',
  '45e9b86c24d54c8c84f8eac91e96d872.MOV',
  '4a2026c02ec3409c8d3dd99c45658150.MOV',
  '4a585385045e48f8904d3ac5d98e60f1.MOV',
  '4b81d7431a1346deac4303c33dbfb3ee.MOV',
  '4d21a75a8e0b434a9ed72c5072585d9d.MOV',
  '6637f2b0e73e4d249c109294f39c7f43.MOV',
  '8ed243a34d6d4f018fb80dfa456be1c8.MOV',
  'IMG_0558.MOV',
  'a0d435c46c394bb58ceed6bb9a201c60.MOV',
  'a514531366bb48b481283ec929cdd4e3.MOV',
  'a8a6187d08184b6badb969643372ee76.MOV',
  'aab9cb58d50443b0b32da88eb85e5b4a.MOV',
  'ad61fa435913427389e5a39a4668e804.MOV',
  'b966ec05d73f44cd90598d00eaffa0c6.MOV',
  'c21b4d356cb64268bc791f65c8c8bc8d.MOV',
  'c22c6435e11041849a12b81f184fe6a5.MOV',
  'c26d5e823c30411d964972297dcb7725.MOV',
  'c8abbb98a79846dc872f25d779df50a4.MOV',
  'cebe0bcb1f6347e5ab8520090543fa37.MOV',
  'cf686782043f423c88df67b2a134c30f.MOV',
  'dc73accaf29a410bb251602d11a100e6.MOV',
  'dfba956e352e44ad91b0a47319f7e164.MOV',
  'ee27d3e3a1d14f13a8d8a9edfd144371.MOV',
  'eecfa865b5e645dd969fccf5af18582a.MOV',
]

const uploadedVideos: MediaItem[] = uploadedVideoPaths.map((fileName, index) => ({
  type: 'video',
  src: `/gallery/${fileName}`,
  label: `Community training video ${String(index + 1).padStart(2, '0')}`,
  poster: `/gallery/posters/${fileName.replace(/\.MOV$/i, '.jpg')}`,
}))

const galleryVideos: MediaItem[] = [
  { type: 'video', src: '/gallery/clip-1.mp4', label: 'Training session in motion', poster: '/gallery/posters/clip-1.jpg' },
  { type: 'video', src: '/gallery/clip-2.mp4', label: 'Conditioning drill', poster: '/gallery/posters/clip-2.jpg' },
  { type: 'video', src: '/gallery/clip-3.mp4', label: 'Mobile training highlight', poster: '/gallery/posters/clip-3.jpg' },
]

const photos = [...recentPhotos, ...archivePhotos]
const videos = [...uploadedVideos, ...galleryVideos]
const media: MediaItem[] = photos.flatMap((photo, index) => videos[index] ? [photo, videos[index]] : [photo])

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function VideoTile({ src, label, poster }: { src: string; label: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const play = async () => {
    const element = videoRef.current
    if (!element) return
    try {
      await element.play()
    } catch {
      setPlaying(false)
    }
  }

  return (
    <figure className="group relative block break-inside-avoid overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border/60 transition-all duration-300 hover:shadow-xl hover:ring-border">
      <video
        ref={videoRef}
        className="aspect-[4/5] w-full bg-black object-cover"
        src={src}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        controls={playing}
        aria-label={label}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      {!playing && (
        <button
          type="button"
          onClick={play}
          className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-5 text-left transition-colors"
          aria-label={`Play ${label}`}
        >
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg ring-4 ring-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <PlayIcon className="ml-1" />
            </span>
          </span>
          <span className="relative flex items-center gap-2 text-sm font-medium text-white">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
            {label}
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
      <div className="columns-2 gap-3 sm:gap-5 lg:columns-3 [&>*]:mb-3 sm:[&>*]:mb-5">
        {media.map((item) =>
          item.type === 'image' ? (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightbox({ src: item.src, alt: item.alt })}
              className="group relative block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border/60 transition-all duration-300 hover:shadow-xl hover:ring-border"
              aria-label={`Expand image: ${item.alt}`}
            >
              <img
                src={item.src || '/placeholder.svg'}
                alt={item.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          ) : (
            <VideoTile key={item.src} src={item.src} label={item.label} poster={item.poster} />
          ),
        )}

      </div>

      <section className="surface-glow mt-8 rounded-3xl p-6 ring-1 ring-border/60 sm:mt-10 sm:p-10 md:p-12">
        <div className="mx-auto flex max-w-3xl flex-col items-start text-left md:flex-row md:items-center md:justify-between md:gap-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
              Your turn
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-foreground text-balance sm:text-3xl">
              Want to be in the next photo?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
              Your first consultation is completely free. Let&apos;s talk about your goals and build a
              plan that actually works for your life.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-11 w-full shrink-0 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md md:mt-0 md:w-auto"
          >
            Book your free consultation
          </Link>
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={close}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-10"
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
