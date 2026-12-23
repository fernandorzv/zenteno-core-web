import { Button } from '../../components/Button'
import { hero } from '../../data/site'
import styles from './HeroSection.module.css'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <h1 id="hero-title" className={styles.title}>
        {hero.title}
      </h1>
      <div className={styles.side}>
        <p className={styles.label}>{hero.label}</p>
        <p className={styles.lead}>{hero.lead}</p>
        <div className={styles.actions}>
          <Button to="/contacto">Solicita un diagnóstico</Button>
          <Button to="/productos" variant="secondary" arrow={false}>
            Ver productos
          </Button>
        </div>
      </div>
    </section>
  )
}
