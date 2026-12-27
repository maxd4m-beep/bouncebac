import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

const offerings = [
  {
    eyebrow: 'Start here',
    name: 'Free Consultation',
    meta: 'Free · No commitment',
    price: 'Free',
    priceNote: 'No commitment',
    description: 'A relaxed conversation to align goals, expectations, and next steps. No pressure — just a clear place to start.',
    cta: 'Book free session',
  },
  {
    eyebrow: 'Training · Most popular',
    name: 'Muscle Gain Program',
    meta: 'Custom · Tailored plan',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Strength training with the right calories and protein to build lean mass through progressive overload and recovery.',
    cta: 'Inquire now',
    featured: true,
  },
  {
    eyebrow: 'Training',
    name: 'Extreme / HIIT',
    meta: 'Custom · Tailored plan',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Intentional high-intensity training that builds conditioning and resilience without ignoring recovery or safety.',
    cta: 'Inquire now',
  },
  {
    eyebrow: 'Training',
    name: 'Supersets & Cardio',
    meta: 'Custom · Tailored plan',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Efficient resistance supersets paired with cardio for better endurance, heart health, and recovery.',
    cta: 'Inquire now',
  },
  {
    eyebrow: 'Nutrition',
    name: 'Nutrition Coaching',
    meta: 'Custom · Tailored plan',
    price: 'Custom',
    priceNote: 'Tailored plan',
    description: 'Practical nutrition habits built around your training, recovery, and long-term goals.',
    cta: 'Inquire now',
  },
  {
    eyebrow: 'Mobile training',
    name: 'Mobile Training',
    meta: 'Georgia · Metro Atlanta to North Georgia',
    price: 'Georgia',
    priceNote: 'Metro Atlanta to North Georgia',
    description: 'Personal training that comes to you — at home, outdoors, or in a private setting across Georgia.',
    cta: 'Inquire now',
  },
]

export function TrainingPlans() {
  return (
    <div className="flex flex-col gap-3">
      {offerings.map((item) => (
        <details key={item.name} className="group rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{item.eyebrow}</span>
              <span className="font-heading text-lg font-bold text-foreground">{item.name}</span>
            </span>
            <span className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
              <span className="hidden sm:inline">{item.meta}</span>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-border p-4 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <div className="flex shrink-0 items-center gap-4">
                <div>
                  <p className="font-heading text-lg font-black leading-none text-foreground">{item.price}</p>
                  <p className="mt-1 text-[10px] font-medium uppercase leading-snug tracking-[0.12em] text-muted-foreground">{item.priceNote}</p>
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
          </div>
        </details>
      ))}
    </div>
  )
}
