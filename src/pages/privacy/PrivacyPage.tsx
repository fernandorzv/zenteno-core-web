import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { privacyNotice } from '../../data/site'
import styles from './PrivacyPage.module.css'

/** Aviso de privacidad (LFPDPPP). Plain text page, no tracking. */
export function PrivacyPage() {
  return (
    <Section labelledBy="privacy-title">
      <article className={styles.wrap}>
        <SectionHeading
          id="privacy-title"
          label="Zenteno Core / Aviso de privacidad"
          as="h1"
        >
          {privacyNotice.title}
        </SectionHeading>
        <p className={styles.updated}>{privacyNotice.updated}</p>
        {privacyNotice.sections.map((section) => (
          <section key={section.title} className={styles.block}>
            <h2 className={styles.heading}>{section.title}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className={styles.text}>
                {text}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Section>
  )
}
