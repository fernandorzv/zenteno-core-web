import { Link } from 'react-router'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { MissionVisual } from '../../components/MissionVisual'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { missions } from '../../data/site'
import styles from './PathSection.module.css'

export function PathSection() {
  return (
    <Section tone="dark" labelledBy="path-title">
      <div className={styles.head}>
        <SectionHeading id="path-title" label="El camino" onDark>
          Del primer sitio a la modernización completa
        </SectionHeading>
        <Button to="/productos" variant="light">
          Ver productos
        </Button>
      </div>
      <div className={styles.grid}>
        {missions.map((mission) => (
          <Card key={mission.id} variant="glass" className={styles.card}>
            <div className={styles.visual}>
              <MissionVisual id={mission.id} />
            </div>
            <p className={styles.step}>Misión {mission.step}</p>
            <h3 className={styles.name}>{mission.name}</h3>
            <p className={styles.hook}>{mission.hook}</p>
            <Link to="/productos" className={styles.link}>
              Conocer <span aria-hidden="true">→</span>
              <span className="visually-hidden"> {mission.name}</span>
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  )
}
