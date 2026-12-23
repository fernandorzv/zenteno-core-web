import markWhite from '../../../assets/zenteno-core-mark-white.png'
import screen from './Screen.module.css'
import styles from './AssistantMock.module.css'

export function AssistantMock() {
  return (
    <div className={screen.screen}>
      <div className={styles.head}>
        <span className={styles.avatar}>
          <img src={markWhite} alt="" width={18} height={18} />
        </span>
        <div>
          <p className={styles.name}>Asistente Zenteno Core</p>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            En línea
          </p>
        </div>
      </div>
      <div className={styles.thread}>
        <p className={styles.client}>
          Hola, quiero que mis clientes me encuentren en Google.
        </p>
        <p className={styles.bot}>
          Con Zenteno Ignition apareces en Google Maps y recibes pedidos en tu
          WhatsApp. ¿Agendamos un diagnóstico?
        </p>
        <p className={styles.client}>Sí, por favor.</p>
      </div>
      <p className={screen.note}>Vista ilustrativa</p>
    </div>
  )
}
