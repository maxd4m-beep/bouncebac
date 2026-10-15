import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { GalleryGrid } from '@/components/gallery-grid'

export const metadata: Metadata = {
  title: 'Gallery — BounceBackFiTT LLC',
  description:
    'A look at mobile personal training with BounceBackFiTT LLC across Central Florida — outdoor sessions, strength work, conditioning, and performance nutrition.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="In the Field"
        title="Gallery"
        description="Real, personalized training across Central Florida — no gym required. Here is a look at the sessions, the work, and the mindset behind BounceBackFiTT LLC."
      />

      <section className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-3 pb-14 sm:px-6 sm:pb-20 md:pb-28">
          <GalleryGrid />
        </div>
      </section>
    </>
  )
}
