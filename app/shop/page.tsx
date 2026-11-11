import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { TumblerShop } from '@/components/tumbler-shop'
import { HatShop } from '@/components/hat-shop'
import { KidsShirtShop } from '@/components/kids-shirt-shop'
import { AdultShirtShop } from '@/components/adult-shirt-shop'
import { HoodieShop } from '@/components/hoodie-shop'
import { DrawstringShop } from '@/components/drawstring-shop'

export const metadata: Metadata = {
  title: 'Shop — BounceBackFiTT LLC',
  description:
    'Mobile personal training and sports nutrition offerings from BounceBackFiTT LLC across Central Florida — from a free first consultation to muscle gain, high-intensity, and performance nutrition coaching.',
}

const offerings = [
  {
    name: 'Free Consultation',
    price: 'Free',
    priceNote: 'no commitment',
    description:
      'A relaxed conversation to align goals, expectations, and next steps. No pressure — just a plan for how we can get there together.',
    features: [
      'Goal and lifestyle assessment',
      'Overview of the mobile training approach',
      'A clear recommended starting point',
    ],
    featured: false,
    cta: 'Book free session',
  },
  {
    name: 'Muscle Gain Program',
    price: 'Custom',
    priceNote: 'tailored plan',
    description:
      'Strength training combined with the right calories and protein. Progressive overload, recovery, and nutrition timing to build lean mass sustainably.',
    features: [
      'Progressive overload programming',
      'Recovery and nutrition timing',
      'Lean mass without sacrificing performance',
    ],
    featured: true,
    cta: 'Inquire now',
  },
  {
    name: 'Extreme / HIIT',
    price: 'Custom',
    priceNote: 'tailored plan',
    description:
      'Intentional high-intensity training that pushes your limits, improves conditioning, and builds resilience without ignoring recovery or safety.',
    features: [
      'Physically demanding, intentional sessions',
      'Improved conditioning and resilience',
      'Recovery and safety built in',
    ],
    featured: false,
    cta: 'Inquire now',
  },
  {
    name: 'Supersets & Cardio',
    price: 'Custom',
    priceNote: 'tailored plan',
    description:
      'Resistance supersets for density and efficiency, paired with cardio that supports your cardiovascular system, endurance, and recovery.',
    features: [
      'Efficient back-to-back resistance training',
      'Heart-health focused cardio',
      'Improved endurance and recovery',
    ],
    featured: false,
    cta: 'Inquire now',
  },
  {
    name: 'Nutrition Coaching',
    price: 'Custom',
    priceNote: 'tailored plan',
    description:
      'Good nutrition is a strategy, not a restriction. Learn what to eat, when to eat, and how to build habits that support energy, recovery, and long-term progress.',
    features: [
      'What, when, and how to eat for the long haul',
      'Sport-specific guidance for athletes',
      'Hydration, recovery, and sustainable habits',
    ],
    featured: false,
    cta: 'Inquire now',
  },
  {
    name: 'Mobile Training',
    price: 'Central FL',
    priceNote: 'comes to you',
    description:
      'I come to you — at home, outdoors, or any private setting. No gym memberships, no commute, and flexible scheduling around work, family, and travel.',
    features: [
      'No gym membership or commute',
      'Flexible scheduling 7 days a week, 5AM–8PM',
      'Open to clients outside Central Florida',
    ],
    featured: false,
    cta: 'Inquire now',
  },
]

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="BounceBackFiTT LLC Shop"
        title="Gear up. Get stronger."
        description="Shop branded gear for your everyday hustle, then explore personalized training and nutrition built around your life."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 md:pb-28">
        <nav aria-label="Shop categories" className="mb-14 flex flex-wrap gap-3 border-b border-border pb-8">
          <a href="#merchandise" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90">Shop merch</a>
          <a href="#training" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-card">Training & nutrition</a>
        </nav>

        <section id="merchandise" aria-labelledby="merchandise-heading" className="scroll-mt-28">
          <div className="mb-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Wear the comeback</p>
            <h2 id="merchandise-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Clothing & accessories</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">Browse BounceBackFiTT gear. Choose your color, add it to your cart, and check out securely.</p>
          </div>
          <TumblerShop />
          <HatShop />
          <KidsShirtShop />
          <AdultShirtShop />
          <HoodieShop />
          <DrawstringShop />
        </section>

        <section id="training" aria-labelledby="training-heading" className="mt-24 scroll-mt-28 border-t border-border pt-16 md:mt-32 md:pt-20">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Personalized coaching</p>
            <h2 id="training-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Training & nutrition</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Every offering is tailored to your goals, schedule, and life. Start with a free consultation, then we’ll build a plan that works for you.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {offerings.map((item) => (
              <article
                key={item.name}
                className={`flex flex-col rounded-2xl border p-7 transition-all hover:-translate-y-1 ${
                  item.featured
                    ? 'border-primary/50 bg-card ring-1 ring-primary/30'
                    : 'border-border bg-card hover:border-primary/40'
                }`}
              >
                {item.featured && (
                  <span className="mb-5 inline-flex w-fit items-center rounded-full bg-primary/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">Most popular</span>
                )}
                <h3 className="font-heading text-xl font-bold text-foreground">{item.name}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-3xl font-black tracking-tight text-foreground">{item.price}</span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{item.priceNote}</span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                <ul className="mt-6 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{feature}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`mt-8 inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors ${item.featured ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-border text-foreground hover:bg-secondary hover:text-secondary-foreground'}`}>
                  {item.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">Pricing is tailored to your plan and goals. Book a free consultation and we&apos;ll put together the right package for you.</p>
        </section>
      </section>
    </>
  )
}
