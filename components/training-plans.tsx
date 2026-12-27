'use client'

import { useCallback, useState } from 'react'
import Link from 'next/link'
import { Maximize2 } from 'lucide-react'
import { PhotoLightbox, type LightboxPhoto } from '@/components/photo-lightbox'

type Offering = {
  name: string
  price: string
  priceNote: string
  description: string
  cta: string
  featured?: boolean
  image: string
  imageAlt: string
  imagePosition?: string
}

const offerings: Offering[] = [
  {
    name: 'Free Consultation',
    price: 'Free',
    priceNote: 'No commitment',
    description: 'A relaxed conversation to align goals, expectations, and next steps. No pressure — just a clear place to start.',
    cta: 'Book free session',
    image: '/images/founder.webp',
    imageAlt: 'Frederick, founder and Master Trainer at BounceBackFiTT LLC, in the gym.',
    imagePosition: 'center 18%',
  },
  {
    name: 'Muscle Gain Program',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Strength training with the right calories and protein to build lean mass through progressive overload and recovery.',
    cta: 'Inquire now',
    featured: true,
    image: '/gallery/IMG_0105.jpeg',
    imageAlt: 'Frederick demonstrating muscular strength after training.',
    imagePosition: 'center 20%',
  },
  {
    name: 'Extreme / HIIT',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Intentional high-intensity training that builds conditioning and resilience without ignoring recovery or safety.',
    cta: 'Inquire now',
    image: '/gallery/IMG_5806.jpeg',
    imageAlt: 'Frederick performing an outdoor burpee during a high-intensity workout.',
  },
  {
    name: 'Supersets & Cardio',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Efficient resistance supersets paired with cardio for better endurance, heart health, and recovery.',
    cta: 'Inquire now',
    image: '/gallery/IMG_5791.jpeg',
    imageAlt: 'Frederick performing a medicine-ball exercise outdoors.',
  },
  {
    name: 'Nutrition Coaching',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Practical nutrition habits built around your training, recovery, and long-term goals.',
    cta: 'Inquire now',
    image: '/images/coaching-nutrition.png',
    imageAlt: 'Balanced meal prep with lean protein, grains, and colorful vegetables.',
  },
  {
    name: 'Mobile Training',
    price: 'Georgia',
    priceNote: 'Metro Atlanta to North Georgia',
    description: 'Personal training that comes to you — at home, outdoors, or in a private setting across Georgia.',
    cta: 'Inquire now',
    image: '/gallery/IMG_7776.jpeg',
    imageAlt: 'Athlete pressing a barbell overhead during an outdoor training session.',
    imagePosition: 'center 22%',
  },
]

export function TrainingPlans() {
  const [photo, setPhoto] = useState<LightboxPhoto | null>(null)
  const closePhoto = useCallback(() => setPhoto(null), [])

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {offerings.map((item) => (
          <article
            key={item.name}
            className={`flex flex-col rounded-2xl border bg-card p-4 transition-colors sm:p-5 ${
              item.featured
                ? 'border-primary/50 ring-1 ring-primary/20'
                : 'border-border hover:border-primary/30'
            }`}
          >
            <button
              type="button"
              onClick={() => setPhoto({
                src: item.image,
                alt: item.imageAlt,
                title: item.name,
                subtitle: `${item.price} · ${item.priceNote}`,
              })}
              aria-label={`Enlarge photo for ${item.name}`}
              aria-haspopup="dialog"
              className="group/photo relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl bg-secondary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-500 group-hover/photo:scale-[1.03]"
                style={{ objectPosition: item.imagePosition }}
              />
              <span className="pointer-events-none absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm transition-colors group-hover/photo:text-foreground" aria-hidden="true">
                <Maximize2 className="size-3.5" />
              </span>
            </button>

            <div className="mt-4 flex flex-1 flex-col">
              {item.featured && (
                <span className="mb-2 inline-flex w-fit items-center rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Most popular
                </span>
              )}
              <h3 className="font-heading text-lg font-bold leading-snug text-foreground">{item.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
                <div className="min-w-0">
                  <p className="font-heading text-xl font-black leading-none text-foreground">{item.price}</p>
                  <p className="mt-1.5 text-[10px] font-medium uppercase leading-snug tracking-[0.12em] text-muted-foreground">{item.priceNote}</p>
                </div>
                <Link
                  href="/contact"
                  className={`inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    item.featured
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'border border-border text-foreground hover:bg-secondary hover:text-secondary-foreground'
                  }`}
                >
                  {item.cta}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <PhotoLightbox photo={photo} onClose={closePhoto} />
    </>
  )
}
