import { SiteHeader } from '@/components/site-header'
import { StorySection } from '@/components/story-section'
import { FlexibleSection } from '@/components/flexible-section'
import { ResultsSection } from '@/components/results-section'
import { MethodsSection } from '@/components/methods-section'
import { JourneySection } from '@/components/journey-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <StorySection />
        <FlexibleSection />
        <ResultsSection />
        <MethodsSection />
        <JourneySection />
      </main>
      <SiteFooter />
    </>
  )
}
