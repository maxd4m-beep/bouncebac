import type { Metadata } from 'next'
import { StorySection } from '@/components/story-section'
import { ResultsSection } from '@/components/results-section'

export const metadata: Metadata = {
  title: 'About — BounceBackFiTT LLC',
  description:
    'Meet Frederick, certified Master Trainer, Personal Trainer, and Sports Nutritionist behind BounceBackFiTT LLC — and the story and values that drive the training.',
}

export default function AboutPage() {
  return (
    <>
      <StorySection />
      <ResultsSection />
    </>
  )
}
