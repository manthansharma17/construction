import { screen } from '@testing-library/react'
import { projects } from '../../src/data/projects.js'
import { renderRoute } from '../sections/helpers.jsx'

const routes = ['/', '/about', '/services', '/services/interiors', '/projects', `/projects/${projects[0].slug}`, '/contact', '/nope']

test.each(routes)('%s has one h1 and never skips a heading level', async (path) => {
  renderRoute(path)
  await screen.findByRole('heading', { level: 1 })
  const levels = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => Number(h.tagName[1]))
  expect(levels.filter((l) => l === 1)).toHaveLength(1)
  levels.forEach((level, i) => {
    if (i > 0) expect(level, `heading ${i} jumps from h${levels[i - 1]} to h${level}`).toBeLessThanOrEqual(levels[i - 1] + 1)
  })
})
