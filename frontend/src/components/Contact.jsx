import { useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { submitContactForm } from '../services/api'
import { EMAIL } from '../data/profile'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (3+ characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [serverError, setServerError] = useState('')

  const change = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
    setErrors((er) => ({ ...er, [e.target.name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    try {
      await submitContactForm(values)
      setStatus('sent')
      setValues(empty)
    } catch (err) {
      setServerError(err.message)
      setStatus('error')
    }
  }

 const field = 'mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none transition hover:border-accent/60 focus:border-accent'
  const renderField = ({ name, label, type = 'text', area }) => (
    <div>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      {area ? (
        <textarea id={name} name={name} rows={5} value={values[name]} onChange={change} className={field} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      ) : (
        <input id={name} name={name} type={type} value={values[name]} onChange={change} className={field} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      )}
      {errors[name] && <p id={`${name}-err`} className="mt-1 text-sm text-accent">{errors[name]}</p>}
    </div>
  )

  return (
    <section id="contact" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-24">
      <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Contact</h2>
      <p className="mt-3 text-muted">
  Have a project or role in mind? Send a message, or email me directly at{' '}
  <a href={`mailto:${EMAIL}`} className="hover-link font-semibold text-accent">{EMAIL}</a>.
</p>
      <form onSubmit={submit} noValidate className="mt-8 grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {renderField({ name: 'name', label: 'Name' })}
          {renderField({ name: 'email', label: 'Email', type: 'email' })}
        </div>
        {renderField({ name: 'subject', label: 'Subject' })}
        {renderField({ name: 'message', label: 'Message', area: true })}
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={status === 'sending'} className="hover-btn inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg disabled:opacity-60">
            {status === 'sending' && <Loader2 size={18} className="animate-spin" />}
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p role="status" className="text-sm">
            {status === 'sent' && <span className="inline-flex items-center gap-2 text-muted"><CheckCircle2 size={18} className="text-accent" /> Message sent. Thank you!</span>}
            {status === 'error' && <span className="text-accent">{serverError}</span>}
          </p>
        </div>
      </form>
    </section>
  )
}
