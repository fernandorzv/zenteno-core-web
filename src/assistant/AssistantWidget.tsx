import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { Icon } from '../components/Icon'
import { assistant, contact } from '../data/site'
import markWhite from '../assets/zenteno-core-mark-white.png'
import { useAssistant } from './assistantContext'
import { GuidedChat } from './GuidedChat'
import styles from './AssistantWidget.module.css'

export function AssistantWidget() {
  const { isOpen, close, toggle } = useAssistant()
  const panelRef = useRef<HTMLDivElement>(null)
  const fabRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const { pathname } = useLocation()
  const [covered, setCovered] = useState({ path: '', on: false })

  // On phones the launcher steps aside where the page already carries its
  // own main action: the home hero and any area marked data-assistant-clear.
  useEffect(() => {
    const selector =
      pathname === '/'
        ? '[aria-labelledby="hero-title"], [data-assistant-clear]'
        : '[data-assistant-clear]'
    const targets = [...document.querySelectorAll(selector)]
    if (targets.length === 0) return
    const inView = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inView.add(entry.target)
          else inView.delete(entry.target)
        })
        setCovered({ path: pathname, on: inView.size > 0 })
      },
      { threshold: 0.25 },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!isOpen) return
    panelRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        fabRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close])

  // Contact already embeds the same conversation: no second assistant there.
  if (pathname === '/contacto') return null

  return (
    <>
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          className={styles.panel}
        >
          <div className={styles.head}>
            <span className={styles.avatar}>
              <img src={markWhite} alt="" width={22} height={22} />
            </span>
            <div className={styles.headText}>
              <p id={titleId} className={styles.title}>
                {assistant.name}
              </p>
              <p className={styles.status}>
                <span className={styles.dot} aria-hidden="true" />
                {assistant.status}
              </p>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={close}
              aria-label="Cerrar asistente"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <GuidedChat variant="panel" />

          {contact.whatsapp && (
            <div className={styles.actions}>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                className={styles.secondaryAction}
              >
                Continuar por WhatsApp
              </a>
            </div>
          )}
        </div>
      )}

      <div
        className={[
          styles.launcher,
          covered.on && covered.path === pathname && !isOpen
            ? styles.launcherHidden
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <button
          ref={fabRef}
          type="button"
          className={styles.fab}
          onClick={toggle}
          aria-expanded={isOpen}
          aria-label={
            isOpen ? 'Cerrar asistente' : `Abrir asistente: ${assistant.teaser}`
          }
        >
          <Icon name={isOpen ? 'close' : 'chat'} size={26} />
        </button>
        {!isOpen && (
          <span className={styles.teaser} aria-hidden="true">
            {assistant.teaser}
          </span>
        )}
      </div>
    </>
  )
}
