import type { ReactNode } from 'react'
import styles from './ButtonLink.module.css'

interface ButtonLinkProps {
  href: string
  variant?: 'primary' | 'secondary' | 'light'
  external?: boolean
  children: ReactNode
}

export function ButtonLink({
  href,
  variant = 'primary',
  external = false,
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
