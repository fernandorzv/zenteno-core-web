import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { transform } from '../../data/site'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './TransformSection.module.css'

const AUTOPLAY_MS = 8000
const LAST = transform.areas.length - 1

/**
 * "Hoy → Zenteno Core → Resultado" card per area. Mobile: swipeable
 * carousel with named chips and arrows. Desktop: the same three beats laid
 * out horizontally, auto-advancing until the visitor picks an area.
 */
export function TransformSection() {
  const desktop = useMediaQuery('(min-width: 900px)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [seen, setSeen] = useState<number[]>([])
  const [interacted, setInteracted] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const chipsRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const chipRefs = useRef<Array<HTMLButtonElement | null>>([])
  const frame = useRef(0)

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const chips = chipsRef.current
    const chip = chipRefs.current[index]
    if (!chips || !chip) return
    chips.scrollTo({
      left: chip.offsetLeft - chips.offsetLeft - 22,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [index, reduced])

  const go = (next: number) => {
    const target = Math.max(0, Math.min(LAST, next))
    const track = trackRef.current
    const card = cardRefs.current[target]
    if (track && card) {
      track.scrollTo({
        left: card.offsetLeft - cardRefs.current[0]!.offsetLeft,
        behavior: reduced ? 'auto' : 'smooth',
      })
    }
    setIndex((current) => {
      if (current !== target) setSeen((list) => [...list, current])
      return target
    })
  }

  const pick = (next: number) => {
    setInteracted(true)
    go(next)
  }

  useEffect(() => {
    if (!desktop || reduced || !visible || interacted) return
    const timer = window.setTimeout(
      () => go(index === LAST ? 0 : index + 1),
      AUTOPLAY_MS,
    )
    return () => window.clearTimeout(timer)
    // go only reads refs and setters; index drives the cycle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desktop, reduced, visible, interacted, index])

  const onScroll = () => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const track = trackRef.current
      const first = cardRefs.current[0]
      const second = cardRefs.current[1]
      if (!track || !first || !second) return
      const step = second.offsetLeft - first.offsetLeft
      const next = Math.max(
        0,
        Math.min(LAST, Math.round(track.scrollLeft / step)),
      )
      setIndex((current) => {
        if (current !== next) setSeen((list) => [...list, current])
        return next
      })
    })
  }

  const onChipsKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = event.key === 'ArrowRight' ? index + 1 : index - 1
    pick(next)
    chipRefs.current[Math.max(0, Math.min(LAST, next))]?.focus()
  }

  return (
    <Section
      tone="white"
      labelledBy="transform-title"
      className={styles.section}
    >
      <div ref={rootRef} className={styles.root}>
        <div className={styles.head}>
          <SectionHeading id="transform-title" label={transform.label}>
            {transform.title}{' '}
            <span className={styles.highlight}>{transform.highlight}</span>
          </SectionHeading>
          <p className={styles.lead}>{transform.text}</p>
        </div>

        <div
          ref={chipsRef}
          className={styles.chips}
          role="group"
          aria-label={transform.areasLabel}
          onKeyDown={onChipsKey}
        >
          {transform.areas.map((area, i) => (
            <button
              key={area.id}
              ref={(el) => {
                chipRefs.current[i] = el
              }}
              type="button"
              className={styles.chip}
              aria-current={i === index ? 'true' : undefined}
              aria-controls="transform-track"
              onClick={() => pick(i)}
            >
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {area.label}
            </button>
          ))}
        </div>

        <div className={styles.stage}>
          <div
            id="transform-track"
            ref={trackRef}
            className={styles.track}
            aria-roledescription="carrusel"
            aria-label={transform.areasLabel}
            onScroll={onScroll}
            onTouchStart={() => setInteracted(true)}
          >
            {transform.areas.map((area, i) => {
              const state =
                visible && i === index
                  ? styles.active
                  : seen.includes(i)
                    ? styles.seen
                    : ''
              return (
                <article
                  key={area.id}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  className={[styles.card, state].filter(Boolean).join(' ')}
                  aria-roledescription="diapositiva"
                  aria-label={`${i + 1} de ${LAST + 1}: ${area.label}`}
                  aria-hidden={i === index ? undefined : true}
                  inert={i === index ? undefined : true}
                >
                  <ol className={styles.timeline}>
                    <li className={`${styles.step} ${styles.today}`}>
                      <span className={styles.node} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 7v6M12 17h.01" />
                        </svg>
                      </span>
                      <div className={styles.body}>
                        <p className={styles.kicker}>{transform.todayLabel}</p>
                        <p className={styles.text}>{area.today}</p>
                      </div>
                    </li>
                    <li className={`${styles.step} ${styles.action}`}>
                      <span className={styles.node} aria-hidden="true">
                        <img
                          src="/apple-touch-icon.png"
                          alt=""
                          width={34}
                          height={34}
                        />
                      </span>
                      <div className={styles.body}>
                        <p className={styles.kicker}>{transform.actionLabel}</p>
                        <p className={styles.text}>{area.action}</p>
                      </div>
                    </li>
                    <li className={`${styles.step} ${styles.result}`}>
                      <span className={styles.node} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <div className={styles.resultBox}>
                        <p className={styles.kicker}>{transform.resultLabel}</p>
                        <p className={styles.text}>{area.result}</p>
                      </div>
                    </li>
                  </ol>
                  <Link to="/productos" className={styles.products}>
                    {transform.productsPrefix} {area.products}{' '}
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              )
            })}
          </div>

          <div className={styles.arrows}>
            {desktop ? (
              <>
                <button
                  type="button"
                  className={styles.arrow}
                  aria-label={transform.prevLabel}
                  aria-disabled={index === 0}
                  aria-controls="transform-track"
                  onClick={() => index > 0 && pick(index - 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={styles.arrow}
                  aria-label={transform.nextLabel}
                  aria-disabled={index === LAST}
                  aria-controls="transform-track"
                  onClick={() => index < LAST && pick(index + 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </>
            ) : (
              <button
                type="button"
                className={[
                  styles.arrow,
                  styles.peek,
                  index === LAST ? styles.peekStart : '',
                  interacted ? '' : styles.hint,
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={
                  index === LAST ? transform.restartLabel : transform.nextLabel
                }
                aria-controls="transform-track"
                onClick={() => pick(index === LAST ? 0 : index + 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {index === LAST ? (
                    <path d="M9 14l-4-4 4-4M5 10h10a4 4 0 0 1 0 8h-2" />
                  ) : (
                    <path d="M9 6l6 6-6 6" />
                  )}
                </svg>
              </button>
            )}
            <p className={styles.count} aria-live="polite">
              {index + 1} de {LAST + 1}: {transform.areas[index].label}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
