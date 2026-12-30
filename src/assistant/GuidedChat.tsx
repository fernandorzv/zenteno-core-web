import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Icon } from '../components/Icon'
import { contact, guidedChat as copy } from '../data/site'
import { useMediaQuery } from '../hooks/useMediaQuery'
import styles from './GuidedChat.module.css'

/**
 * Scripted first conversation (same script as the WhatsApp Business
 * greeting). It runs entirely in the browser: no AI, no endpoint and no
 * token in the front. At the end it hands a summary to the visitor's own
 * mail (or WhatsApp, once the number exists).
 */

type Step = 'need' | 'business' | 'channel' | 'contact' | 'extra' | 'done'
type Channel = (typeof copy.channels)[number]
type Message = { id: number; from: 'bot' | 'user'; text: string }

type Answers = {
  need: string
  business: string
  channel: Channel | ''
  name: string
  reach: string
  extra: string
}

const EMPTY: Answers = {
  need: '',
  business: '',
  channel: '',
  name: '',
  reach: '',
  extra: '',
}

const ORDER: Step[] = ['need', 'business', 'channel', 'contact', 'extra']

const isPhone = (value: string) => value.replace(/\D/g, '').length >= 10
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

function summaryOf(a: Answers) {
  return [
    `Lo que necesito: ${a.need}`,
    `Mi negocio: ${a.business}`,
    `Nombre: ${a.name}`,
    `Contactarme por ${copy.channelInText[a.channel || 'Correo']}: ${a.reach}`,
    a.extra ? `Algo más: ${a.extra}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

type GuidedChatProps = {
  /** panel: inside the floating assistant; page: embedded in Contact. */
  variant?: 'panel' | 'page'
}

export function GuidedChat({ variant = 'panel' }: GuidedChatProps) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  // Phones and tablets: mailto opens the mail app the visitor already uses
  // (Gmail, Outlook, Mail…). Web compose links would open the browser.
  const touch = useMediaQuery('(hover: none) and (pointer: coarse)')
  const [messages, setMessages] = useState<Message[]>([])
  const [step, setStep] = useState<Step | null>(null)
  const [typing, setTyping] = useState(true)
  const [answers, setAnswers] = useState<Answers>(EMPTY)
  const [text, setText] = useState('')
  const [name, setName] = useState('')
  const [reach, setReach] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const nextId = useRef(0)
  const inputId = useId()
  const nameId = useId()
  const reachId = useId()

  const push = (from: Message['from'], lines: string[]) =>
    setMessages((current) => [
      ...current,
      ...lines.map((line) => ({ id: nextId.current++, from, text: line })),
    ])

  /** The bot "types" for a moment, then speaks and opens the next step. */
  const botSay = (lines: string[], next: Step) => {
    setStep(null)
    setTyping(true)
    const timer = window.setTimeout(
      () => {
        setTyping(false)
        push('bot', lines)
        setStep(next)
      },
      reduced ? 150 : 700,
    )
    timers.current.push(timer)
  }

  const start = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
    nextId.current = 0
    setMessages([])
    setAnswers(EMPTY)
    setText('')
    setName('')
    setReach('')
    setError('')
    setCopied(false)
    botSay([copy.greeting, copy.needQuestion], 'need')
  }

  // First greeting: the chat starts "typing" and speaks after a moment.
  useEffect(() => {
    const pending = timers.current
    pending.push(
      window.setTimeout(
        () => {
          setTyping(false)
          setMessages([
            { id: nextId.current++, from: 'bot', text: copy.greeting },
            { id: nextId.current++, from: 'bot', text: copy.needQuestion },
          ])
          setStep('need')
        },
        reduced ? 150 : 700,
      ),
    )
    return () => pending.forEach((timer) => window.clearTimeout(timer))
    // Runs once, when the chat mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [messages, typing, step])

  const chooseNeed = (need: string) => {
    push('user', [need])
    setAnswers((a) => ({ ...a, need }))
    botSay([copy.businessQuestion], 'business')
  }

  const chooseChannel = (channel: Channel) => {
    push('user', [channel])
    setAnswers((a) => ({ ...a, channel }))
    botSay([copy.contactQuestion[channel]], 'contact')
  }

  const submitBusiness = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const business = text.trim()
    if (!business) return
    push('user', [business])
    setAnswers((a) => ({ ...a, business }))
    setText('')
    botSay([copy.channelQuestion], 'channel')
  }

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanReach = reach.trim()
    if (!cleanName) return setError(copy.invalidName)
    if (answers.channel === 'WhatsApp' && !isPhone(cleanReach))
      return setError(copy.invalidPhone)
    if (answers.channel === 'Correo' && !isEmail(cleanReach))
      return setError(copy.invalidEmail)
    setError('')
    push('user', [`${cleanName} · ${cleanReach}`])
    setAnswers((a) => ({ ...a, name: cleanName, reach: cleanReach }))
    botSay([copy.extraQuestion], 'extra')
  }

  const finish = (extra: string) => {
    push('user', [extra || copy.extraSkip])
    setAnswers((a) => ({ ...a, extra }))
    setText('')
    botSay(
      [
        copy.doneMessage
          .replace('{name}', answers.name)
          .replace(
            '{channel}',
            copy.channelInText[answers.channel || 'Correo'],
          ),
      ],
      'done',
    )
  }

  const submitExtra = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    finish(text.trim())
  }

  const summary = summaryOf(answers)
  const subject = `Diagnóstico · ${answers.business.slice(0, 60)}`
  const to = contact.email
  const enc = encodeURIComponent
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${enc(subject)}&body=${enc(summary)}`
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${enc(subject)}&body=${enc(summary)}`
  const mailto = `mailto:${to}?subject=${enc(subject)}&body=${enc(summary)}`

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(
        `Para: ${to}\nAsunto: ${subject}\n\n${summary}`,
      )
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const position = step === null ? -1 : ORDER.indexOf(step)
  const [shown, setShown] = useState(0)
  if (position >= 0 && position + 1 !== shown) setShown(position + 1)
  const done = step === 'done'
  const progress = done ? ORDER.length : shown

  return (
    <div
      className={[styles.chat, variant === 'page' ? styles.page : '']
        .filter(Boolean)
        .join(' ')}
    >
      {variant === 'page' && (
        <div className={styles.progress}>
          <span>
            {done
              ? copy.progressDone
              : copy.progress
                  .replace('{n}', String(Math.max(progress, 1)))
                  .replace('{total}', String(ORDER.length))}
          </span>
          <i
            aria-hidden="true"
            style={{ width: `${(progress / ORDER.length) * 100}%` }}
          />
        </div>
      )}

      <div ref={bodyRef} className={styles.body} aria-live="polite">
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

        {typing && (
          <p
            className={styles.typing}
            aria-label="El asistente está escribiendo"
          >
            <span />
            <span />
            <span />
          </p>
        )}

        {step === 'need' && (
          <div className={styles.chips}>
            {copy.needs.map((need) => (
              <button
                key={need}
                type="button"
                className={styles.chip}
                onClick={() => chooseNeed(need)}
              >
                {need}
              </button>
            ))}
          </div>
        )}

        {step === 'channel' && (
          <div className={styles.chips}>
            {copy.channels.map((channel) => (
              <button
                key={channel}
                type="button"
                className={styles.chip}
                onClick={() => chooseChannel(channel)}
              >
                {channel}
              </button>
            ))}
          </div>
        )}

        {step === 'extra' && (
          <div className={styles.chips}>
            <button
              type="button"
              className={styles.chip}
              onClick={() => finish('')}
            >
              {copy.extraSkip}
            </button>
          </div>
        )}

        {step === 'done' && (
          <div className={styles.summary}>
            <pre className={styles.summaryText}>{summary}</pre>
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}?text=${enc(summary)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sendPrimary}
              >
                {copy.sendWhatsapp}
              </a>
            )}

            {touch ? (
              <a
                href={mailto}
                className={
                  contact.whatsapp ? styles.sendSecondary : styles.sendPrimary
                }
              >
                {copy.sendMail}
              </a>
            ) : (
              <>
                <p className={styles.sendLabel}>{copy.sendFrom}</p>
                <div className={styles.sendRow}>
                  <a
                    href={gmail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.sendSecondary}
                  >
                    {copy.sendGmail}
                  </a>
                  <a
                    href={outlook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.sendSecondary}
                  >
                    {copy.sendOutlook}
                  </a>
                  <a href={mailto} className={styles.sendSecondary}>
                    {copy.sendApp}
                  </a>
                </div>
              </>
            )}

            <button
              type="button"
              className={styles.copyButton}
              onClick={copySummary}
            >
              {copied ? copy.copied : copy.copy}
            </button>
            <button type="button" className={styles.restart} onClick={start}>
              {copy.restart}
            </button>
          </div>
        )}
      </div>

      {(step === 'business' || step === 'extra') && (
        <form
          className={styles.composer}
          onSubmit={step === 'business' ? submitBusiness : submitExtra}
        >
          <label htmlFor={inputId} className="visually-hidden">
            {step === 'business' ? copy.businessQuestion : copy.extraQuestion}
          </label>
          <input
            id={inputId}
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={
              step === 'business'
                ? copy.businessPlaceholder
                : copy.extraPlaceholder
            }
            autoComplete="off"
            className={styles.input}
            autoFocus={variant === 'panel'}
          />
          <button type="submit" className={styles.send} aria-label="Enviar">
            <Icon name="send" size={20} />
          </button>
        </form>
      )}

      {step === 'contact' && (
        <form className={styles.composerStack} onSubmit={submitContact}>
          <label htmlFor={nameId} className="visually-hidden">
            {copy.namePlaceholder}
          </label>
          <input
            id={nameId}
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={copy.namePlaceholder}
            autoComplete="name"
            className={styles.input}
          />
          <div className={styles.composerRow}>
            <label htmlFor={reachId} className="visually-hidden">
              {answers.channel === 'WhatsApp'
                ? copy.phonePlaceholder
                : copy.emailPlaceholder}
            </label>
            <input
              id={reachId}
              type={answers.channel === 'WhatsApp' ? 'tel' : 'email'}
              value={reach}
              onChange={(event) => setReach(event.target.value)}
              placeholder={
                answers.channel === 'WhatsApp'
                  ? copy.phonePlaceholder
                  : copy.emailPlaceholder
              }
              autoComplete={answers.channel === 'WhatsApp' ? 'tel' : 'email'}
              className={styles.input}
            />
            <button type="submit" className={styles.send} aria-label="Enviar">
              <Icon name="send" size={20} />
            </button>
          </div>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
