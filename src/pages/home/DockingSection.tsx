import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { docking } from '../../data/site'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './DockingSection.module.css'

/** Stars that light up in gold once the station is running. */
const STARS: Array<[number, number, number]> = [
  [62, 54, 1.4],
  [148, 30, 1.1],
  [236, 62, 1.3],
  [338, 88, 1.5],
  [26, 128, 1.1],
  [300, 170, 1.2],
  [378, 196, 1],
  [122, 210, 1],
]

/** Moves the module toward the station as the card nears the viewport centre. */
function useDockingScroll(
  cardRef: React.RefObject<HTMLDivElement | null>,
  reduced: boolean,
) {
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const mod = card.querySelector<SVGGElement>('[data-part="mod"]')
    const guide = card.querySelector<SVGLineElement>('[data-part="guide"]')
    const reticle = card.querySelector<SVGGElement>('[data-part="reticle"]')
    if (!mod || !guide || !reticle) return

    let last = -1
    let timer = 0
    let frame = 0

    const set = (p: number) => {
      const y = 12 + (1 - p) * -150
      mod.setAttribute('transform', `translate(0 ${y.toFixed(1)})`)
      guide.style.opacity = (p < 1 ? 0.7 * (1 - p * 0.6) : 0).toFixed(2)
      reticle.setAttribute(
        'transform',
        `translate(200 279) scale(${(1.9 - 0.9 * p).toFixed(3)}) translate(-200 -279)`,
      )
      reticle.style.opacity = (0.35 + 0.65 * p).toFixed(2)
      card.classList.toggle(styles.docked, p >= 0.995)
      if (Math.abs(p - last) > 0.002) {
        card.classList.add(styles.moving)
        window.clearTimeout(timer)
        timer = window.setTimeout(
          () => card.classList.remove(styles.moving),
          180,
        )
      }
      last = p
    }

    if (reduced) {
      set(1)
      return
    }

    const update = () => {
      const rect = card.getBoundingClientRect()
      const vh = window.innerHeight
      const centre = rect.top + rect.height / 2
      const target = vh * 0.55
      set(Math.min(1, Math.max(0, 1 - (centre - target) / (vh * 0.55))))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [cardRef, reduced])
}

/**
 * "Sin empezar de cero": a Zenteno Core module docks onto the station that
 * stands for the client's company. On docking, the ring it brings unfolds into
 * the station's own ring, which then gains power, panels and light.
 * The metaphor says we add to what exists without revealing how.
 */
