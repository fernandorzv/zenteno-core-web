import type { ReactNode } from 'react'
import styles from './SectionHeading.module.css'

type SectionHeadingProps = {
  id: string
  label?: string
  children: ReactNode
  onDark?: boolean
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  id,
  label,
  children,
  onDark = false,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div className={onDark ? styles.onDark : undefined}>
      {label && <p className={styles.label}>{label}</p>}
      <Tag id={id} className={Tag === 'h1' ? styles.display : styles.title}>
        {children}
      </Tag>
    </div>
  )
}
