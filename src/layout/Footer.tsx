import { Link } from 'react-router'
import { brand, contact, footer, nav } from '../data/site'
import markWhite from '../assets/zenteno-core-mark-white.png'
import { FooterHorizon } from './FooterHorizon'
import styles from './Footer.module.css'

const companyLinks = nav.filter((item) =>
  ['/servicios', '/nosotros', '/contacto'].includes(item.to),
)

/** Classic, compact footer: brand plus three short columns, legal line below. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <FooterHorizon />
      <div className={styles.inner}>
        <div className={styles.cols}>
          <div className={styles.brand}>
            <Link to="/" className={styles.wordmark}>
              <img src={markWhite} alt="" width={32} height={32} />
              ZENTENO CORE
            </Link>
            <p className={styles.tagline}>{brand.tagline}</p>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>Productos</h2>
            <ul className={styles.list}>
              {footer.products.map((product) => (
                <li key={product.to}>
                  <Link to={product.to} className={styles.link}>
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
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

          <div className={`${styles.col} ${styles.contactCol}`}>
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
              <li className={styles.muted}>{footer.location}</li>
            </ul>
          </div>
        </div>

        <div className={styles.legal}>
          <span>© {new Date().getFullYear()} Zenteno Core</span>
          {contact.privacyNotice && (
            <a href={contact.privacyNotice} className={styles.link}>
              Aviso de privacidad
            </a>
          )}
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              className={styles.link}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
