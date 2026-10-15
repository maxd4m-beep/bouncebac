import { StorySection } from '@/components/story-section'
import { FlexibleSection } from '@/components/flexible-section'
import { ResultsSection } from '@/components/results-section'
import { MethodsSection } from '@/components/methods-section'
import { BodyTrainingSection } from '@/components/body-training-section'
import { JourneySection } from '@/components/journey-section'

export default function Page() {
  return (
    <>
      <StorySection />
      <FlexibleSection />
      <ResultsSection />
      <MethodsSection />
      <BodyTrainingSection />
      <JourneySection />
    </>
  )
}
