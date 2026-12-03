import { services } from '../../src/data/services.js'
import { projects } from '../../src/data/projects.js'
import { stats } from '../../src/data/stats.js'
import { faqs } from '../../src/data/faqs.js'
import { testimonials } from '../../src/data/testimonials.js'
import { partners } from '../../src/data/partners.js'
import { site, hero, pillars, about, process, comparison, tech } from '../../src/data/site.js'

const images = []
const collect = (value) => {
  if (!value || typeof value !== 'object') return
  if ('src' in value && 'alt' in value) return images.push(value)
  Object.values(value).forEach(collect)
}
collect({ services, projects, hero, about, tech, partners })

test('service slugs are unique', () => {
  expect(new Set(services.map((s) => s.slug)).size).toBe(services.length)
})

test('every project points at an existing service and has a unique slug', () => {
  const slugs = new Set(services.map((s) => s.slug))
  for (const p of projects) expect(slugs.has(p.service)).toBe(true)
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
})

test('every service has at least one project', () => {
  for (const s of services) expect(projects.some((p) => p.service === s.slug)).toBe(true)
})

test('every image has numeric dimensions', () => {
  expect(images.length).toBeGreaterThan(20)
  for (const img of images) {
    expect(typeof img.width).toBe('number')
    expect(typeof img.height).toBe('number')
  }
})

test('content collections have the agreed sizes', () => {
  expect(stats).toHaveLength(6)
  expect(pillars).toHaveLength(3)
  expect(process).toHaveLength(8)
  expect(comparison.rows).toHaveLength(5)
  expect(tech).toHaveLength(4)
  expect(faqs.length).toBeGreaterThanOrEqual(6)
  expect(testimonials.length).toBeGreaterThanOrEqual(5)
  expect(partners).toHaveLength(10)
  expect(site.phone).toMatch(/^[6-9]\d{9}$/)
})
