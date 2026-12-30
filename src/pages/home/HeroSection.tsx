import { Button } from '../../components/Button'
import { hero } from '../../data/site'
import { HeroOrbit } from './HeroOrbit'
import styles from './HeroSection.module.css'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <HeroOrbit />
      <div className={styles.top}>
        <h1 id="hero-title" className={styles.title}>
          {hero.title}
        </h1>
        <div className={styles.side}>
          <p className={styles.label}>{hero.label}</p>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <Button to="/contacto" variant="light">
              {hero.primaryCta}
            </Button>
            <Button href={hero.secondaryHref} variant="glass" arrow={false}>
              {hero.secondaryCta}
            </Button>
          </div>
          <ul className={styles.trust}>
            {hero.trust.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
