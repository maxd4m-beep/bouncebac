import type { Metadata } from 'next'
import { JourneySection } from '@/components/journey-section'

export const metadata: Metadata = {
  title: 'Contact — BounceBackFiTT',
  description:
    'Start your journey with BounceBackFiTT. Your first consultation is completely free — book a session and build a plan that actually works for your life.',
}

export default function ContactPage() {
  return (
    <div className="pt-10">
      <JourneySection />
    </div>
  )
}
