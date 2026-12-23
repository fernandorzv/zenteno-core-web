import { ButtonLink } from '../components/ButtonLink'
import type { SiteContent } from '../data/types'
import styles from './Hero.module.css'

interface HeroProps {
  hero: SiteContent['hero']
  movements: string[]
}

export function Hero({ hero, movements }: HeroProps) {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.copy}>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            {hero.title}
          </h1>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <ButtonLink href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <ol className={styles.movements} aria-label="Los 5 movimientos">
          {movements.map((movement, index) => {
            const isLast = index === movements.length - 1
            return (
              <li
                key={movement}
                className={`${styles.movement} ${isLast ? styles.movementLast : ''}`}
              >
                <span className={styles.number}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <strong>{movement}</strong>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
