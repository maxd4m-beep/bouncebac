import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { MethodsSection } from '@/components/methods-section'
import { FlexibleSection } from '@/components/flexible-section'

export const metadata: Metadata = {
  title: 'Services — BounceBackFiTT LLC',
  description:
    'Mobile personal training and sports nutrition through Metro Atlanta to North Georgia — muscle gain, high-intensity, supersets, cardio, and performance nutrition coaching that comes to you.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Training and Nutrition"
        title="Services built around your life"
        description="Every program is personalized, mobile, and rooted in real accountability. Explore the training methods and nutrition coaching that make progress sustainable."
      />
      <MethodsSection />
      <FlexibleSection />
    </>
  )
}
