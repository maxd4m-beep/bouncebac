import type { Metadata } from 'next'
import { JourneySection } from '@/components/journey-section'

export const metadata: Metadata = {
  title: 'Contact — BounceBackFiTT LLC',
  description:
    'Start your journey with BounceBackFiTT LLC. Your first consultation is completely free — book a session and build a plan that actually works for your life.',
}

export default function ContactPage() {
  return (
    <div className="pt-10">
      <JourneySection />
    </div>
  )
}
