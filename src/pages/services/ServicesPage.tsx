import { Link } from 'react-router'
import { Icon } from '../../components/Icon'
import { Reveal } from '../../components/Reveal'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import {
  pageIntros,
  services,
  servicesCta,
  servicesPage,
} from '../../data/site'
import { PageIntro } from '../../layout/PageIntro'
import { CtaSection } from '../home/CtaSection'
import styles from './ServicesPage.module.css'

export function ServicesPage() {
  return (
    <>
      <PageIntro {...pageIntros.servicios} />

      <Section tone="white" labelledBy="services-title">
        <div className={styles.head}>
          <SectionHeading id="services-title" label={servicesPage.label}>
            {servicesPage.title}
          </SectionHeading>
          <p className={styles.lead}>{servicesPage.text}</p>
        </div>

        <ul className={styles.grid}>
          {services.map((service, index) => (
            <li key={service.title} className={styles.item}>
              <Reveal delay={(index % 3) as 0 | 1 | 2} className={styles.card}>
                <span className={styles.iconTile} aria-hidden="true">
                  <Icon name={service.icon} size={22} />
                </span>
                <div className={styles.text}>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.description}>{service.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Link to={servicesPage.link.to} className={styles.more}>
          {servicesPage.link.label} <span aria-hidden="true">→</span>
        </Link>
      </Section>

      <CtaSection content={servicesCta} />
    </>
  )
}
