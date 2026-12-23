import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { CtaSection } from './CtaSection'
import { FaqSection } from './FaqSection'
import { HeroSection } from './HeroSection'
import { MovementsStrip } from './MovementsStrip'
import { PathSection } from './PathSection'
import { StepsSection } from './StepsSection'
import { WhySection } from './WhySection'
import { ProductShowcase } from './showcase/ProductShowcase'

export function HomePage() {
  useDocumentTitle(null)

  return (
    <>
      <HeroSection />
      <ProductShowcase />
      <MovementsStrip />
      <PathSection />
      <StepsSection />
      <WhySection />
      <CtaSection />
      <FaqSection />
    </>
  )
}
