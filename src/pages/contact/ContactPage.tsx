import type { FormEvent } from 'react'
import { useAssistant } from '../../assistant/assistantContext'
import { Button } from '../../components/Button'
import { Section } from '../../components/Section'
import { contact, missions, pageIntros } from '../../data/site'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { PageIntro } from '../../layout/PageIntro'
import styles from './ContactPage.module.css'

const fields = [
  { name: 'nombre', label: 'Nombre', type: 'text', autoComplete: 'name' },
  {
    name: 'empresa',
    label: 'Empresa',
    type: 'text',
    autoComplete: 'organization',
  },
  { name: 'correo', label: 'Correo', type: 'email', autoComplete: 'email' },
  { name: 'telefono', label: 'Teléfono', type: 'tel', autoComplete: 'tel' },
] as const

/**
 * There is no backend yet, so the form composes an email in the visitor's
 * own mail app. No endpoint or token lives in the frontend.
 */
function openMailDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const value = (key: string) => String(data.get(key) ?? '').trim()
  const subject = `Diagnóstico · ${value('empresa') || value('nombre')}`
  const body = [
    `Nombre: ${value('nombre')}`,
    `Empresa: ${value('empresa')}`,
    `Correo: ${value('correo')}`,
    `Teléfono: ${value('telefono')}`,
    `Necesidad: ${value('necesidad')}`,
    '',
    value('mensaje'),
  ].join('\n')
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function ContactPage() {
  useDocumentTitle('Contacto')
  const { open } = useAssistant()

  return (
    <>
      <PageIntro {...pageIntros.contacto} />

      <Section label="Formulario de contacto">
        <div className={styles.layout}>
          <form className={styles.form} onSubmit={openMailDraft}>
            {fields.map((field) => (
              <div key={field.name} className={styles.field}>
                <label htmlFor={field.name} className={styles.label}>
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  required={field.name !== 'telefono'}
                  className={styles.input}
                />
              </div>
            ))}
            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor="necesidad" className={styles.label}>
                ¿Qué necesitas?
              </label>
              <select
                id="necesidad"
                name="necesidad"
                required
                defaultValue=""
                className={styles.input}
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {missions.map((mission) => (
                  <option key={mission.id}>{mission.name}</option>
                ))}
                <option>Otro</option>
              </select>
            </div>
            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor="mensaje" className={styles.label}>
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                className={`${styles.input} ${styles.textarea}`}
              />
            </div>
            <div className={styles.wide}>
              <Button type="submit">Enviar</Button>
              <p className={styles.hint}>
                Se abrirá tu aplicación de correo con el mensaje listo para
                enviar.
              </p>
            </div>
          </form>

          <aside className={styles.aside} aria-label="Otros canales">
            <div>
              <p className={styles.asideLabel}>Correo</p>
              <a href={`mailto:${contact.email}`} className={styles.email}>
                {contact.email}
              </a>
            </div>
            {contact.whatsapp && (
              <div>
                <p className={styles.asideLabel}>WhatsApp</p>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  className={styles.email}
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
            )}
            <p className={styles.coverage}>{contact.coverage}</p>
            <div className={styles.asideAction}>
              <Button variant="light" onClick={open}>
                Habla con el asistente
              </Button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
