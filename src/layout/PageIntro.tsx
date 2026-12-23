import type { PageIntro as PageIntroContent } from '../data/types'
import styles from './PageIntro.module.css'

/** Petrol header card that opens every interior page. */
export function PageIntro({ label, title, line }: PageIntroContent) {
  return (
    <section aria-labelledby="page-title" className={styles.intro}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.label}>{label}</p>
        <h1 id="page-title" className={styles.title}>
          {title}
        </h1>
        <p className={styles.line}>{line}</p>
      </div>
    </section>
  )
}
