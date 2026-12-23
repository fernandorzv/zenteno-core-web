import logo from '../assets/zenteno-core-logo.png'
import type { NavLink } from '../data/types'
import styles from './Header.module.css'

interface HeaderProps {
  name: string
  links: NavLink[]
  cta: NavLink
}

export function Header({ name, links, cta }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand}>
          <img src={logo} alt={name} width={179} height={52} />
        </a>
        <nav aria-label="Principal" className={styles.nav}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
          <a href={cta.href} className={styles.cta}>
            {cta.label}
          </a>
        </nav>
      </div>
    </header>
  )
}
