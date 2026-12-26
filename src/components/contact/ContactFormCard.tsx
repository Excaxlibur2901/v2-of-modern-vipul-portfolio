import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Pencil,
  Tag,
  User,
} from 'lucide-react'
import { CONTACT_EMAIL, SUBJECT_OPTIONS } from '../../data/contact'

interface FormFields {
  name: string
  email: string
  subject: string
  message: string
  honeypot: string
}

interface FieldErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const COOLDOWN_KEY = 'vipul-contact-last-submit'
const COOLDOWN_MS = 30_000

function validateFields(fields: FormFields): FieldErrors {
  const errors: FieldErrors = {}
  const nameTrim = fields.name.trim()
  const emailTrim = fields.email.trim()
  const messageTrim = fields.message.trim()

  if (nameTrim.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrim)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!fields.subject.trim()) {
    errors.subject = 'Please select a subject.'
  }
  if (messageTrim.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).'
  }
  return errors
}

interface ContactFormCardProps {
  presetSubjectSignal?: { subject: string; nonce: number } | null
}

export function ContactFormCard({ presetSubjectSignal }: ContactFormCardProps) {
  const mountedAtRef = useRef<number>(Date.now())
  const nameInputRef = useRef<HTMLInputElement | null>(null)

  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [statusMessage, setStatusMessage] = useState<string>('')
  const [highlightCard, setHighlightCard] = useState(false)

  useEffect(() => {
    if (!presetSubjectSignal) return
    setFields((prev) => ({ ...prev, subject: presetSubjectSignal.subject }))
    setErrors((prev) => ({ ...prev, subject: undefined }))
    setSubmitState('idle')
    setHighlightCard(true)
    nameInputRef.current?.focus({ preventScroll: false })
    const id = window.setTimeout(() => setHighlightCard(false), 1200)
    return () => window.clearTimeout(id)
  }, [presetSubjectSignal])

  const updateField = <K extends keyof FormFields>(key: K, value: FormFields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }))
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(fields.subject || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
    )
    return `mailto:${CONTACT_EMAIL}?subject=${subj}&body=${body}`
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (fields.honeypot.trim().length > 0) {
      setSubmitState('success')
      setStatusMessage('Thank you! Your message has been received.')
      return
    }

    if (Date.now() - mountedAtRef.current < 2000) {
      setSubmitState('error')
      setStatusMessage('Please take a moment to review your message before sending.')
      return
    }

    try {
      const lastSent = Number(window.sessionStorage.getItem(COOLDOWN_KEY) || '0')
      if (lastSent && Date.now() - lastSent < COOLDOWN_MS) {
        setSubmitState('error')
        setStatusMessage('Please wait a few seconds before sending another message.')
        return
      }
    } catch {
      // Ignore sessionStorage restrictions
    }

    const validation = validateFields(fields)
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }

    setSubmitState('submitting')
    setStatusMessage('')

    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject.trim(),
          message: fields.message.trim(),
          _subject: `[Portfolio] ${fields.subject.trim()} — ${fields.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }

      try {
        window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()))
      } catch {
        // Ignore sessionStorage restrictions
      }

      setSubmitState('success')
      setStatusMessage(
        `Message sent to ${CONTACT_EMAIL}. Thank you for reaching out — I'll get back to you soon.`,
      )
      setFields({ name: '', email: '', subject: '', message: '', honeypot: '' })
    } catch {
      setSubmitState('error')
      setStatusMessage(
        'Could not reach the email service right now. You can retry or send directly via your email app.',
      )
    }
  }

  const inputBase =
    'w-full rounded-[10px] border bg-[#FFF8F2]/90 py-2.5 pl-9 pr-3.5 text-[0.88rem] text-[#171717] placeholder:text-[#625B55]/80 transition-all duration-200 focus:border-[#F36B21] focus:bg-[#FFFCF9] focus:outline-none dark:bg-[#1a1512]/90 dark:text-[#f4ede2] dark:placeholder:text-[#8b8072] dark:focus:bg-[#1f1915]'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-[20px] border bg-[#FFFCF9]/96 p-5 shadow-[0_22px_52px_-26px_rgba(148,78,28,0.24)] backdrop-blur-md transition-all duration-400 dark:bg-[#14110f]/90 dark:shadow-[0_24px_56px_-28px_rgba(0,0,0,0.85)] sm:p-7 ${
        highlightCard
          ? 'border-[#F36B21] ring-2 ring-[#F36B21]/25'
          : 'border-[#F2D8C7] dark:border-[#c9b498]/24'
      }`}
    >
      {/* Card Header */}
      <div className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eb610e]/12 text-[#eb610e] ring-4 ring-[#eb610e]/6">
          <Mail className="h-5 w-5" strokeWidth={2} />
        </span>
        <div>
          <h3 className="font-serif text-[1.45rem] font-bold italic leading-tight text-[#14110e] dark:text-[#f4ede2] sm:text-[1.6rem]">
            Send a Message
          </h3>
          <p className="mt-0.5 text-[0.82rem] text-[#5c5349] dark:text-[#a99d8f]">
            Fill in the details and I&apos;ll get back to you soon.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
        {/* Honeypot anti-spam trap */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-company-website">Website</label>
          <input
            id="contact-company-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={fields.honeypot}
            onChange={(e) => updateField('honeypot', e.target.value)}
          />
        </div>

        {/* Name & Email Row */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your Name
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f6458] dark:text-[#a99d8f]"
                strokeWidth={1.8}
              />
              <input
                ref={nameInputRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your Name"
                value={fields.name}
                onChange={(e) => updateField('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`${inputBase} ${
                  errors.name
                    ? 'border-red-500/75 dark:border-red-400/75'
                    : 'border-[#14110e]/14 dark:border-[#f4ede2]/16'
                }`}
              />
            </div>
            {errors.name && (
              <p id="contact-name-error" className="mt-1 text-[0.72rem] text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your Email
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f6458] dark:text-[#a99d8f]"
                strokeWidth={1.8}
              />
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your Email"
                value={fields.email}
                onChange={(e) => updateField('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${inputBase} ${
                  errors.email
                    ? 'border-red-500/75 dark:border-red-400/75'
                    : 'border-[#14110e]/14 dark:border-[#f4ede2]/16'
                }`}
              />
            </div>
            {errors.email && (
              <p id="contact-email-error" className="mt-1 text-[0.72rem] text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Subject Dropdown */}
        <div>
          <label htmlFor="contact-subject" className="sr-only">
            Subject
          </label>
          <div className="relative">
            <Tag
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f6458] dark:text-[#a99d8f]"
              strokeWidth={1.8}
            />
            <select
              id="contact-subject"
              name="subject"
              value={fields.subject}
              onChange={(e) => updateField('subject', e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className={`${inputBase} appearance-none pr-9 ${
                !fields.subject ? 'text-[#7c7063] dark:text-[#8b8072]' : ''
              } ${
                errors.subject
                  ? 'border-red-500/75 dark:border-red-400/75'
                  : 'border-[#14110e]/14 dark:border-[#f4ede2]/16'
              }`}
            >
              <option value="" disabled>
                Subject
              </option>
              {SUBJECT_OPTIONS.map((opt) => (
                <option
                  key={opt}
                  value={opt}
                  className="bg-[#fbf7f2] text-[#14110e] dark:bg-[#171310] dark:text-[#f4ede2]"
                >
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f6458] dark:text-[#a99d8f]" />
          </div>
          {errors.subject && (
            <p id="contact-subject-error" className="mt-1 text-[0.72rem] text-red-600 dark:text-red-400">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message Textarea */}
        <div>
          <label htmlFor="contact-message" className="sr-only">
            Your Message
          </label>
          <div className="relative">
            <Pencil
              className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#6f6458] dark:text-[#a99d8f]"
              strokeWidth={1.8}
            />
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Your Message..."
              value={fields.message}
              onChange={(e) => updateField('message', e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputBase} min-h-[120px] resize-y pt-3 ${
                errors.message
                  ? 'border-red-500/75 dark:border-red-400/75'
                  : 'border-[#14110e]/14 dark:border-[#f4ede2]/16'
              }`}
            />
          </div>
          {errors.message && (
            <p id="contact-message-error" className="mt-1 text-[0.72rem] text-red-600 dark:text-red-400">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#eb610e] px-6 py-3 text-[0.9rem] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(235,97,14,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d85407] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitState === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        {/* Feedback Banner */}
        <AnimatePresence mode="wait">
          {submitState === 'success' && (
            <motion.div
              key="success-banner"
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-[0.82rem] text-emerald-800 dark:text-emerald-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{statusMessage}</span>
            </motion.div>
          )}

          {submitState === 'error' && (
            <motion.div
              key="error-banner"
              role="alert"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex flex-col gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-[0.82rem] text-red-700 dark:text-red-300"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
              <a
                href={buildMailtoHref()}
                className="inline-flex w-fit items-center gap-1.5 font-semibold underline decoration-[#eb610e]/60 underline-offset-2 hover:text-[#eb610e]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open in Email App</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  )
}
