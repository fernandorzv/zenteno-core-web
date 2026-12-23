import { useAssistant } from '../../assistant/assistantContext'
import { Button } from '../../components/Button'
import styles from './CtaSection.module.css'

export function CtaSection() {
  const { open } = useAssistant()

  return (
    <section aria-labelledby="cta-title" className={styles.cta}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <h2 id="cta-title" className={styles.title}>
          ¿No sabes por dónde empezar?
        </h2>
        <p className={styles.text}>
          Agenda un diagnóstico y te decimos cuál es tu primer paso.
        </p>
        <div className={styles.action}>
          <Button variant="light" onClick={open}>
            Habla con un experto
          </Button>
        </div>
      </div>
    </section>
  )
}
