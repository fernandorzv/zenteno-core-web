import { AssistantMock } from './AssistantMock'
import { MissionControlMock } from './MissionControlMock'
import { SiteMock } from './SiteMock'
import styles from './ProductShowcase.module.css'

/**
 * Hero card with three overlapping product screens. They are illustrative
 * mockups built in HTML, so they stay sharp and carry no invented figures.
 */
export function ProductShowcase() {
  return (
    <section
      aria-label="Vista ilustrativa de nuestros productos"
      className={styles.card}
    >
      <div className={styles.glass} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.stage}>
        <div className={styles.site}>
          <SiteMock />
        </div>
        <div className={`${styles.assistant} ${styles.float}`}>
          <AssistantMock />
        </div>
        <div className={`${styles.missionControl} ${styles.float}`}>
          <MissionControlMock />
        </div>
      </div>
    </section>
  )
}
