import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useTexts } from '../i18n'

type Field = 'name' | 'email' | 'message'
type FieldErrors = Partial<Record<Field, 'invalid' | 'links'>>
const fieldNames: Field[] = ['name', 'email', 'message']

/** Sends to functions/api/contact.js, which checks everything again. */
export function ContactForm() {
  const { t, lang, privacy } = useTexts()
  const f = t.contact.form
  const form = useRef<HTMLFormElement>(null)
  const openedAt = useRef(0)
  const [ready, setReady] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'tooMany' | 'failed'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})

  // The button works once the page's script runs: the finished HTML is visible before that.
  useEffect(() => {
    openedAt.current = performance.now()
    setReady(true)
  }, [])

  const control = (name: Field) => form.current!.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement

  function showErrors(found: FieldErrors) {
    setErrors(found)
    setState('idle')
    const first = fieldNames.find((name) => found[name])
    if (first) control(first).focus()
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'sending') return
    const wrong = fieldNames.filter((name) => !control(name).validity.valid)
    if (wrong.length) return showErrors(Object.fromEntries(wrong.map((name) => [name, 'invalid'])))

    const values = Object.fromEntries(new FormData(event.currentTarget))
    setErrors({})
    setState('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, lang, elapsed: Math.round(performance.now() - openedAt.current) }),
      })
      const answer = (await response.json()) as { ok: boolean; fields?: FieldErrors }
      if (response.ok && answer.ok) {
        form.current?.reset()
        setState('sent')
      } else if (answer.fields) showErrors(answer.fields)
      else setState(response.status === 429 ? 'tooMany' : 'failed')
    } catch {
      setState('failed')
    }
  }

  const props = (name: Field) => ({
    id: `contact-${name}`,
    name,
    required: true,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })
  const error = (name: Field) =>
    errors[name] && (
      <span className="contact-error" id={`contact-${name}-error`}>
        {errors[name] === 'links' ? f.errors.links : f.errors[name]}
      </span>
    )

  return (
    <form className="contact-form" ref={form} method="post" action="/api/contact" noValidate onSubmit={send} aria-labelledby="contact-form-title">
      <h3 id="contact-form-title">{f.title}</h3>
      <div className="contact-field">
        <label htmlFor="contact-name">{f.name}</label>
        <input {...props('name')} type="text" maxLength={100} autoComplete="name" />
        {error('name')}
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">{f.email}</label>
        <input {...props('email')} type="email" maxLength={254} autoComplete="email" />
        {error('email')}
      </div>
      <div className="contact-field contact-message">
        <label htmlFor="contact-message">{f.message}</label>
        <textarea {...props('message')} rows={6} minLength={10} maxLength={5000} />
        {error('message')}
      </div>
      {/* A trap for bots: people never see or reach it. */}
      <div className="visually-hidden" aria-hidden="true">
        <input name="trap" type="text" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
      </div>
      <div className="contact-send">
        <button className="button button-gold" type="submit" disabled={!ready || state === 'sending'}>
          {state === 'sending' ? f.sending : f.send}
        </button>
        <small>
          {f.note} <a href={privacy}>{t.footer.privacy}</a>
        </small>
      </div>
      <p className={state === 'sent' ? 'contact-status' : 'contact-status contact-error'} role="status">
        {state === 'sent' && f.sent}
        {state === 'tooMany' && f.errors.tooMany}
        {state === 'failed' && f.errors.failed}
      </p>
    </form>
  )
}