export function DockingSection() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const cardRef = useRef<HTMLDivElement>(null)
  useDockingScroll(cardRef, reduced)

  return (
    <Section tone="white" labelledBy="docking-title">
      <div className={styles.layout}>
        <div>
          <SectionHeading id="docking-title" label={docking.label}>
            {docking.title}
          </SectionHeading>
          <p className={styles.lead}>{docking.text}</p>
          <ul className={styles.points}>
            {docking.points.map((point) => (
              <li key={point}>
                <span aria-hidden="true">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div ref={cardRef} className={styles.card}>
          <svg
            className={styles.scene}
            viewBox="0 0 400 460"
            role="img"
            aria-label={docking.imageLabel}
          >
            <defs>
              <radialGradient id="dk-sun" cx="16%" cy="10%" r="45%">
                <stop
                  offset="0"
                  stopColor="var(--dock-bff3ff)"
                  stopOpacity=".32"
                />
                <stop
                  offset="1"
                  stopColor="var(--dock-bff3ff)"
                  stopOpacity="0"
                />
              </radialGradient>
              <linearGradient id="dk-earth" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0"
                  stopColor="var(--dock-33b8e1)"
                  stopOpacity=".55"
                />
                <stop
                  offset=".08"
                  stopColor="var(--dock-1b8aa6)"
                  stopOpacity=".35"
                />
                <stop
                  offset=".5"
                  stopColor="var(--dock-063a50)"
                  stopOpacity=".2"
                />
                <stop
                  offset="1"
                  stopColor="var(--dock-042a3a)"
                  stopOpacity="0"
                />
              </linearGradient>
              <linearGradient id="dk-rim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--dock-e9fbff)" />
                <stop
                  offset=".45"
                  stopColor="var(--dock-7fd3ea)"
                  stopOpacity=".7"
                />
                <stop
                  offset="1"
                  stopColor="var(--dock-33b8e1)"
                  stopOpacity=".12"
                />
              </linearGradient>
              <linearGradient id="dk-hub" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--dock-1d6f8c)" />
                <stop offset=".35" stopColor="var(--dock-0d4a62)" />
                <stop offset="1" stopColor="var(--dock-062f40)" />
              </linearGradient>
              <linearGradient id="dk-hull" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--dock-ffffff)" />
                <stop offset=".4" stopColor="var(--dock-e3eef2)" />
                <stop offset="1" stopColor="var(--dock-9db6bf)" />
              </linearGradient>
              <linearGradient id="dk-band" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--dock-0f4d66)" />
                <stop offset="1" stopColor="var(--dock-05293a)" />
              </linearGradient>
              <linearGradient id="dk-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--dock-5d8796)" />
                <stop offset=".45" stopColor="var(--dock-2b6275)" />
                <stop offset="1" stopColor="var(--dock-123f51)" />
              </linearGradient>
              <linearGradient id="dk-wallg" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--dock-3f6f80)" />
                <stop offset=".5" stopColor="var(--dock-1b5064)" />
                <stop offset="1" stopColor="var(--dock-0b3446)" />
              </linearGradient>
              <linearGradient id="dk-hubg" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--dock-4d7d8d)" />
                <stop offset=".4" stopColor="var(--dock-1f5a6e)" />
                <stop offset="1" stopColor="var(--dock-0a3446)" />
              </linearGradient>
              <linearGradient id="dk-metal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--dock-e3eef2)" />
                <stop offset="1" stopColor="var(--dock-7f9aa4)" />
              </linearGradient>
              <linearGradient id="dk-solar" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--dock-1f6f92)" />
                <stop offset="1" stopColor="var(--dock-0b3c55)" />
              </linearGradient>
              <radialGradient id="dk-haloG">
                <stop
                  offset="0"
                  stopColor="var(--dock-33b8e1)"
                  stopOpacity=".45"
                />
                <stop
                  offset=".6"
                  stopColor="var(--dock-33b8e1)"
                  stopOpacity=".12"
                />
                <stop
                  offset="1"
                  stopColor="var(--dock-33b8e1)"
                  stopOpacity="0"
                />
              </radialGradient>
              <filter id="dk-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" />
              </filter>
              <filter
                id="dk-soft"
                x="-20%"
                y="-200%"
                width="140%"
                height="500%"
              >
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>
            <g fill="var(--dock-cfefff)">
              <circle cx="318" cy="48" r="1.1" opacity=".7" />
              <circle cx="352" cy="132" r=".9" opacity=".5" />
              <circle cx="46" cy="196" r="1" opacity=".45" />
              <circle cx="270" cy="96" r=".8" opacity=".4" />
              <circle cx="96" cy="300" r=".9" opacity=".35" />
              <circle cx="364" cy="236" r="1.1" opacity=".5" />
            </g>

            <circle cx="200" cy="1250" r="830" fill="url(#dk-earth)" />
            <circle
              cx="200"
              cy="1250"
              r="830"
              fill="none"
              stroke="var(--dock-5fd6f5)"
              strokeWidth="6"
              opacity=".55"
              filter="url(#dk-soft)"
            />
            <circle
              cx="200"
              cy="1250"
              r="830"
              fill="none"
              stroke="var(--dock-bff3ff)"
              strokeWidth="1.2"
              opacity=".9"
            />
            {/* Moments after docking the planet catches a golden glow. */}
            <circle
              className={styles.earthGlow}
              cx="200"
              cy="1250"
              r="830"
              fill="none"
              stroke="var(--dock-ffb13b)"
              strokeWidth="10"
              filter="url(#dk-soft)"
            />
            <circle
              className={styles.earthGlow}
              cx="200"
              cy="1250"
              r="830"
              fill="none"
              stroke="var(--dock-ffd66b)"
              strokeWidth="1.4"
            />
            <g className={styles.stars}>
              {STARS.map(([cx, cy, r], i) => (
                <circle
                  key={`${cx}-${cy}`}
                  className={styles.star}
                  cx={cx}
                  cy={cy}
                  r={r}
                  style={{ '--s': `${i * 0.12}s` } as CSSProperties}
                />
              ))}
            </g>
            <ellipse
              className={styles.halo}
              cx="200"
              cy="312"
              rx="190"
              ry="78"
              fill="url(#dk-haloG)"
            />
            <g className={styles.station}>
              <path
                d="M82.0 318.0 A118 33 0 0 1 318.0 318.0 L318.0 334.0 A118 33 0 0 0 82.0 334.0 Z"
                fill="var(--dock-0a3446)"
              />
              <rect
                className={styles.win}
                style={{ '--i': '11' } as CSSProperties}
                x="84.7"
                y="314.3"
                width="4.0"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '12' } as CSSProperties}
                x="97.6"
                y="305.7"
                width="5.8"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '13' } as CSSProperties}
                x="118.8"
                y="298.6"
                width="7.3"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '14' } as CSSProperties}
                x="146.5"
                y="293.5"
                width="8.4"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '15' } as CSSProperties}
                x="178.4"
                y="290.9"
                width="8.9"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '16' } as CSSProperties}
                x="212.0"
                y="290.8"
                width="8.9"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '17' } as CSSProperties}
                x="244.5"
                y="293.4"
                width="8.4"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '18' } as CSSProperties}
                x="273.3"
                y="298.5"
                width="7.3"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '19' } as CSSProperties}
                x="296.2"
                y="305.6"
                width="5.8"
                height="5"
                rx="1.2"
              />
              <rect
                className={styles.win}
                style={{ '--i': '20' } as CSSProperties}
                x="311.1"
                y="314.1"
                width="4.0"
                height="5"
                rx="1.2"
              />
              <path
                d="M48 318 a152 44 0 1 0 304 0 a152 44 0 1 0 -304 0 Z M82 318 a118 33 0 1 1 236 0 a118 33 0 1 1 -236 0 Z"
                fill="url(#dk-top)"
                fillRule="evenodd"
              />
              <g
                stroke="var(--dock-042a3a)"
                strokeOpacity=".55"
                strokeWidth="1"
              >
                <line x1="350.5" y1="324.1" x2="316.9" y2="322.6" />
                <line x1="338.5" y1="336.2" x2="307.5" y2="331.6" />
                <line x1="315.2" y1="346.7" x2="289.4" y2="339.5" />
                <line x1="282.6" y1="354.9" x2="264.1" y2="345.7" />
                <line x1="243.3" y1="360.2" x2="233.6" y2="349.6" />
                <line x1="200.5" y1="362.0" x2="200.4" y2="351.0" />
                <line x1="157.6" y1="360.3" x2="167.1" y2="349.7" />
                <line x1="118.2" y1="355.1" x2="136.5" y2="345.8" />
                <line x1="85.4" y1="346.9" x2="111.1" y2="339.7" />
                <line x1="61.9" y1="336.4" x2="92.8" y2="331.8" />
                <line x1="49.6" y1="324.4" x2="83.3" y2="322.8" />
                <line x1="49.5" y1="311.9" x2="83.1" y2="313.4" />
                <line x1="61.5" y1="299.8" x2="92.5" y2="304.4" />
                <line x1="84.8" y1="289.3" x2="110.6" y2="296.5" />
                <line x1="117.4" y1="281.1" x2="135.9" y2="290.3" />
                <line x1="156.7" y1="275.8" x2="166.4" y2="286.4" />
                <line x1="199.5" y1="274.0" x2="199.6" y2="285.0" />
                <line x1="242.4" y1="275.7" x2="232.9" y2="286.3" />
                <line x1="281.8" y1="280.9" x2="263.5" y2="290.2" />
                <line x1="314.6" y1="289.1" x2="288.9" y2="296.3" />
                <line x1="338.1" y1="299.6" x2="307.2" y2="304.2" />
                <line x1="350.4" y1="311.6" x2="316.7" y2="313.2" />
              </g>
              <circle
                cx="329.7"
                cy="328.7"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="313.8"
                cy="338.7"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="288.7"
                cy="347.0"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="256.5"
                cy="353.0"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="219.6"
                cy="356.1"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="181.2"
                cy="356.1"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="144.3"
                cy="353.1"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="111.9"
                cy="347.2"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="86.7"
                cy="338.9"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="70.6"
                cy="329.0"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="65.0"
                cy="318.1"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="70.3"
                cy="307.3"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="86.2"
                cy="297.3"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="111.3"
                cy="289.0"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="143.5"
                cy="283.0"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="180.4"
                cy="279.9"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="218.8"
                cy="279.9"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="255.7"
                cy="282.9"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="288.1"
                cy="288.8"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="313.3"
                cy="297.1"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="329.4"
                cy="307.0"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <circle
                cx="335.0"
                cy="317.9"
                r="1.6"
                fill="var(--dock-7fd3ea)"
                opacity=".35"
              />
              <ellipse
                cx="200"
                cy="318"
                rx="118"
                ry="33"
                fill="none"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".25"
              />
              <polygon
                points="342.7,325.4 334.3,333.8 317.6,331.4 325.0,324.3"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="329.7,336.8 313.4,344.2 299.4,340.1 313.6,333.9"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="306.2,346.6 283.4,352.4 273.0,347.0 293.0,342.2"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="274.0,354.1 246.6,357.8 240.8,351.6 264.9,348.5"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="235.9,358.7 206.0,360.0 205.3,353.5 231.5,352.4"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="194.9,360.0 165.0,358.8 169.3,352.4 195.5,353.5"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="154.3,357.9 126.7,354.2 135.8,348.6 160.0,351.7"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="117.4,352.5 94.5,346.8 107.6,342.3 127.6,347.2"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="87.1,344.4 70.7,337.0 86.8,334.1 101.2,340.3"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="66.1,334.1 57.5,325.7 75.2,324.5 82.7,331.6"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="55.8,322.5 55.7,313.8 73.7,314.4 73.7,321.8"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="57.3,310.6 65.7,302.2 82.4,304.6 75.0,311.7"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="70.3,299.2 86.6,291.8 100.6,295.9 86.4,302.1"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="93.8,289.4 116.6,283.6 127.0,289.0 107.0,293.8"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="126.0,281.9 153.4,278.2 159.2,284.4 135.1,287.5"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="164.1,277.3 194.0,276.0 194.7,282.5 168.5,283.6"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="205.1,276.0 235.0,277.2 230.7,283.6 204.5,282.5"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="245.7,278.1 273.3,281.8 264.2,287.4 240.0,284.3"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="282.6,283.5 305.5,289.2 292.4,293.7 272.4,288.8"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="312.9,291.6 329.3,299.0 313.2,301.9 298.8,295.7"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="333.9,301.9 342.5,310.3 324.8,311.5 317.3,304.4"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <polygon
                points="344.2,313.5 344.3,322.2 326.3,321.6 326.3,314.2"
                fill="var(--dock-7fd3ea)"
                fillOpacity=".06"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
                strokeWidth=".6"
              />
              <ellipse
                cx="200"
                cy="318"
                rx="146"
                ry="42"
                fill="none"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".22"
                strokeWidth=".7"
                strokeDasharray="1.5 3"
              />
              <g
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".55"
                strokeWidth=".8"
              >
                <line
                  x1="176.6"
                  y1="304.0"
                  x2="117.2"
                  y2="291.7"
                  strokeWidth="1.2"
                />
                <line
                  x1="175.4"
                  y1="309.9"
                  x2="116.0"
                  y2="297.6"
                  strokeWidth="1.2"
                />
                <line x1="176.6" y1="304.0" x2="168.8" y2="308.5" />
                <line x1="168.8" y1="308.5" x2="163.4" y2="301.3" />
                <line x1="163.4" y1="301.3" x2="155.6" y2="305.8" />
                <line x1="155.6" y1="305.8" x2="150.2" y2="298.5" />
                <line x1="150.2" y1="298.5" x2="142.4" y2="303.1" />
                <line x1="142.4" y1="303.1" x2="137.0" y2="295.8" />
                <line x1="137.0" y1="295.8" x2="129.2" y2="300.3" />
                <line x1="129.2" y1="300.3" x2="123.8" y2="293.1" />
                <line x1="123.8" y1="293.1" x2="116.0" y2="297.6" />
              </g>
              <g
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".55"
                strokeWidth=".8"
              >
                <line
                  x1="224.6"
                  y1="309.9"
                  x2="284.0"
                  y2="297.6"
                  strokeWidth="1.2"
                />
                <line
                  x1="223.4"
                  y1="304.0"
                  x2="282.8"
                  y2="291.7"
                  strokeWidth="1.2"
                />
                <line x1="224.6" y1="309.9" x2="230.0" y2="302.6" />
                <line x1="230.0" y1="302.6" x2="237.8" y2="307.1" />
                <line x1="237.8" y1="307.1" x2="243.2" y2="299.9" />
                <line x1="243.2" y1="299.9" x2="251.0" y2="304.4" />
                <line x1="251.0" y1="304.4" x2="256.4" y2="297.2" />
                <line x1="256.4" y1="297.2" x2="264.2" y2="301.7" />
                <line x1="264.2" y1="301.7" x2="269.6" y2="294.5" />
                <line x1="269.6" y1="294.5" x2="277.4" y2="299.0" />
                <line x1="277.4" y1="299.0" x2="282.8" y2="291.7" />
              </g>
              <g
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".55"
                strokeWidth=".8"
              >
                <line
                  x1="203.0"
                  y1="304.0"
                  x2="203.0"
                  y2="285.0"
                  strokeWidth="1.2"
                />
                <line
                  x1="197.0"
                  y1="304.0"
                  x2="197.0"
                  y2="285.0"
                  strokeWidth="1.2"
                />
                <line x1="203.0" y1="304.0" x2="197.0" y2="301.9" />
                <line x1="197.0" y1="301.9" x2="203.0" y2="299.8" />
                <line x1="203.0" y1="299.8" x2="197.0" y2="297.7" />
                <line x1="197.0" y1="297.7" x2="203.0" y2="295.6" />
                <line x1="203.0" y1="295.6" x2="197.0" y2="293.4" />
                <line x1="197.0" y1="293.4" x2="203.0" y2="291.3" />
                <line x1="203.0" y1="291.3" x2="197.0" y2="289.2" />
                <line x1="197.0" y1="289.2" x2="203.0" y2="287.1" />
                <line x1="203.0" y1="287.1" x2="197.0" y2="285.0" />
              </g>
              {/* Solar panels outside the ring: hidden until the module docks, then they grow and light up. */}
              <g className={styles.solar}>
                <line
                  x1="286.0"
                  y1="290.4"
                  x2="291.8"
                  y2="288.1"
                  stroke="var(--dock-9fc4cf)"
                  strokeWidth="1.8"
                />
                <g transform="matrix(0.5736 -0.2371 0.8192 0.3556 291.77 288.06)">
                  <g className={styles.solarGrow}>
                    <rect
                      x="0"
                      y="-14"
                      width="152"
                      height="28"
                      fill="url(#dk-solar)"
                      stroke="var(--dock-7fd3ea)"
                      strokeOpacity=".85"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                      className={styles.solarFrame}
                    />
                    <g
                      className={styles.solarCells}
                      strokeWidth=".6"
                      vectorEffect="non-scaling-stroke"
                    >
                      <line x1="19" y1="-14" x2="19" y2="14" />
                      <line x1="38" y1="-14" x2="38" y2="14" />
                      <line x1="57" y1="-14" x2="57" y2="14" />
                      <line x1="76" y1="-14" x2="76" y2="14" />
                      <line x1="95" y1="-14" x2="95" y2="14" />
                      <line x1="114" y1="-14" x2="114" y2="14" />
                      <line x1="133" y1="-14" x2="133" y2="14" />
                      <line x1="0" y1="0" x2="152" y2="0" />
                    </g>
                  </g>
                </g>
              </g>
              <g className={styles.solar}>
                <line
                  x1="114.0"
                  y1="290.4"
                  x2="108.2"
                  y2="288.1"
                  stroke="var(--dock-9fc4cf)"
                  strokeWidth="1.8"
                />
                <g transform="matrix(-0.5736 -0.2371 0.8192 -0.3556 108.23 288.06)">
                  <g className={styles.solarGrow}>
                    <rect
                      x="0"
                      y="-14"
                      width="152"
                      height="28"
                      fill="url(#dk-solar)"
                      stroke="var(--dock-7fd3ea)"
                      strokeOpacity=".85"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                      className={styles.solarFrame}
                    />
                    <g
                      className={styles.solarCells}
                      strokeWidth=".6"
                      vectorEffect="non-scaling-stroke"
                    >
                      <line x1="19" y1="-14" x2="19" y2="14" />
                      <line x1="38" y1="-14" x2="38" y2="14" />
                      <line x1="57" y1="-14" x2="57" y2="14" />
                      <line x1="76" y1="-14" x2="76" y2="14" />
                      <line x1="95" y1="-14" x2="95" y2="14" />
                      <line x1="114" y1="-14" x2="114" y2="14" />
                      <line x1="133" y1="-14" x2="133" y2="14" />
                      <line x1="0" y1="0" x2="152" y2="0" />
                    </g>
                  </g>
                </g>
              </g>

              <path
                d="M168 280 L168 318 A32 10 0 0 0 232 318 L232 280 Z"
                fill="url(#dk-hubg)"
              />
              <line
                x1="178"
                y1="283"
                x2="178"
                y2="325.3"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
              />
              <line
                x1="190"
                y1="283"
                x2="190"
                y2="327.5"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
              />
              <line
                x1="210"
                y1="283"
                x2="210"
                y2="327.5"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
              />
              <line
                x1="222"
                y1="283"
                x2="222"
                y2="325.3"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".18"
              />
              <rect
                x="186"
                y="304"
                width="12"
                height="9"
                rx="2"
                fill="none"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".4"
              />
              <path
                d="M168 300 A32 10 0 0 0 232 300"
                fill="none"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".35"
              />
              <rect
                x="160"
                y="296"
                width="8"
                height="8"
                rx="2"
                fill="url(#dk-metal)"
              />
              <rect
                x="232"
                y="296"
                width="8"
                height="8"
                rx="2"
                fill="url(#dk-metal)"
              />
              <ellipse
                cx="200"
                cy="280"
                rx="32"
                ry="10"
                fill="var(--dock-0f4d66)"
                stroke="url(#dk-rim)"
                strokeWidth="1.4"
              />
              <ellipse
                cx="200"
                cy="279"
                rx="22"
                ry="6.5"
                fill="var(--dock-06222f)"
                stroke="var(--dock-7fd3ea)"
                strokeWidth="1.2"
              />
              <ellipse
                className={styles.portglow}
                cx="200"
                cy="279"
                rx="15"
                ry="4.2"
              />
              <circle
                cx="227.0"
                cy="280.0"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="219.1"
                cy="285.9"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="200.0"
                cy="288.4"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="180.9"
                cy="285.9"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="173.0"
                cy="280.0"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="180.9"
                cy="274.1"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="200.0"
                cy="271.6"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <circle
                cx="219.1"
                cy="274.1"
                r="1.1"
                fill="var(--dock-bff3ff)"
                opacity=".6"
              />
              <g
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".55"
                strokeWidth=".8"
              >
                <line
                  x1="175.0"
                  y1="318.2"
                  x2="115.6"
                  y2="338.5"
                  strokeWidth="1.2"
                />
                <line
                  x1="176.9"
                  y1="323.9"
                  x2="117.5"
                  y2="344.2"
                  strokeWidth="1.2"
                />
                <line x1="175.0" y1="318.2" x2="170.3" y2="326.2" />
                <line x1="170.3" y1="326.2" x2="161.8" y2="322.7" />
                <line x1="161.8" y1="322.7" x2="157.1" y2="330.7" />
                <line x1="157.1" y1="330.7" x2="148.6" y2="327.2" />
                <line x1="148.6" y1="327.2" x2="143.9" y2="335.2" />
                <line x1="143.9" y1="335.2" x2="135.4" y2="331.7" />
                <line x1="135.4" y1="331.7" x2="130.7" y2="339.7" />
                <line x1="130.7" y1="339.7" x2="122.2" y2="336.2" />
                <line x1="122.2" y1="336.2" x2="117.5" y2="344.2" />
              </g>
              <g
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".55"
                strokeWidth=".8"
              >
                <line
                  x1="223.1"
                  y1="323.9"
                  x2="282.5"
                  y2="344.2"
                  strokeWidth="1.2"
                />
                <line
                  x1="225.0"
                  y1="318.2"
                  x2="284.4"
                  y2="338.5"
                  strokeWidth="1.2"
                />
                <line x1="223.1" y1="323.9" x2="231.6" y2="320.5" />
                <line x1="231.6" y1="320.5" x2="236.3" y2="328.4" />
                <line x1="236.3" y1="328.4" x2="244.8" y2="325.0" />
                <line x1="244.8" y1="325.0" x2="249.5" y2="332.9" />
                <line x1="249.5" y1="332.9" x2="258.0" y2="329.5" />
                <line x1="258.0" y1="329.5" x2="262.7" y2="337.4" />
                <line x1="262.7" y1="337.4" x2="271.2" y2="334.0" />
                <line x1="271.2" y1="334.0" x2="275.9" y2="341.9" />
                <line x1="275.9" y1="341.9" x2="284.4" y2="338.5" />
              </g>
              <g
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".55"
                strokeWidth=".8"
              >
                <line
                  x1="197.0"
                  y1="324.0"
                  x2="197.0"
                  y2="351.0"
                  strokeWidth="1.2"
                />
                <line
                  x1="203.0"
                  y1="324.0"
                  x2="203.0"
                  y2="351.0"
                  strokeWidth="1.2"
                />
                <line x1="197.0" y1="324.0" x2="203.0" y2="327.0" />
                <line x1="203.0" y1="327.0" x2="197.0" y2="330.0" />
                <line x1="197.0" y1="330.0" x2="203.0" y2="333.0" />
                <line x1="203.0" y1="333.0" x2="197.0" y2="336.0" />
                <line x1="197.0" y1="336.0" x2="203.0" y2="339.0" />
                <line x1="203.0" y1="339.0" x2="197.0" y2="342.0" />
                <line x1="197.0" y1="342.0" x2="203.0" y2="345.0" />
                <line x1="203.0" y1="345.0" x2="197.0" y2="348.0" />
                <line x1="197.0" y1="348.0" x2="203.0" y2="351.0" />
              </g>
              <line
                className={styles.flow}
                x1="224.0"
                y1="321.1"
                x2="283.4"
                y2="341.3"
              />
              <circle cx="283.4" cy="341.3" r="2.2" fill="var(--dock-9fc4cf)" />
              <circle className={styles.joint} cx="283.4" cy="341.3" r="2.2" />
              <line
                className={styles.flow}
                x1="200.0"
                y1="324.0"
                x2="200.0"
                y2="351.0"
              />
              <circle cx="200.0" cy="351.0" r="2.2" fill="var(--dock-9fc4cf)" />
              <circle className={styles.joint} cx="200.0" cy="351.0" r="2.2" />
              <line
                className={styles.flow}
                x1="176.0"
                y1="321.1"
                x2="116.6"
                y2="341.3"
              />
              <circle cx="116.6" cy="341.3" r="2.2" fill="var(--dock-9fc4cf)" />
              <circle className={styles.joint} cx="116.6" cy="341.3" r="2.2" />
              <line
                className={styles.flow}
                x1="234.0"
                y1="314.0"
                x2="318.0"
                y2="318.0"
              />
              <circle cx="318.0" cy="318.0" r="2.2" fill="var(--dock-9fc4cf)" />
              <circle className={styles.joint} cx="318.0" cy="318.0" r="2.2" />
              <line
                className={styles.flow}
                x1="166.0"
                y1="314.0"
                x2="82.0"
                y2="318.0"
              />
              <circle cx="82.0" cy="318.0" r="2.2" fill="var(--dock-9fc4cf)" />
              <circle className={styles.joint} cx="82.0" cy="318.0" r="2.2" />
              <path
                d="M352.0 318.0 A152 44 0 0 1 48.0 318.0 L48.0 334.0 A152 44 0 0 0 352.0 334.0 Z"
                fill="url(#dk-wallg)"
              />
              <g stroke="var(--dock-042a3a)" strokeOpacity=".6" strokeWidth="1">
                <line x1="350.5" y1="324.1" x2="350.5" y2="340.1" />
                <line x1="338.5" y1="336.2" x2="338.5" y2="352.2" />
                <line x1="315.2" y1="346.7" x2="315.2" y2="362.7" />
                <line x1="282.6" y1="354.9" x2="282.6" y2="370.9" />
                <line x1="243.3" y1="360.2" x2="243.3" y2="376.2" />
                <line x1="200.5" y1="362.0" x2="200.5" y2="378.0" />
                <line x1="157.6" y1="360.3" x2="157.6" y2="376.3" />
                <line x1="118.2" y1="355.1" x2="118.2" y2="371.1" />
                <line x1="85.4" y1="346.9" x2="85.4" y2="362.9" />
                <line x1="61.9" y1="336.4" x2="61.9" y2="352.4" />
                <line x1="49.6" y1="324.4" x2="49.6" y2="340.4" />
              </g>
              <rect
                className={styles.win}
                style={{ '--i': '1' } as CSSProperties}
                x="343.1"
                y="335.3"
                width="5.8"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '2' } as CSSProperties}
                x="323.9"
                y="346.7"
                width="8.4"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '3' } as CSSProperties}
                x="294.6"
                y="356.2"
                width="10.5"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '4' } as CSSProperties}
                x="257.5"
                y="363.0"
                width="12.1"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '5' } as CSSProperties}
                x="215.7"
                y="366.5"
                width="12.9"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '6' } as CSSProperties}
                x="172.4"
                y="366.6"
                width="12.9"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '7' } as CSSProperties}
                x="131.2"
                y="363.1"
                width="12.1"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '8' } as CSSProperties}
                x="95.5"
                y="356.3"
                width="10.6"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '9' } as CSSProperties}
                x="68.2"
                y="346.9"
                width="8.4"
                height="6"
                rx="1.5"
              />
              <rect
                className={styles.win}
                style={{ '--i': '10' } as CSSProperties}
                x="51.4"
                y="335.5"
                width="5.8"
                height="6"
                rx="1.5"
              />
              <ellipse
                cx="200"
                cy="318"
                rx="152"
                ry="44"
                fill="none"
                stroke="url(#dk-rim)"
                strokeWidth="1.5"
              />
              <g>
                <rect
                  x="350.0"
                  y="319.0"
                  width="16"
                  height="14"
                  rx="3"
                  fill="url(#dk-metal)"
                  stroke="var(--dock-bff3ff)"
                  strokeOpacity=".5"
                />
                <circle className={styles.lamp} cx="358.0" cy="326.0" r="2" />
              </g>
              <g>
                <rect
                  x="34.0"
                  y="319.0"
                  width="16"
                  height="14"
                  rx="3"
                  fill="url(#dk-metal)"
                  stroke="var(--dock-bff3ff)"
                  strokeOpacity=".5"
                />
                <circle className={styles.lamp} cx="42.0" cy="326.0" r="2" />
              </g>
              <g className={styles.solar}>
                <line
                  x1="286.0"
                  y1="361.6"
                  x2="291.8"
                  y2="363.9"
                  stroke="var(--dock-9fc4cf)"
                  strokeWidth="1.8"
                />
                <g transform="matrix(0.5736 0.2371 -0.8192 0.3556 291.77 363.94)">
                  <g className={styles.solarGrow}>
                    <rect
                      x="0"
                      y="-14"
                      width="152"
                      height="28"
                      fill="url(#dk-solar)"
                      stroke="var(--dock-7fd3ea)"
                      strokeOpacity=".85"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                      className={styles.solarFrame}
                    />
                    <g
                      className={styles.solarCells}
                      strokeWidth=".6"
                      vectorEffect="non-scaling-stroke"
                    >
                      <line x1="19" y1="-14" x2="19" y2="14" />
                      <line x1="38" y1="-14" x2="38" y2="14" />
                      <line x1="57" y1="-14" x2="57" y2="14" />
                      <line x1="76" y1="-14" x2="76" y2="14" />
                      <line x1="95" y1="-14" x2="95" y2="14" />
                      <line x1="114" y1="-14" x2="114" y2="14" />
                      <line x1="133" y1="-14" x2="133" y2="14" />
                      <line x1="0" y1="0" x2="152" y2="0" />
                    </g>
                  </g>
                </g>
              </g>
              <g className={styles.solar}>
                <line
                  x1="114.0"
                  y1="361.6"
                  x2="108.2"
                  y2="363.9"
                  stroke="var(--dock-9fc4cf)"
                  strokeWidth="1.8"
                />
                <g transform="matrix(-0.5736 0.2371 -0.8192 -0.3556 108.23 363.94)">
                  <g className={styles.solarGrow}>
                    <rect
                      x="0"
                      y="-14"
                      width="152"
                      height="28"
                      fill="url(#dk-solar)"
                      stroke="var(--dock-7fd3ea)"
                      strokeOpacity=".85"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                      className={styles.solarFrame}
                    />
                    <g
                      className={styles.solarCells}
                      strokeWidth=".6"
                      vectorEffect="non-scaling-stroke"
                    >
                      <line x1="19" y1="-14" x2="19" y2="14" />
                      <line x1="38" y1="-14" x2="38" y2="14" />
                      <line x1="57" y1="-14" x2="57" y2="14" />
                      <line x1="76" y1="-14" x2="76" y2="14" />
                      <line x1="95" y1="-14" x2="95" y2="14" />
                      <line x1="114" y1="-14" x2="114" y2="14" />
                      <line x1="133" y1="-14" x2="133" y2="14" />
                      <line x1="0" y1="0" x2="152" y2="0" />
                    </g>
                  </g>
                </g>
              </g>
              <line
                x1="106.4"
                y1="283.3"
                x2="106.4"
                y2="271.3"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".6"
              />
              <circle cx="106.4" cy="271.3" r="1.3" fill="var(--dock-bff3ff)" />
              <line
                x1="276.0"
                y1="279.9"
                x2="276.0"
                y2="267.9"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".6"
              />
              <circle cx="276.0" cy="267.9" r="1.3" fill="var(--dock-bff3ff)" />
              <line
                x1="62.2"
                y1="299.4"
                x2="62.2"
                y2="287.4"
                stroke="var(--dock-bff3ff)"
                strokeOpacity=".6"
              />
              <circle cx="62.2" cy="287.4" r="1.3" fill="var(--dock-bff3ff)" />
              <line
                x1="368"
                y1="322"
                x2="378"
                y2="320"
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
              <line
                x1="368"
                y1="326"
                x2="378"
                y2="324"
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
              <line
                x1="368"
                y1="330"
                x2="378"
                y2="328"
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
              <line
                x1="32"
                y1="322"
                x2="22"
                y2="320"
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
              <line
                x1="32"
                y1="326"
                x2="22"
                y2="324"
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
              <line
                x1="32"
                y1="330"
                x2="22"
                y2="328"
                stroke="var(--dock-9fc4cf)"
                strokeOpacity=".7"
                strokeWidth="1.2"
              />
            </g>
            <g className={styles.upring}>
              <ellipse
                cx="200"
                cy="318"
                rx="176"
                ry="54"
                fill="none"
                stroke="var(--dock-ffd66b)"
                strokeWidth="1.4"
              />
              <ellipse
                cx="200"
                cy="318"
                rx="176"
                ry="54"
                fill="none"
                stroke="var(--dock-ffb13b)"
                strokeWidth="5"
                opacity=".5"
                filter="url(#dk-glow)"
              />
              <circle
                className={styles.beacon}
                cx="365.4"
                cy="336.5"
                r="2.4"
                style={{ '--d': '0.0s' } as CSSProperties}
              />
              <circle
                className={styles.beacon}
                cx="169.4"
                cy="371.2"
                r="2.4"
                style={{ '--d': '0.5s' } as CSSProperties}
              />
              <circle
                className={styles.beacon}
                cx="34.6"
                cy="336.5"
                r="2.4"
                style={{ '--d': '1.0s' } as CSSProperties}
              />
              <circle
                className={styles.beacon}
                cx="139.8"
                cy="267.3"
                r="2.4"
                style={{ '--d': '1.5s' } as CSSProperties}
              />
              <circle
                className={styles.beacon}
                cx="334.8"
                cy="283.3"
                r="2.4"
                style={{ '--d': '2.0s' } as CSSProperties}
              />
            </g>

            <line
              className={styles.guide}
              data-part="guide"
              x1="200"
              y1="170"
              x2="200"
              y2="272"
              stroke="var(--dock-7fd3ea)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <g
              className={styles.reticle}
              data-part="reticle"
              stroke="var(--dock-7fd3ea)"
              strokeWidth="1.4"
              fill="none"
            >
              <path d="M170 266 v-8 h10" />
              <path d="M230 266 v-8 h-10" />
              <path d="M170 292 v8 h10" />
              <path d="M230 292 v8 h-10" />
            </g>
            <ellipse
              className={styles.pulse}
              cx="200"
              cy="279"
              rx="22"
              ry="6.5"
              fill="none"
              stroke="var(--dock-ffd66b)"
              strokeWidth="2"
            />
            <g className={styles.mod} data-part="mod">
              <g>
                <line
                  x1="200"
                  y1="104"
                  x2="200"
                  y2="118"
                  stroke="var(--dock-bff3ff)"
                  strokeWidth="1.2"
                />
                <circle cx="200" cy="103" r="1.8" fill="var(--dock-bff3ff)" />
                <path
                  d="M182 186 L146 230 L149 241 L181 229 Z"
                  fill="url(#dk-metal)"
                  stroke="var(--dock-e8f1f4)"
                  strokeWidth=".6"
                />
                <path
                  d="M218 186 L254 230 L251 241 L219 229 Z"
                  fill="var(--dock-7f9aa4)"
                  stroke="var(--dock-c7d7dc)"
                  strokeWidth=".6"
                />
                <path
                  d="M181 190 L148 231"
                  stroke="var(--dock-33b8e1)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M219 190 L252 231"
                  stroke="var(--dock-33b8e1)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <rect
                  x="142"
                  y="228"
                  width="11"
                  height="18"
                  rx="3.5"
                  fill="url(#dk-metal)"
                  stroke="var(--dock-e8f1f4)"
                  strokeWidth=".6"
                />
                <rect
                  x="247"
                  y="228"
                  width="11"
                  height="18"
                  rx="3.5"
                  fill="var(--dock-9db6bf)"
                  stroke="var(--dock-c7d7dc)"
                  strokeWidth=".6"
                />
                <ellipse
                  cx="147.5"
                  cy="247"
                  rx="4"
                  ry="1.6"
                  fill="var(--dock-7fe3ff)"
                />
                <ellipse
                  cx="252.5"
                  cy="247"
                  rx="4"
                  ry="1.6"
                  fill="var(--dock-7fe3ff)"
                />
                <path
                  className={styles.rcs}
                  d="M142 236 l-12 -3 l0 6 Z"
                  fill="var(--dock-bff3ff)"
                />
                <path
                  className={styles.rcs}
                  d="M258 236 l12 -3 l0 6 Z"
                  fill="var(--dock-bff3ff)"
                />
                {/* ring: back half, behind the hull */}
                <g className={styles.shipRing}>
                  <path
                    d="M150 168 A50 13 0 0 1 250 168"
                    fill="none"
                    stroke="var(--dock-5d8796)"
                    strokeWidth="6"
                  />
                  <path
                    d="M150 168 A50 13 0 0 1 250 168"
                    fill="none"
                    stroke="var(--dock-33b8e1)"
                    strokeWidth="1"
                    opacity=".6"
                  />
                  <path
                    d="M152 170 L184 172 M248 170 L216 172"
                    stroke="var(--dock-9db6bf)"
                    strokeWidth="1.4"
                  />
                </g>
                <path
                  d="M200 116 L214 150 L222 196 L218 246 A18 5 0 0 1 182 246 L178 196 L186 150 Z"
                  fill="url(#dk-hull)"
                  stroke="var(--dock-ffffff)"
                  strokeWidth=".8"
                />
                <path
                  d="M200 116 L214 150 L222 196 L218 246 A18 5 0 0 1 200 251 Z"
                  fill="var(--dock-063a50)"
                  opacity=".16"
                />
                <path
                  d="M186 150 L214 150 M178 196 L222 196"
                  stroke="var(--dock-b8cbd2)"
                  strokeWidth=".8"
                />
                <path
                  d="M200 128 L208 149 L204 166 L196 166 L192 149 Z"
                  fill="var(--dock-0b3446)"
                  stroke="var(--dock-5d8796)"
                  strokeWidth=".6"
                />
                <path
                  d="M196 147 L200 134"
                  stroke="var(--dock-7fe3ff)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <rect
                  className={styles.win}
                  x="184"
                  y="170"
                  width="3"
                  height="20"
                  rx="1.5"
                />
                <rect
                  className={styles.win}
                  x="213"
                  y="170"
                  width="3"
                  height="20"
                  rx="1.5"
                />

                <circle
                  cx="200"
                  cy="212"
                  r="12.5"
                  fill="var(--dock-ffffff)"
                  stroke="var(--dock-c7d7dc)"
                  strokeWidth="1.2"
                />
                <image
                  href="/apple-touch-icon.png"
                  x="189.1"
                  y="201.1"
                  width="21.8"
                  height="21.8"
                />

                <rect
                  className={styles.win}
                  x="189"
                  y="232"
                  width="4"
                  height="3"
                  rx="1"
                />
                <rect
                  className={styles.win}
                  x="195"
                  y="232"
                  width="4"
                  height="3"
                  rx="1"
                />
                <rect
                  className={styles.win}
                  x="201"
                  y="232"
                  width="4"
                  height="3"
                  rx="1"
                />
                <rect
                  className={styles.win}
                  x="207"
                  y="232"
                  width="4"
                  height="3"
                  rx="1"
                />

                {/* ring: front half; on docking it unfolds into the station ring */}
                <g className={styles.shipRing}>
                  <path
                    d="M150 168 A50 13 0 0 0 250 168"
                    fill="none"
                    stroke="url(#dk-metal)"
                    strokeWidth="6"
                  />
                  <path
                    d="M152 170 A48 11 0 0 0 248 170"
                    fill="none"
                    stroke="var(--dock-33b8e1)"
                    strokeWidth="1.2"
                  />
                  <circle
                    className={styles.win}
                    cx="245.3"
                    cy="173.5"
                    r="1.8"
                  />
                  <circle
                    className={styles.win}
                    cx="228.7"
                    cy="178.6"
                    r="1.8"
                  />
                  <circle
                    className={styles.win}
                    cx="200.0"
                    cy="181.0"
                    r="1.8"
                  />
                  <circle
                    className={styles.win}
                    cx="171.3"
                    cy="178.6"
                    r="1.8"
                  />
                  <circle
                    className={styles.win}
                    cx="154.7"
                    cy="173.5"
                    r="1.8"
                  />
                </g>
                <path
                  d="M180 250 L180 260 A20 5.5 0 0 0 220 260 L220 250 Z"
                  fill="var(--dock-c9d9de)"
                />
                <ellipse
                  cx="200"
                  cy="250"
                  rx="20"
                  ry="5.5"
                  fill="none"
                  stroke="var(--dock-9db6bf)"
                />
                <ellipse
                  cx="200"
                  cy="263"
                  rx="20"
                  ry="5.5"
                  fill="var(--dock-5f7d88)"
                  stroke="var(--dock-33b8e1)"
                  strokeWidth="1.3"
                />
                <ellipse
                  className={styles.collar}
                  cx="200"
                  cy="263"
                  rx="14"
                  ry="3.6"
                  fill="var(--dock-33b8e1)"
                  opacity=".5"
                />
              </g>
            </g>
          </svg>
          <span className={`${styles.chip} ${styles.you}`} aria-hidden="true">
            <span className={styles.t0}>{docking.station}</span>
            <span className={styles.t1}>{docking.stationUpgraded}</span>
          </span>
          <span
            className={`${styles.chip} ${styles.status}`}
            aria-hidden="true"
          >
            <i />
            {docking.status}
          </span>
        </div>
      </div>
    </Section>
  )
}
