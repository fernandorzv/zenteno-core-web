import { useAssistant } from '../../assistant/assistantContext'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { IconBadge } from '../../components/IconBadge'
import { MissionVisual } from '../../components/MissionVisual'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { addons, missions, pageIntros } from '../../data/site'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { PageIntro } from '../../layout/PageIntro'
import styles from './ProductsPage.module.css'

export function ProductsPage() {
  useDocumentTitle('Productos')
  const { open } = useAssistant()

  return (
    <>
      <PageIntro {...pageIntros.productos} />

      <Section labelledBy="missions-title">
        <SectionHeading id="missions-title" label="El camino">
          Elige dónde empieza tu misión
        </SectionHeading>
        <div className={styles.missions}>
          {missions.map((mission) => (
            <Card key={mission.id} className={styles.mission}>
              <div className={styles.visual}>
                <MissionVisual id={mission.id} />
              </div>
              <p className={styles.step}>Misión {mission.step}</p>
              <h3 className={styles.name}>{mission.name}</h3>
              <p className={styles.audience}>{mission.audience}</p>
              <p className={styles.hook}>{mission.hook}</p>
              <p className={styles.description}>{mission.description}</p>
              <div className={styles.action}>
                <Button onClick={open}>Me interesa</Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="aqua" labelledBy="addons-title">
        <SectionHeading id="addons-title" label="Complementos">
          Suma lo que tu operación necesita
        </SectionHeading>
        <div className={styles.addons}>
          {addons.map((addon) => (
            <Card key={addon.name}>
              <div className={styles.addonTop}>
                <IconBadge name={addon.icon} />
                {addon.comingSoon && (
                  <span className={styles.soon}>Próximamente</span>
                )}
              </div>
              <h3 className={styles.addonName}>{addon.name}</h3>
              <p className={styles.addonHook}>{addon.hook}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
