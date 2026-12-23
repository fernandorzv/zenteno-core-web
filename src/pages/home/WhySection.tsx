import { Card } from '../../components/Card'
import { IconBadge } from '../../components/IconBadge'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { differentiators } from '../../data/site'
import styles from './WhySection.module.css'

export function WhySection() {
  return (
    <Section tone="aqua" labelledBy="why-title">
      <SectionHeading id="why-title" label="Por qué nosotros">
        Por qué Zenteno Core
      </SectionHeading>
      <div className={styles.grid}>
        {differentiators.map((item) => (
          <Card key={item.title}>
            <IconBadge name={item.icon} />
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
