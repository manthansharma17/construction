import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as utils from '../../src/lib/utils.js'
import QuoteForm from '../../src/components/ui/QuoteForm.jsx'
import { QuoteProvider, useQuote } from '../../src/lib/quote.jsx'

vi.mock('../../src/lib/utils.js', async (orig) => ({
  ...(await orig()),
  submitLead: vi.fn(() => Promise.resolve({ ok: true })),
}))

afterEach(() => vi.clearAllMocks())

test('empty submit shows every required error and sends nothing', async () => {
  const user = userEvent.setup()
  render(<QuoteForm />)
  await user.click(screen.getByRole('button', { name: /get my estimate/i }))
  expect(screen.getAllByRole('alert')).toHaveLength(5)
  expect(utils.submitLead).not.toHaveBeenCalled()
})

test('valid submit sends a normalised phone and thanks the visitor', async () => {
  const user = userEvent.setup()
  render(<QuoteForm />)
  await user.type(screen.getByLabelText(/name/i), 'Ravi')
  await user.type(screen.getByLabelText(/phone/i), '+91 98765 43210')
  await user.type(screen.getByLabelText(/city/i), 'Indore')
  await user.selectOptions(screen.getByLabelText(/service/i), 'construction')
  await user.selectOptions(screen.getByLabelText(/budget/i), screen.getAllByRole('option', { name: /₹/ })[0])
  await user.click(screen.getByRole('button', { name: /get my estimate/i }))
  expect(utils.submitLead).toHaveBeenCalledWith(expect.objectContaining({ phone: '9876543210', name: 'Ravi' }))
  expect(await screen.findByText(/Thanks, Ravi/)).toBeInTheDocument()
})

function Opener() {
  const { open } = useQuote()
  return <button onClick={() => open('interiors')}>Estimate interiors</button>
}

test('useQuote().open preselects the service in the dialog', async () => {
  const user = userEvent.setup()
  render(<QuoteProvider><Opener /></QuoteProvider>)
  await user.click(screen.getByRole('button', { name: 'Estimate interiors' }))
  expect(screen.getByRole('dialog')).toBeInTheDocument()
  expect(screen.getByLabelText(/service/i)).toHaveValue('interiors')
})
