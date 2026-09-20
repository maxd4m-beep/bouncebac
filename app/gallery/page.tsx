import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Gallery — BounceBackFiTT',
  description:
    'A look at mobile personal training with BounceBackFiTT across Central Florida — outdoor sessions, strength work, conditioning, and performance nutrition.',
}

const photos = [
  {
    src: '/images/frederick.png',
    alt: 'Frederick, owner and Master Trainer at BounceBackFiTT',
    caption: 'Frederick — Master Trainer, Personal Trainer & Sports Nutritionist',
    span: 'md:row-span-2',
    ratio: 'aspect-[3/4]',
  },
  {
    src: '/images/gallery-outdoor-training.png',
    alt: 'Outdoor mobile training session in a Central Florida backyard',
    caption: 'Training comes to you — at home, outdoors, or any private setting',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '/images/gallery-strength.png',
    alt: 'Dumbbells and a kettlebell during an in-home strength session',
    caption: 'Muscle gain built on progressive overload and recovery',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '/images/gallery-cardio.png',
    alt: 'Athlete performing high-intensity push-ups outdoors',
    caption: 'High-intensity conditioning that respects recovery and safety',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '/images/gallery-nutrition.png',
    alt: 'A healthy balanced meal prepared for performance nutrition',
    caption: 'Sports nutrition that fuels recovery and long-term progress',
    span: '',
    ratio: 'aspect-[4/3]',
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
          <div className="grid auto-rows-min gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <figure
                key={photo.src}
                className={`group overflow-hidden rounded-2xl border border-border bg-card ${photo.span}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={photo.src || '/placeholder.svg'}
                    alt={photo.alt}
                    className={`w-full ${photo.ratio} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                </div>
                <figcaption className="p-6 text-sm leading-relaxed text-muted-foreground">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}

            <div className="surface-glow flex flex-col justify-between rounded-2xl border border-border p-8">
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground">
                  Want to be in the next photo?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Your first consultation is completely free. Let&apos;s talk about your goals and
                  build a plan that actually works for your life.
                </p>
              </div>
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
