import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '../src/router.jsx'

test('app renders the home page at /', async () => {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ['/'] })} />)
  expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument()
})
