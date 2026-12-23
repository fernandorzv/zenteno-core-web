import { Icon, type IconName } from '../../../components/Icon'
import screen from './Screen.module.css'
import styles from './MissionControlMock.module.css'

// Status only: no business figures are ever shown in illustrations.
const rows: { icon: IconName; name: string; state: string }[] = [
  { icon: 'server', name: 'Servidor web', state: 'En línea' },
  { icon: 'refresh', name: 'Respaldo diario', state: 'Respaldo verificado' },
  {
    icon: 'shield',
    name: 'Seguridad del sitio',
    state: 'Certificado SSL vigente',
  },
  { icon: 'users', name: 'Correo corporativo', state: 'Operando' },
]

export function MissionControlMock() {
  return (
    <div className={`${screen.screen} ${styles.panel}`}>
      <div className={styles.top}>
        <span className={styles.title}>Zenteno Mission Control</span>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          Todo en orden
        </span>
      </div>
      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.name} className={styles.row}>
            <Icon name={row.icon} size={20} />
            <span className={styles.name}>{row.name}</span>
            <span className={styles.state}>
              {row.state}
              <span className={screen.check} aria-hidden="true">
                ✓
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className={screen.note}>Vista ilustrativa</p>
    </div>
  )
}
