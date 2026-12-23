import { Card } from '../../components/Card'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { steps } from '../../data/site'
import styles from './StepsSection.module.css'

export function StepsSection() {
  return (
    <Section labelledBy="steps-title">
      <SectionHeading id="steps-title" label="Cómo empezamos">
        Cómo empezamos
      </SectionHeading>
      <ol className={styles.grid}>
        {steps.map((step, index) => (
          <Card key={step.title} as="li">
            <span className={styles.badge}>Paso {index + 1}</span>
            <h3 className={styles.title}>{step.title}</h3>
            <p>{step.description}</p>
          </Card>
        ))}
      </ol>
    </Section>
  )
}
