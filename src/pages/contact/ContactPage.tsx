import { GuidedChat } from '../../assistant/GuidedChat'
import { Reveal } from '../../components/Reveal'
import { Link } from 'react-router'
import { assistant, contact, contactFaqs, contactPage } from '../../data/site'
import { FaqSection } from '../home/FaqSection'
import markWhite from '../../assets/zenteno-core-mark-white.png'
import styles from './ContactPage.module.css'

/**
 * Contact is the conversation itself: the same guided chat as the assistant
 * (and the WhatsApp Business greeting), embedded in the page. On desktop the
 * intro and the chat sit side by side and the chat fits the viewport, so its
 * fields never fall below the fold.
 */
export function ContactPage() {
  return (
    <>
      <section aria-labelledby="page-title" className={styles.hero}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.intro}>
            <p className={styles.heroLabel}>{contactPage.hero.label}</p>
            <h1 id="page-title" className={styles.heroTitle}>
              {contactPage.hero.title}
            </h1>
            <p className={styles.heroText}>{contactPage.hero.text}</p>
            <ol className={styles.steps}>
              {contactPage.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <Reveal className={styles.chatCard}>
            <div className={styles.chatHead}>
              <span className={styles.avatar}>
                <img src={markWhite} alt="" width={22} height={22} />
              </span>
              <div>
                <p className={styles.chatTitle}>{assistant.name}</p>
                <p className={styles.chatStatus}>
                  <span className={styles.dot} aria-hidden="true" />
                  {assistant.status}
                </p>
              </div>
            </div>
            <div id="chat" data-assistant-clear>
              <GuidedChat variant="page" />
            </div>
          </Reveal>

          <div className={styles.directBox}>
            <p className={styles.direct}>
              {contactPage.directLead}{' '}
              <a href={`mailto:${contact.email}`} className={styles.directLink}>
                {contact.email}
              </a>
            </p>
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                className={styles.whatsapp}
              >
                {contactPage.whatsappCta}
              </a>
            )}
            {contact.privacyNotice && (
              <p className={styles.direct}>
                {contactPage.privacyLead}{' '}
                <Link to={contact.privacyNotice} className={styles.directLink}>
                  {contactPage.privacyCta}
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      </section>

      <FaqSection
        label={contactPage.faq.label}
        title={contactPage.faq.title}
        items={contactFaqs}
      />
    </>
  )
}
