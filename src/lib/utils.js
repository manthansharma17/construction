export const cn = (...parts) => parts.filter(Boolean).join(' ')

export const formatIndian = (value, decimals = 0) =>
  new Intl.NumberFormat('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value)

export function normalizePhone(input = '') {
  let digits = String(input).replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

const tenDigits = (phone) => normalizePhone(phone) ?? String(phone).replace(/\D/g, '')

export const telLink = (phone) => `tel:+91${tenDigits(phone)}`

export const waLink = (number, message) =>
  `https://wa.me/91${tenDigits(number)}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export function validateLead(values) {
  const errors = {}
  if ((values.name ?? '').trim().length < 2) errors.name = 'Please enter your name.'
  if (!normalizePhone(values.phone)) errors.phone = 'Enter a valid 10-digit mobile number.'
  if (!(values.city ?? '').trim()) errors.city = 'Which city is the project in?'
  if (!values.service) errors.service = 'Choose a service.'
  if (!values.budget) errors.budget = 'Choose a budget range.'
  const plot = String(values.plotSize ?? '').trim()
  if (plot && !(Number(plot) > 0)) errors.plotSize = 'Plot size should be a number in sq. ft.'
  return errors
}

export const submitLead = (payload) =>
  new Promise((resolve) => {
    console.info('lead', payload)
    setTimeout(() => resolve({ ok: true }), 600)
  })

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const img = (src, alt, width = 1200, height = 800) => ({ src, alt, width, height })
