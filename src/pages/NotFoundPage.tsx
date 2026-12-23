import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  useDocumentTitle('Página no encontrada')

  return (
    <Section labelledBy="not-found-title">
      <div className={styles.wrap}>
        <SectionHeading id="not-found-title" label="Error 404" as="h1">
          Esta página no existe.
        </SectionHeading>
        <p className={styles.text}>
          Puede que el enlace haya cambiado. Vuelve al inicio y sigue desde ahí.
        </p>
        <Button to="/">Ir al inicio</Button>
      </div>
    </Section>
  )
}
