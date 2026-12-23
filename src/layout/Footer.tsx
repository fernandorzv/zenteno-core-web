import { Link } from 'react-router'
import { brand, contact, nav, productNames } from '../data/site'
import markWhite from '../assets/zenteno-core-mark-white.png'
import styles from './Footer.module.css'

const companyLinks = nav.filter((item) =>
  ['/servicios', '/nosotros', '/contacto'].includes(item.to),
)

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <p className={styles.wordmark}>
              <img src={markWhite} alt="" width={40} height={40} />
              ZENTENO CORE
            </p>
            <p className={styles.tagline}>{brand.tagline}</p>
          </div>

          <div>
            <h2 className={styles.heading}>Productos</h2>
            <ul className={styles.list}>
              {productNames.map((name) => (
                <li key={name}>
                  <Link to="/productos" className={styles.link}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Empresa</h2>
            <ul className={styles.list}>
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Contacto</h2>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${contact.email}`} className={styles.link}>
                  {contact.email}
                </a>
              </li>
              {contact.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    className={styles.link}
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              <li>{contact.location}</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Zenteno Core</span>
          {contact.privacyNotice && (
            <a href={contact.privacyNotice} className={styles.link}>
              Aviso de privacidad
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
