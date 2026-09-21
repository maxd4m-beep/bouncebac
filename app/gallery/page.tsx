import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Gallery — BounceBackFiTT',
  description:
    'A look at mobile personal training with BounceBackFiTT across Central Florida — outdoor sessions, strength work, conditioning, and performance nutrition.',
}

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
  {
    type: 'image',
    src: '/images/gallery-outdoor-training.png',
    alt: 'Outdoor mobile training session in a Central Florida backyard',
  },
  { type: 'video', src: '/gallery/clip-2.mp4', label: 'Conditioning drill' },
  {
    type: 'image',
    src: '/gallery/photo-2.avif',
    alt: 'Strength and conditioning work',
  },
  {
    type: 'image',
    src: '/images/gallery-strength.png',
    alt: 'Dumbbells and a kettlebell during an in-home strength session',
  },
  {
    type: 'image',
    src: '/gallery/photo-3.avif',
    alt: 'Performance training moment',
  },
  { type: 'video', src: '/gallery/clip-3.mp4', label: 'Mobile training highlight' },
  {
    type: 'image',
    src: '/images/gallery-cardio.png',
    alt: 'Athlete performing high-intensity push-ups outdoors',
  },
  {
    type: 'image',
    src: '/images/gallery-nutrition.png',
    alt: 'A healthy balanced meal prepared for performance nutrition',
  },
]

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="In the Field"
        title="Gallery"
        description="Real, personalized training across Central Florida — no gym required. Here is a look at the sessions, the work, and the mindset behind BounceBackFiTT."
      />

      <section className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {media.map((item) =>
              item.type === 'image' ? (
                <figure
                  key={item.src}
                  className="group block break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <img
                    src={item.src || '/placeholder.svg'}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </figure>
              ) : (
                <figure
                  key={item.src}
                  className="group block break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <video
                    className="w-full object-cover"
                    src={item.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={item.label}
                  />
                </figure>
              ),
            )}

            <div className="surface-glow break-inside-avoid rounded-2xl border border-border p-8">
              <h2 className="font-heading text-xl font-bold text-foreground">
                Want to be in the next photo?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Your first consultation is completely free. Let&apos;s talk about your goals and
                build a plan that actually works for your life.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Book your free consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
