import { Button } from '../../components/Button'
import { Reveal } from '../../components/Reveal'
import { Section } from '../../components/Section'
import { cta } from '../../data/site'
import type { CtaContent } from '../../data/types'
import { CtaBurstBackdrop, CtaBurstPhone } from './CtaBurst'
import styles from './CtaSection.module.css'

type CtaSectionProps = {
  content?: CtaContent
}

export function CtaSection({ content = cta }: CtaSectionProps) {
  return (
    <Section tone="dark" labelledBy="cta-title" className={styles.section}>
      <CtaBurstBackdrop />
      <Reveal className={styles.content}>
        <h2 id="cta-title" className={styles.title}>
          {content.title}
        </h2>
        <p className={styles.text}>{content.text}</p>
        <div className={styles.action}>
          <CtaBurstPhone />
          <Button to={content.to} variant="light">
            {content.cta}
          </Button>
        </div>
      </Reveal>
    </Section>
  )
}
