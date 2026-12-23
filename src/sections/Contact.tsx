import { ButtonLink } from '../components/ButtonLink'
import type { SiteContent } from '../data/types'
import styles from './Contact.module.css'

interface ContactProps {
  contact: SiteContent['contact']
}

export function Contact({ contact }: ContactProps) {
  const hasChannels = Boolean(contact.whatsapp || contact.email)

  return (
    <section
      id="contacto"
      className={styles.section}
      aria-labelledby="contacto-title"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <h2 id="contacto-title" className={styles.title}>
            {contact.title}
          </h2>
          <p className={styles.coverage}>{contact.coverage}</p>
        </div>

        {hasChannels ? (
          <div className={styles.actions}>
            {contact.whatsapp && (
              <ButtonLink href={`https://wa.me/${contact.whatsapp}`} external>
                WhatsApp
              </ButtonLink>
            )}
            {contact.email && (
              <ButtonLink href={`mailto:${contact.email}`} variant="secondary">
                {contact.email}
              </ButtonLink>
            )}
          </div>
        ) : (
          <p className={styles.pending}>{contact.pendingNote}</p>
        )}
      </div>
    </section>
  )
}
