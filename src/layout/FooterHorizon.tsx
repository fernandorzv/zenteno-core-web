import type { CSSProperties } from 'react'
import styles from './Footer.module.css'

/**
 * The footer's background: a planet horizon with a golden comet that runs
 * along its rim, and stars that blink in three groups.
 *
 * The comet is a stack of dashes on the rim that all end at the same head
 * (the animated --head value) and get longer one by one. Each is faint, so
 * they add up to a trail that is brightest at the head and fades smoothly
 * toward the tail, with no gaps at any screen size.
 */

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const rand = seeded(3)
const STARS = Array.from({ length: 72 }, (_, i) => ({
  i,
  x: Math.round(rand() * 1400),
  y: Math.round(rand() * 200),
  r: +(0.5 + rand() * 0.9).toFixed(1),
}))
const STAR_GROUPS = [0, 1, 2].map((group) =>
  STARS.filter((star) => star.i % 3 === group),
)

const RIM = { cx: 700, cy: 1180, rx: 1150, ry: 1000, pathLength: 1000 }

/** Trail layers: fraction of the trail length each one covers. */
const LAYERS = Array.from({ length: 22 }, (_, i) => (i + 1) / 22)

export function FooterHorizon() {
  return (
    <div className={styles.horizon} aria-hidden="true">
      {STAR_GROUPS.map((stars, group) => (
        <svg
          key={group}
          className={styles.stars}
          viewBox="0 0 1400 220"
          preserveAspectRatio="xMidYMax slice"
        >
          {stars.map((star) => (
            <circle key={star.i} cx={star.x} cy={star.y} r={star.r} />
          ))}
        </svg>
      ))}

      <svg
        className={styles.planet}
        viewBox="0 0 1400 220"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <radialGradient id="fh-body" cx="50%" cy="0%" r="40%">
            <stop offset="0" stopColor="#1b86ae" stopOpacity=".35" />
            <stop offset="1" stopColor="#063a50" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse {...RIM} fill="url(#fh-body)" />
        <ellipse
          {...RIM}
          fill="none"
          stroke="#7fd3ea"
          strokeOpacity=".45"
          strokeWidth="1.5"
        />

        <g className={styles.comet}>
          {LAYERS.map((share) => (
            <ellipse
              key={share}
              {...RIM}
              className={styles.trail}
              style={{ '--share': share } as CSSProperties}
            />
          ))}
          <ellipse {...RIM} className={styles.headGlow} />
          <ellipse {...RIM} className={styles.head} />
        </g>
      </svg>
    </div>
  )
}
