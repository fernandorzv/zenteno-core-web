import type { ElementType, ReactNode } from 'react'
import styles from './Card.module.css'

type CardProps = {
  children: ReactNode
  /** light: white card on light surfaces; glass: translucent card on dark. */
  variant?: 'light' | 'glass'
  as?: ElementType
  className?: string
}

export function Card({
  children,
  variant = 'light',
  as: Tag = 'article',
  className,
}: CardProps) {
  return (
    <Tag className={[styles.card, styles[variant], className].join(' ')}>
      {children}
    </Tag>
  )
}
