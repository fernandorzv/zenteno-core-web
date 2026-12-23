import screen from './Screen.module.css'
import styles from './SiteMock.module.css'

export function SiteMock() {
  return (
    <div className={`${screen.screen} ${styles.window}`}>
      <div className={styles.chrome}>
        <span className={styles.light} />
        <span className={styles.light} />
        <span className={styles.light} />
        <span className={styles.address}>🔒 tunegocio.mx</span>
      </div>
      <div className={styles.nav}>
        <span className={styles.brand}>Tu negocio</span>
        <span className={styles.menu}>
          <span>Inicio</span>
          <span>Menú</span>
          <span>Ubicación</span>
          <span>Contacto</span>
        </span>
      </div>
      <div className={styles.hero}>
        <p className={styles.headline}>
          Lo que buscas,
          <br />a una cuadra.
        </p>
        <p className={styles.copy}>
          Consulta el menú y haz tu pedido en un mensaje.
        </p>
        <div className={styles.buttons}>
          <span className={styles.whatsapp}>Pedir por WhatsApp →</span>
          <span className={styles.ghost}>Ver menú</span>
        </div>
      </div>
      <div className={styles.tiles}>
        <span />
        <span />
        <span />
      </div>
      <p className={`${screen.note} ${screen.noteLeft}`}>Vista ilustrativa</p>
    </div>
  )
}
