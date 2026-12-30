import { CtaSection } from './CtaSection'
import { FaqSection } from './FaqSection'
import { HeroSection } from './HeroSection'
import { DockingSection } from './DockingSection'
import { PathSection } from './PathSection'
import { StepsSection } from './StepsSection'
import { TransformSection } from './TransformSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TransformSection />
      <PathSection />
      <StepsSection />
      <DockingSection />
      <CtaSection />
      <FaqSection />
    </>
  )
}
