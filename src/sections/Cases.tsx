import type { SiteContent } from '../data/types'
import styles from './Cases.module.css'

interface CasesProps {
  cases: SiteContent['cases']
}

export function Cases({ cases }: CasesProps) {
  return (
    <section
      id="casos"
      className={styles.section}
      aria-labelledby="casos-title"
    >
      <div className="container">
        <h2 id="casos-title" className={styles.title}>
          {cases.title}
        </h2>
        <div className={styles.grid}>
          {cases.items.map((item) => (
            <article key={item.title} className={styles.card}>
              <p className={styles.client}>{item.client}</p>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.summary}>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
