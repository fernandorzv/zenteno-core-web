import { Card } from '../../components/Card'
import { IconBadge } from '../../components/IconBadge'
import { Section } from '../../components/Section'
import { TagList } from '../../components/TagList'
import { pageIntros, services } from '../../data/site'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { PageIntro } from '../../layout/PageIntro'
import styles from './ServicesPage.module.css'

export function ServicesPage() {
  useDocumentTitle('Servicios')

  return (
    <>
      <PageIntro {...pageIntros.servicios} />

      <Section tone="aqua" label="Servicios">
        <div className={styles.grid}>
          {services.map((service, index) => (
            <Card key={service.title}>
              <div className={styles.top}>
                <IconBadge name={service.icon} />
                <span className={styles.number}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h2 className={styles.title}>{service.title}</h2>
              <p className={styles.text}>{service.description}</p>
              <TagList tags={service.tags} label="Tecnologías" />
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
