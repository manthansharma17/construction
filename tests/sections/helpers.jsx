import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { QuoteProvider } from '../../src/lib/quote.jsx'
import { routes } from '../../src/router.jsx'

export const renderWithShell = (ui) => {
  const router = createMemoryRouter([{ path: '*', element: <QuoteProvider>{ui}</QuoteProvider> }])
  return render(<RouterProvider router={router} />)
}

export const renderRoute = (path) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

export const reduceMotion = () => {
  window.matchMedia = vi.fn().mockImplementation((q) => ({ matches: q.includes('reduce'), media: q, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
}
