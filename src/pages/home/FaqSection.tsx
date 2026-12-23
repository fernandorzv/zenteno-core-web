import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { faqs } from '../../data/site'
import styles from './FaqSection.module.css'

export function FaqSection() {
  return (
    <Section labelledBy="faq-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <SectionHeading id="faq-title" label="Preguntas frecuentes">
            Lo que suelen preguntarnos
          </SectionHeading>
        </div>
        {/* Native details/summary keeps the accordion keyboard accessible. */}
        <div className={styles.list}>
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className={styles.item}
              open={index === 0}
            >
              <summary className={styles.question}>
                {faq.question}
                <span className={styles.toggle} aria-hidden="true">
                  +
                </span>
              </summary>
              <p className={styles.answer}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
