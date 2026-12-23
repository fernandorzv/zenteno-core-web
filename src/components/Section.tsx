import type { ReactNode } from 'react'
import styles from './Section.module.css'

type SectionProps = {
  children: ReactNode
  /** white: plain page band; aqua/dark: floating rounded card. */
  tone?: 'white' | 'aqua' | 'dark'
  labelledBy?: string
  label?: string
  className?: string
}

export function Section({
  children,
  tone = 'white',
  labelledBy,
  label,
  className,
}: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={[styles.section, styles[tone], className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.inner}>{children}</div>
    </section>
  )
}
