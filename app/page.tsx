import { StorySection } from '@/components/story-section'
import { FlexibleSection } from '@/components/flexible-section'
import { ResultsSection } from '@/components/results-section'
import { MethodsSection } from '@/components/methods-section'
import { BodyTrainingSection } from '@/components/body-training-section'
import { JourneySection } from '@/components/journey-section'
import { ScrollReveal } from '@/components/scroll-reveal'

export default function Page() {
  return (
    <>
      <ScrollReveal><StorySection /></ScrollReveal>
      <ScrollReveal><FlexibleSection /></ScrollReveal>
      <ScrollReveal><ResultsSection /></ScrollReveal>
      <ScrollReveal><MethodsSection /></ScrollReveal>
      <ScrollReveal><BodyTrainingSection /></ScrollReveal>
      <ScrollReveal><JourneySection /></ScrollReveal>
    </>
  )
}
