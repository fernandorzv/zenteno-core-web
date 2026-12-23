import type { SiteContent } from '../data/types'
import styles from './Services.module.css'

interface ServicesProps {
  services: SiteContent['services']
}

export function Services({ services }: ServicesProps) {
  return (
    <section
      id="servicios"
      className={styles.section}
      aria-labelledby="servicios-title"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 id="servicios-title" className={styles.title}>
            {services.title}
          </h2>
          <p className={styles.lead}>{services.lead}</p>
        </div>
        <ul className={styles.list}>
          {services.items.map((service) => (
            <li key={service.title} className={styles.item}>
              <h3 className={styles.itemTitle}>{service.title}</h3>
              <p className={styles.itemText}>{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
