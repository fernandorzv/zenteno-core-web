import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { Reveal } from '../../components/Reveal'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import {
  aboutCta,
  aboutMethod,
  aboutStory,
  aboutValues,
  movements,
} from '../../data/site'
import { AboutHero } from './AboutHero'
import { CtaSection } from '../home/CtaSection'
import styles from './AboutPage.module.css'

export function AboutPage() {
  return (
    <>
      <AboutHero />

      <Section tone="white" labelledBy="story-title">
        <Reveal className={styles.story}>
          <SectionHeading id="story-title" label={aboutStory.label}>
            {aboutStory.title}
          </SectionHeading>
          {aboutStory.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.storyParagraph}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      </Section>

      <Section tone="white" labelledBy="values-title">
        <Reveal className={styles.valuesHead}>
          <SectionHeading id="values-title" label={aboutValues.label}>
            {aboutValues.title}
          </SectionHeading>
          <p className={styles.valuesLead}>{aboutValues.text}</p>
        </Reveal>

        <ul className={styles.valuesGrid}>
          {aboutValues.items.map((item, index) => (
            <li key={item.title} className={styles.valueItem}>
              <Reveal
                delay={(index % 3) as 0 | 1 | 2}
                className={styles.valueInner}
              >
                <span className={styles.valueCircle} aria-hidden="true">
                  <Icon name={item.icon} size={28} />
                </span>
                <div className={styles.valueBody}>
                  <h3 className={styles.valueTitle}>{item.title}</h3>
                  <p className={styles.valueText}>{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="method-title">
        <div className={styles.methodGrid}>
          <div className={styles.methodSticky}>
            <SectionHeading id="method-title" label={aboutMethod.label}>
              {aboutMethod.title}
            </SectionHeading>
            <p className={styles.methodText}>{aboutMethod.text}</p>
            <div className={styles.methodAction}>
              <Button to={aboutMethod.to}>{aboutMethod.cta}</Button>
            </div>
          </div>

          <ol className={styles.methodList}>
            {movements.map((movement, index) => (
              <li key={movement.name} className={styles.methodItem}>
                <Reveal
                  delay={(index % 3) as 0 | 1 | 2}
                  className={styles.methodCard}
                >
                  <span className={styles.methodNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className={styles.methodCardBody}>
                    <h3 className={styles.methodName}>{movement.name}</h3>
                    <p className={styles.methodLine}>{movement.line}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaSection content={aboutCta} />
    </>
  )
}
