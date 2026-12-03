import { cn, formatIndian, normalizePhone, telLink, waLink, validateLead } from '../../src/lib/utils.js'

const valid = { name: 'Ravi', phone: '9876543210', city: 'Indore', service: 'construction', budget: '50-75L', plotSize: '' }

describe('formatIndian', () => {
  test('groups by lakh', () => expect(formatIndian(118300)).toBe('1,18,300'))
  test('keeps fixed decimals', () => expect(formatIndian(197.73, 2)).toBe('197.73'))
})

describe('normalizePhone', () => {
  test('strips +91 and spaces', () => expect(normalizePhone('+91 98765 43210')).toBe('9876543210'))
  test('strips leading 0 and dashes', () => expect(normalizePhone('098765-43210')).toBe('9876543210'))
  test('rejects 9 digits', () => expect(normalizePhone('987654321')).toBeNull())
  test('rejects numbers not starting 6-9', () => expect(normalizePhone('5876543210')).toBeNull())
})

describe('links', () => {
  test('waLink encodes message', () => expect(waLink('9876543210', 'Hi there')).toBe('https://wa.me/919876543210?text=Hi%20there'))
  test('waLink without message', () => expect(waLink('9876543210')).toBe('https://wa.me/919876543210'))
  test('telLink', () => expect(telLink('98765 43210')).toBe('tel:+919876543210'))
})

describe('validateLead', () => {
  test('flags every required field', () => {
    const errors = validateLead({ name: 'A', phone: '123', city: '', service: '', budget: '' })
    expect(Object.keys(errors).sort()).toEqual(['budget', 'city', 'name', 'phone', 'service'])
  })
  test('accepts a valid lead with empty plot size', () => expect(validateLead(valid)).toEqual({}))
  test('rejects negative plot size', () => expect(validateLead({ ...valid, plotSize: '-5' })).toHaveProperty('plotSize'))
})

test('cn joins truthy parts', () => expect(cn('a', false, null, 'b')).toBe('a b'))
