import { movements } from '../../data/site'
import styles from './MovementsStrip.module.css'

export function MovementsStrip() {
  return (
    <section aria-label="Los 5 movimientos" className={styles.wrap}>
      <ol className={styles.list}>
        {movements.map((movement, index) => (
          <li key={movement.name} className={styles.item}>
            <span className={styles.number}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className={styles.name}>{movement.name}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
