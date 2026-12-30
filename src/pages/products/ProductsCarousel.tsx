import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './ProductsCarousel.module.css'

type ProductsCarouselProps = {
  /** Accessible name of the carousel. */
  label: string
  /** One chip label per card. */
  chips: string[]
  /** route: numbered stops joined by a line; goals: wrapped pills. */
  variant: 'route' | 'goals'
  /** Small heading above goal chips (e.g. "Quiero…"). */
  chipsHeading?: string
  /** Optional number shown in each route stop. */
  steps?: string[]
  renderCard: (index: number) => ReactNode
}

/**
 * Phone carousel for the products page: chips to jump to a card, swipe
 * between cards, and a peek arrow on the edge of the next card.
 */
export function ProductsCarousel({
  label,
  chips,
  variant,
  chipsHeading,
  steps,
  renderCard,
}: ProductsCarouselProps) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  // Cards animate only once the carousel is on screen (as on the home page).
  const [visible, setVisible] = useState(false)
  const count = chips.length
  const isLast = active === count - 1

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      const first = cardRefs.current[0]
      const card = cardRefs.current[index]
      if (!track || !first || !card) return
      track.scrollTo({
        left: card.offsetLeft - first.offsetLeft,
        behavior: reduced ? 'auto' : 'smooth',
      })
    },
    [reduced],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const [a, b] = cardRefs.current
        if (!a || !b) return
        const step = b.offsetLeft - a.offsetLeft
        setActive(
          Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / step))),
        )
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
    }
  }, [count])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={styles.carousel}
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
    >
      <div className={variant === 'route' ? styles.route : styles.goals}>
        {chipsHeading && <p className={styles.chipsHeading}>{chipsHeading}</p>}
        {chips.map((chip, index) => (
          <span key={chip} className={styles.chipWrap}>
            {variant === 'route' && index > 0 && (
              <span
                className={[styles.line, index <= active ? styles.lineOn : '']
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden="true"
              />
            )}
            <button
              type="button"
              className={[
                variant === 'route' ? styles.stop : styles.chip,
                index === active ? styles.selected : '',
                index < active ? styles.done : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-pressed={index === active}
              onClick={() => goTo(index)}
            >
              {variant === 'route' && (
                <span className={styles.stopNum}>
                  {steps?.[index] ?? index + 1}
                </span>
              )}
              {chip}
            </button>
          </span>
        ))}
      </div>

      <div className={styles.stage}>
        <div ref={trackRef} className={styles.track}>
          {chips.map((chip, index) => (
            <article
              key={chip}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className={[
                styles.card,
                index === active && (visible || reduced) ? styles.active : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-roledescription="tarjeta"
              aria-label={`${index + 1} de ${count}`}
              aria-hidden={index !== active}
              inert={index !== active}
            >
              <div className={styles.cardInner}>{renderCard(index)}</div>
            </article>
          ))}
        </div>
        <button
          type="button"
          className={styles.peek}
          aria-label={isLast ? 'Volver al primero' : 'Siguiente'}
          onClick={() => goTo(isLast ? 0 : active + 1)}
        >
          {isLast ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
      <p className={styles.srOnly} aria-live="polite">
        {active + 1} de {count}
      </p>
    </div>
  )
}
