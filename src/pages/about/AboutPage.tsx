import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { TagList } from '../../components/TagList'
import { about, contact, founder, movements, pageIntros } from '../../data/site'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { PageIntro } from '../../layout/PageIntro'
import styles from './AboutPage.module.css'

export function AboutPage() {
  useDocumentTitle('Nosotros')

  return (
    <>
      <PageIntro {...pageIntros.nosotros} />

      <Section label="Quiénes somos">
        <p className={styles.statement}>{about.statement}</p>
      </Section>

      <Section tone="aqua" labelledBy="founder-title">
        <Card as="div" className={styles.founder}>
          {/* TODO: replace with the founder's photo. */}
          <div className={styles.photo} aria-hidden="true">
            Foto del fundador
          </div>
          <div className={styles.founderBody}>
            <p className={styles.label}>Fundador</p>
            <h2 id="founder-title" className={styles.name}>
              {founder.name}
            </h2>
            <p className={styles.role}>{founder.role}</p>
            <p className={styles.bio}>{founder.bio}</p>
            <TagList tags={founder.skills} label="Especialidades" />
            {contact.linkedin && (
              <div className={styles.linkedin}>
                <Button href={contact.linkedin} variant="secondary">
                  LinkedIn
                </Button>
              </div>
            )}
          </div>
        </Card>
      </Section>

      <Section labelledBy="method-title">
        <SectionHeading id="method-title" label="Método">
          Cómo trabajamos
        </SectionHeading>
        <ol className={styles.timeline}>
          {movements.map((movement, index) => (
            <li key={movement.name} className={styles.stage}>
              <span className={styles.node} aria-hidden="true" />
              <span className={styles.number}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.stageName}>{movement.name}</h3>
              <p className={styles.stageLine}>{movement.line}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
