import { Button } from '../../components/Button'
import { aboutIntroCta, pageIntros } from '../../data/site'
import styles from './AboutHero.module.css'

/**
 * Nosotros: a slow-moving nebula behind the story of the company.
 * The clouds are pre-rendered images (public/nebula) that only move with
 * transforms, and the stars blink in three groups, so phones stay smooth.
 */

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const rand = seeded(11)
const STARS = Array.from({ length: 90 }, (_, i) => ({
  i,
  x: rand() * 1200,
  y: rand() * 640,
  r: 0.4 + rand() * 1.2,
}))
const STAR_GROUPS = [0, 1, 2].map((group) =>
  STARS.filter((star) => star.i % 3 === group),
)

const nebula = (name: string) =>
  `${import.meta.env.BASE_URL}nebula/${name}.webp`

export function AboutHero() {
  const intro = pageIntros.nosotros

  return (
    <section aria-labelledby="page-title" className={styles.hero}>
      <div className={styles.space} aria-hidden="true">
        {STAR_GROUPS.map((stars, group) => (
          <svg
            key={group}
            className={styles.stars}
            viewBox="0 0 1200 640"
            preserveAspectRatio="xMidYMid slice"
          >
            {stars.map((star) => (
              <circle key={star.i} cx={star.x} cy={star.y} r={star.r} />
            ))}
          </svg>
        ))}
        <img
          className={`${styles.layer} ${styles.layerBlue}`}
          src={nebula('blue')}
          alt=""
          decoding="async"
        />
        <img
          className={`${styles.layer} ${styles.layerGold}`}
          src={nebula('gold')}
          alt=""
          decoding="async"
        />
        <div className={styles.fade} />
      </div>

      <div className={styles.inner}>
        <p className={styles.label}>{intro.label}</p>
        <h1 id="page-title" className={styles.title}>
          {intro.title}
        </h1>
        <p className={styles.line}>{intro.line}</p>
        <div className={styles.cta}>
          <Button to={aboutIntroCta.to} variant="light">
            {aboutIntroCta.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
