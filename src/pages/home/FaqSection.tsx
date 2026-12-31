import { Link } from 'react-router'
import { Reveal } from '../../components/Reveal'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { faqIntro, faqs } from '../../data/site'
import type { Faq } from '../../data/types'
import styles from './FaqSection.module.css'

type FaqSectionProps = {
  label?: string
  title?: string
  items?: Faq[]
}

export function FaqSection({
  label = faqIntro.label,
  title = faqIntro.title,
  items = faqs,
}: FaqSectionProps) {
  return (
    <Section tone="white" labelledBy="faq-title">
      <div className={styles.layout}>
        <Reveal delay={0} className={styles.intro}>
          <SectionHeading id="faq-title" label={label}>
            {title}
          </SectionHeading>
          <p className={styles.more}>
            {faqIntro.moreLead}{' '}
            <Link to={faqIntro.moreTo} className={styles.moreLink}>
              {faqIntro.moreCta} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </Reveal>

        {/* Native details/summary keeps the accordion keyboard accessible without JS. */}
        <Reveal delay={1} className={styles.list}>
          {items.map((faq, index) => (
            <details
              key={faq.question}
              className={styles.item}
              open={index === 0}
            >
              <summary className={styles.question}>
                {faq.question}
                <span className={styles.toggle} aria-hidden="true">
                  <span className={styles.plus}>+</span>
                  <span className={styles.minus}>−</span>
                </span>
              </summary>
              <p className={styles.answer}>{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
