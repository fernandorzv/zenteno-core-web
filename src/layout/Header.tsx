import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useAssistant } from '../assistant/assistantContext'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { nav } from '../data/site'
import { useScrolled } from '../hooks/useScrolled'
import logo from '../assets/zenteno-core-logo.png'
import styles from './Header.module.css'

export function Header() {
  const { pathname } = useLocation()
  const { open } = useAssistant()
  const scrolled = useScrolled()
  // Remembering the path the menu was opened on closes it on navigation
  // without an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const menuOpen = menuPath === pathname

  const openAssistant = () => {
    setMenuPath(null)
    open()
  }

  return (
    <header
      className={[
        styles.header,
        scrolled ? styles.scrolled : '',
        menuOpen ? styles.expanded : '',
      ].join(' ')}
    >
      <div className={styles.bar}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="Zenteno Core, inicio" width={158} height={46} />
        </Link>

        <nav aria-label="Principal" className={styles.nav}>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.cta}>
          <Button size="sm" onClick={openAssistant}>
            Habla con un experto
          </Button>
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuPath(menuOpen ? null : pathname)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Menú móvil" className={styles.mobile}>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? `${styles.mobileLink} ${styles.mobileActive}`
                  : styles.mobileLink
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className={styles.mobileCta}>
            <Button fullWidth onClick={openAssistant}>
              Habla con un experto
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
