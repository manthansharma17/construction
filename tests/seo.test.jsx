import { waitFor } from '@testing-library/react'
import { findProject, projects } from '../src/data/projects.js'
import { findService } from '../src/data/services.js'
import { site } from '../src/data/site.js'
import { renderRoute } from './sections/helpers.jsx'

const description = () => document.head.querySelector('meta[name="description"]')?.getAttribute('content')

test('home page title names the company, what it does and the city', async () => {
  renderRoute('/')
  await waitFor(() => expect(document.title).toBe(`${site.name} — ${site.tagline}, ${site.city}`))
  expect(description()).toBe(site.description)
})

test('inner pages use "Page · Company" titles', async () => {
  renderRoute('/about')
  await waitFor(() => expect(document.title).toBe(`About · ${site.name}`))
})

test('a service page describes itself with its own summary', async () => {
  const s = findService('interiors')
  renderRoute('/services/interiors')
  await waitFor(() => expect(document.title).toBe(`${s.title} · ${site.name}`))
  expect(description()).toBe(s.summary)
  expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(/^https?:\/\//)
})

test('a project page uses the project title', async () => {
  const p = findProject(projects[0].slug)
  renderRoute(`/projects/${p.slug}`)
  await waitFor(() => expect(document.title).toBe(`${p.title} · ${site.name}`))
})

test('the not found page asks search engines not to index it', async () => {
  renderRoute('/nope')
  await waitFor(() => expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex'))
})

test('the app publishes the business as a GeneralContractor', async () => {
  renderRoute('/')
  await waitFor(() => expect(document.querySelector('script[type="application/ld+json"][data-schema="business"]')).not.toBeNull())
  const data = JSON.parse(document.querySelector('script[data-schema="business"]').textContent)
  expect(data['@type']).toBe('GeneralContractor')
  expect(data.telephone).toBe(`+91${site.phone}`)
  expect(data.address.postalCode).toBe(site.address.postalCode)
  expect(data.openingHours).toBe(site.hoursSchema)
})
