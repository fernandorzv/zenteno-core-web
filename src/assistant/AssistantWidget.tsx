import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { assistant, contact } from '../data/site'
import markWhite from '../assets/zenteno-core-mark-white.png'
import { useAssistant } from './assistantContext'
import styles from './AssistantWidget.module.css'

type Message = { id: number; from: 'bot' | 'user'; text: string }

// The conversational backend is not connected yet, so every answer points
// to a real channel instead of pretending to chat.
const PLACEHOLDER_REPLY = `Gracias. Muy pronto podré ayudarte aquí mismo; mientras tanto escríbenos a ${contact.email} y te respondemos con un primer diagnóstico.`

export function AssistantWidget() {
  const { isOpen, close, toggle } = useAssistant()
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: 'bot', text: assistant.greeting },
  ])
  const [draft, setDraft] = useState('')
  const panelRef = useRef<HTMLDivElement>(null)
  const fabRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const inputId = useId()

  useEffect(() => {
    if (!isOpen) return
    panelRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        fabRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close])

  const send = (text: string) => {
    const clean = text.trim()
    if (!clean) return
    setMessages((current) => [
      ...current,
      { id: current.length, from: 'user', text: clean },
      { id: current.length + 1, from: 'bot', text: PLACEHOLDER_REPLY },
    ])
    setDraft('')
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    send(draft)
  }

  const hasUserMessages = messages.some((message) => message.from === 'user')

  return (
    <>
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          className={styles.panel}
        >
          <div className={styles.head}>
            <span className={styles.avatar}>
              <img src={markWhite} alt="" width={22} height={22} />
            </span>
            <div className={styles.headText}>
              <p id={titleId} className={styles.title}>
                {assistant.name}
              </p>
              <p className={styles.status}>
                <span className={styles.dot} aria-hidden="true" />
                {assistant.status}
              </p>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={close}
              aria-label="Cerrar asistente"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className={styles.body} aria-live="polite">
            {messages.map((message) => (
              <p
                key={message.id}
                className={
                  message.from === 'bot' ? styles.botBubble : styles.userBubble
                }
              >
                {message.text}
              </p>
            ))}
            {!hasUserMessages && (
              <div className={styles.chips}>
                {assistant.quickReplies.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    className={styles.chip}
                    onClick={() => send(reply)}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className={styles.composer} onSubmit={onSubmit}>
            <label htmlFor={inputId} className="visually-hidden">
              Escribe tu mensaje
            </label>
            <input
              id={inputId}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escribe tu mensaje…"
              autoComplete="off"
              className={styles.input}
            />
            <button
              type="submit"
              className={styles.send}
              aria-label="Enviar mensaje"
            >
              <Icon name="send" size={20} />
            </button>
          </form>

          <div className={styles.actions}>
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                className={styles.secondaryAction}
              >
                Continuar por WhatsApp
              </a>
            )}
            <Link
              to="/contacto"
              className={styles.primaryAction}
              onClick={close}
            >
              Agendar llamada
            </Link>
          </div>
        </div>
      )}

      <div className={styles.launcher}>
        <button
          ref={fabRef}
          type="button"
          className={styles.fab}
          onClick={toggle}
          aria-expanded={isOpen}
          aria-label={
            isOpen ? 'Cerrar asistente' : `Abrir asistente: ${assistant.teaser}`
          }
        >
          <Icon name={isOpen ? 'close' : 'chat'} size={26} />
        </button>
        {!isOpen && (
          <span className={styles.teaser} aria-hidden="true">
            {assistant.teaser}
          </span>
        )}
      </div>
    </>
  )
}
