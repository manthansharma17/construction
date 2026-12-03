import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProjectsGallery from '../../src/components/sections/ProjectsGallery.jsx'
import BeforeAfter from '../../src/components/ui/BeforeAfter.jsx'
import { projects } from '../../src/data/projects.js'
import { renderWithShell } from './helpers.jsx'

const pic = (alt) => ({ src: `/${alt}.webp`, width: 10, height: 10, alt })

test('filtering by a service shows only its projects', async () => {
  const user = userEvent.setup()
  renderWithShell(<ProjectsGallery limit={Infinity} />)
  await user.click(screen.getByRole('button', { name: 'Interiors' }))
  expect(screen.getByRole('button', { name: 'Interiors' })).toHaveAttribute('aria-pressed', 'true')
  const expected = projects.filter((p) => p.service === 'interiors')
  expect(screen.getAllByRole('article')).toHaveLength(expected.length)
  for (const p of expected) expect(screen.getByRole('link', { name: p.title })).toBeInTheDocument()
})

test('clicking a project photo opens the lightbox', async () => {
  const user = userEvent.setup()
  renderWithShell(<ProjectsGallery limit={Infinity} showFeatured={false} />)
  await user.click(screen.getAllByRole('button', { name: /view photos/i })[0])
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

test('BeforeAfter slider moves the reveal edge', () => {
  renderWithShell(<BeforeAfter before={pic('Before')} after={pic('After')} />)
  fireEvent.change(screen.getByRole('slider'), { target: { value: '30' } })
  expect(screen.getByTestId('after-layer').style.clipPath).toContain('30%')
})
