import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'light' | 'glass'

type CommonProps = {
  children: ReactNode
  variant?: Variant
  /** Shows a trailing arrow; on by default as part of the v3 button style. */
  arrow?: boolean
  size?: 'md' | 'sm'
  fullWidth?: boolean
}

type ButtonProps = CommonProps &
  (
    | { to: string; href?: never; onClick?: never; type?: never }
    | { href: string; to?: never; onClick?: never; type?: never }
    | {
        onClick?: () => void
        type?: 'button' | 'submit'
        to?: never
        href?: never
      }
  )

export function Button({
  children,
  variant = 'primary',
  arrow = true,
  size = 'md',
  fullWidth = false,
  ...target
}: ButtonProps) {
  const className = [
    styles.button,
    styles[variant],
    size === 'sm' ? styles.small : '',
    fullWidth ? styles.fullWidth : '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {children}
      {arrow && (
        <span aria-hidden="true" className={styles.arrow}>
          →
        </span>
      )}
    </>
  )

  if (target.to !== undefined) {
    return (
      <Link to={target.to} className={className}>
        {content}
      </Link>
    )
  }
  if (target.href !== undefined) {
    return (
      <a href={target.href} className={className}>
        {content}
      </a>
    )
  }
  return (
    <button
      type={target.type ?? 'button'}
      onClick={target.onClick}
      className={className}
    >
      {content}
    </button>
  )
}
