import { useId, useState } from 'react'
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react'
import { services } from '../../data/services.js'
import { site } from '../../data/site.js'
import { cn, normalizePhone, submitLead, validateLead, waLink } from '../../lib/utils.js'
import Button from './Button.jsx'

const empty = { name: '', phone: '', city: '', service: '', plotSize: '', budget: '' }

const control =
  'h-12 w-full rounded-lg border bg-white px-4 text-body text-ink transition-colors placeholder:text-stone/70 focus:border-ink focus:outline-none aria-[invalid=true]:border-red-600'

function Field({ id, label, error, optional, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex justify-between text-small font-medium">
        {label}
        {optional && <span className="font-normal text-stone">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-small text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default function QuoteForm({ defaultService = '', onSuccess, className }) {
  const uid = useId()
  const [values, setValues] = useState({ ...empty, service: defaultService })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const errors = validateLead(values)
  const shown = (name) => (touched[name] ? errors[name] : undefined)

  const bind = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    'aria-invalid': Boolean(shown(name)),
    'aria-describedby': shown(name) ? `${uid}-${name}-error` : undefined,
    className: cn(control, 'border-line'),
  })

  async function onSubmit(e) {
    e.preventDefault()
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])))
    if (Object.keys(errors).length) return
    setStatus('sending')
    try {
      await submitLead({ ...values, phone: normalizePhone(values.phone), plotSize: values.plotSize ? Number(values.plotSize) : null })
      setStatus('sent')
      onSuccess?.()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className={cn('py-4 text-center', className)} role="status">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-12 text-ink" />
        <p className="mt-6 text-h3 font-semibold">Thanks, {values.name.trim().split(' ')[0]}.</p>
        <p className="mx-auto mt-3 max-w-sm text-stone">Our team will call you {site.responseTime} with a first estimate.</p>
        <Button href={waLink(site.whatsapp, site.whatsappMessage)} variant="outline" icon={MessageCircle} iconPosition="left" className="mt-8">
          Continue on WhatsApp
        </Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className={cn('grid gap-6 sm:grid-cols-2', className)}>
      <Field id={`${uid}-name`} label="Name" error={shown('name')}>
        <input {...bind('name')} autoComplete="name" data-autofocus />
      </Field>
      <Field id={`${uid}-phone`} label="Phone" error={shown('phone')}>
        <input {...bind('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" />
      </Field>
      <Field id={`${uid}-city`} label="City" error={shown('city')}>
        <input {...bind('city')} autoComplete="address-level2" />
      </Field>
      <Field id={`${uid}-service`} label="Service" error={shown('service')}>
        <select {...bind('service')}>
          <option value="">Choose…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.title}</option>
          ))}
        </select>
      </Field>
      <Field id={`${uid}-plotSize`} label="Plot size (sq. ft.)" optional error={shown('plotSize')}>
        <input {...bind('plotSize')} inputMode="numeric" placeholder="1200" />
      </Field>
      <Field id={`${uid}-budget`} label="Budget" error={shown('budget')}>
        <select {...bind('budget')}>
          <option value="">Choose…</option>
          {site.budgets.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        {status === 'error' && (
          <p role="alert" className="mb-4 text-small text-red-700">Something went wrong. Please try again or call {site.phoneDisplay}.</p>
        )}
        <Button type="submit" size="lg" icon={ArrowRight} disabled={status === 'sending'} className="w-full">
          {status === 'sending' ? 'Sending…' : 'Get my estimate'}
        </Button>
        <p className="mt-4 text-center text-small text-stone">No spam. We reply {site.responseTime}.</p>
      </div>
    </form>
  )
}
