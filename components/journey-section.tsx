'use client'

import type React from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

const contactInfo = [
  { label: 'Phone', value: '(407) 489-7663' },
  { label: 'Email', value: 'bouncebackfitt@gmail.com' },
  { label: 'Service Area', value: 'Central Florida' },
  { label: 'Hours', value: '7 days a week, 5AM – 8PM' },
]

const inputClass =
  'w-full rounded-md border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

export function JourneySection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-20 border-b border-border bg-black">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Get in Touch
        </p>

        <h2 className="font-heading text-4xl font-black tracking-tight text-foreground md:text-6xl">
          Start Your Journey
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Your first consultation is completely free. Let&apos;s talk about your goals and build a
          plan that actually works for your life.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_340px]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-foreground">
                Full Name
              </label>
              <input id="fullName" name="fullName" type="text" placeholder="Your full name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                Email Address
              </label>
              <input id="email" name="email" type="email" placeholder="your@email.com" className={inputClass} />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                Phone Number
              </label>
              <input id="phone" name="phone" type="tel" placeholder="(407) 000-0000" className={inputClass} />
            </div>
            <div>
              <label htmlFor="goals" className="mb-2 block text-sm font-medium text-foreground">
                Your Goals
              </label>
              <textarea id="goals" name="goals" rows={5} className={inputClass} />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {submitted ? 'Thanks — we\u2019ll be in touch!' : 'Book Your Free Consultation'}
            </Button>
          </form>

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-base font-bold text-foreground">Contact Info</h3>
              <dl className="mt-4 space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.label}>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                      {info.label}
                    </dt>
                    <dd className="mt-1 text-sm text-foreground">{info.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg bg-primary p-6 text-primary-foreground">
              <h3 className="font-heading text-base font-bold">Free First Session</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
                Your first consultation is completely free. No commitment, no pressure &mdash; just
                a conversation about your goals and how we can get there together.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-base font-bold text-foreground">Mobile Training</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                I come to you &mdash; at home, outdoors, or any private setting. No gym required, no
                commute needed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
