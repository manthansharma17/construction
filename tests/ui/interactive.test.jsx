import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Accordion from '../../src/components/ui/Accordion.jsx'
import Modal from '../../src/components/ui/Modal.jsx'
import Lightbox from '../../src/components/ui/Lightbox.jsx'

const items = [
  { q: 'How long does a build take?', a: 'About a year.' },
  { q: 'Do you handle approvals?', a: 'Yes.' },
]

test('Accordion opens one item at a time', async () => {
  const user = userEvent.setup()
  render(<Accordion items={items} />)
  const [first, second] = screen.getAllByRole('button')
  await user.click(first)
  expect(first).toHaveAttribute('aria-expanded', 'true')
  await user.click(second)
  expect(second).toHaveAttribute('aria-expanded', 'true')
  expect(first).toHaveAttribute('aria-expanded', 'false')
})

function ModalHarness({ onClose = () => {} }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      <Modal open={open} title="Get an estimate" onClose={() => { onClose(); setOpen(false) }}>
        <button>Inside</button>
      </Modal>
    </>
  )
}

test('Modal closes on Escape and returns focus to the opener', async () => {
  const user = userEvent.setup()
  const onClose = vi.fn()
  render(<ModalHarness onClose={onClose} />)
  const opener = screen.getByRole('button', { name: 'Open' })
  await user.click(opener)
  expect(screen.getByRole('dialog', { name: 'Get an estimate' })).toBeInTheDocument()
  await user.keyboard('{Escape}')
  expect(onClose).toHaveBeenCalled()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(opener).toHaveFocus()
})

test('Modal keeps Tab focus inside the dialog', async () => {
  const user = userEvent.setup()
  render(<ModalHarness />)
  await user.click(screen.getByRole('button', { name: 'Open' }))
  for (let i = 0; i < 4; i++) await user.tab()
  expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true)
})

const images = [1, 2, 3].map((n) => ({ src: `/${n}.webp`, width: 10, height: 10, alt: `Photo ${n}` }))

test('Lightbox arrow keys move and wrap', async () => {
  const user = userEvent.setup()
  const onIndex = vi.fn()
  render(<Lightbox images={images} index={0} onIndex={onIndex} onClose={() => {}} />)
  await user.keyboard('{ArrowRight}')
  expect(onIndex).toHaveBeenLastCalledWith(1)
  await user.keyboard('{ArrowLeft}')
  expect(onIndex).toHaveBeenLastCalledWith(2)
  expect(screen.getByText('1 / 3')).toBeInTheDocument()
})
