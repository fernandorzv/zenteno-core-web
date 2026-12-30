import type { ReactNode } from 'react'
import type { PageIntro as PageIntroContent } from '../data/types'
import { IntroWave } from './IntroWave'
import styles from './PageIntro.module.css'

type PageIntroProps = PageIntroContent & {
  layout?: 'stacked' | 'split'
  titleSize?: 'lg' | 'md'
  children?: ReactNode
}

/** Aqua header card with the data wave that opens every interior page. */
export function PageIntro({
  label,
  title,
  line,
  layout = 'stacked',
  titleSize = 'lg',
  children,
}: PageIntroProps) {
  const isSplit = layout === 'split'
  const titleClassName =
    titleSize === 'md' ? `${styles.title} ${styles.titleMd}` : styles.title

  return (
    <section
      aria-labelledby="page-title"
      className={[styles.intro, isSplit ? styles.split : '']
        .filter(Boolean)
        .join(' ')}
    >
      <IntroWave />
      <div className={styles.inner}>
        {isSplit ? (
          <div className={styles.splitGrid}>
            <div className={styles.splitLeft}>
              <p className={styles.label}>{label}</p>
              <h1 id="page-title" className={titleClassName}>
                {title}
              </h1>
            </div>
            <div className={styles.splitRight}>
              <p className={styles.line}>{line}</p>
              {children && <div className={styles.extra}>{children}</div>}
            </div>
          </div>
        ) : (
          <>
            <p className={styles.label}>{label}</p>
            <h1 id="page-title" className={titleClassName}>
              {title}
            </h1>
            <p className={styles.line}>{line}</p>
            {children && <div className={styles.extra}>{children}</div>}
          </>
        )}
      </div>
    </section>
  )
}
