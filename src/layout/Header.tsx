import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Icon } from '../components/Icon'
import { useAssistant } from '../assistant/assistantContext'
import { headerCta, nav } from '../data/site'
import styles from './Header.module.css'

const COMPACT_THRESHOLD = 40
const HIDE_MIN_SCROLL_Y = 500
const HIDE_DOWN_THRESHOLD = 80
const SHOW_UP_THRESHOLD = 8

type ScrollState = {
  compact: boolean
  hidden: boolean
}

export function Header() {
  const { pathname } = useLocation()
  // Remembering the path the menu was opened on closes it on navigation
  // without an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const menuOpen = menuPath === pathname
  const menuOpenRef = useRef(menuOpen)

  const [scrollState, setScrollState] = useState<ScrollState>(() => ({
    compact:
      typeof window !== 'undefined'
        ? window.scrollY > COMPACT_THRESHOLD
        : false,
    hidden: false,
  }))

  useEffect(() => {
    menuOpenRef.current = menuOpen
  }, [menuOpen])

  useEffect(() => {
    let lastY = Math.max(window.scrollY, 0)
    let direction: 'up' | 'down' | null = null
    let accumulated = 0

    const handleScroll = () => {
      const y = Math.max(window.scrollY, 0)
      const delta = y - lastY
      lastY = y

      const nextCompact = y > COMPACT_THRESHOLD

      if (menuOpenRef.current) {
        direction = null
        accumulated = 0
        setScrollState((prev) =>
          prev.compact === nextCompact && !prev.hidden
            ? prev
            : { compact: nextCompact, hidden: false },
        )
        return
      }

      if (delta === 0) {
        return
      }

      const nextDirection: 'up' | 'down' = delta > 0 ? 'down' : 'up'
      if (nextDirection !== direction) {
        direction = nextDirection
        accumulated = Math.abs(delta)
      } else {
        accumulated += Math.abs(delta)
      }

      setScrollState((prev) => {
        let nextHidden = prev.hidden

        if (y < HIDE_MIN_SCROLL_Y) {
          nextHidden = false
        } else if (
          nextDirection === 'down' &&
          accumulated > HIDE_DOWN_THRESHOLD
        ) {
          nextHidden = true
        } else if (nextDirection === 'up' && accumulated > SHOW_UP_THRESHOLD) {
          nextHidden = false
        }

        if (prev.compact === nextCompact && prev.hidden === nextHidden) {
          return prev
        }

        return { compact: nextCompact, hidden: nextHidden }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isCompact = !menuOpen && scrollState.compact
  const isHidden = !menuOpen && scrollState.hidden

  const { open: openAssistant } = useAssistant()

  // Contact already embeds the conversation: take the visitor to it.
  // Everywhere else, open the floating assistant.
  const handleOpenAssistant = () => {
    setMenuPath(null)
    if (pathname === '/contacto') {
      const chat = document.getElementById('chat')
      chat?.scrollIntoView({ block: 'center' })
      chat?.querySelector<HTMLElement>('button, input')?.focus({
        preventScroll: true,
      })
      return
    }
    openAssistant()
  }

  const headerClassName = [
    styles.header,
    isCompact ? styles.compact : '',
    isHidden ? styles.hidden : '',
    menuOpen ? styles.expanded : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header role="banner" className={headerClassName}>
      <div className={styles.pill}>
        <div className={styles.bar}>
          <Link
            to="/"
            className={styles.logo}
            aria-label="Zenteno Core, inicio"
          >
            <img
              src="/apple-touch-icon.png"
              alt=""
              width={48}
              height={48}
              className={styles.logoMark}
            />
            <span className={styles.wordmark}>ZENTENO CORE</span>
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

          <button
            type="button"
            className={`${styles.ctaButton} ${styles.desktopCta}`}
            onClick={handleOpenAssistant}
          >
            {headerCta}
            <span aria-hidden="true">→</span>
          </button>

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
          <nav
            id="mobile-menu"
            aria-label="Menú móvil"
            className={styles.mobile}
          >
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.mobileLink} ${styles.active}`
                    : styles.mobileLink
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              className={`${styles.ctaButton} ${styles.mobileCta}`}
              onClick={handleOpenAssistant}
            >
              {headerCta}
              <span aria-hidden="true">→</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
