import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '../../src/router.jsx'
import { site } from '../../src/data/site.js'

const renderAt = (path) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

test('unknown routes render the not found page', async () => {
  renderAt('/does-not-exist')
  expect(await screen.findByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
})

test('primary navigation links and click-to-call are present', async () => {
  renderAt('/')
  const nav = await screen.findByRole('navigation', { name: /main/i })
  for (const name of ['About', 'Projects', 'Contact']) {
    expect(within(nav).getByRole('link', { name })).toBeInTheDocument()
  }
  expect(document.querySelector(`a[href="tel:+91${site.phone}"]`)).not.toBeNull()
})

test('Get Estimate opens the quote dialog', async () => {
  const user = userEvent.setup()
  renderAt('/')
  const [button] = await screen.findAllByRole('button', { name: /get estimate/i })
  await user.click(button)
  expect(screen.getByRole('dialog', { name: /free estimate/i })).toBeInTheDocument()
})
