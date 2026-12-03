import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Button from '../../src/components/ui/Button.jsx'
import SectionHeading from '../../src/components/ui/SectionHeading.jsx'
import LazyImage from '../../src/components/ui/LazyImage.jsx'

const img = { src: '/a.webp', width: 800, height: 600, alt: 'House' }

describe('Button', () => {
  test('renders a router link with to', () => {
    render(<MemoryRouter><Button to="/x">Go</Button></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('href', '/x')
  })
  test('opens external href in a new tab', () => {
    render(<Button href="https://wa.me/1">Chat</Button>)
    expect(screen.getByRole('link', { name: 'Chat' })).toHaveAttribute('target', '_blank')
  })
  test('renders a plain button otherwise', () => {
    render(<Button>Send</Button>)
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'button')
  })
})

test('SectionHeading marks the highlighted word inside the heading', () => {
  render(<SectionHeading title="Our Work Speaks" highlight="Work" />)
  const heading = screen.getByRole('heading', { level: 2 })
  expect(heading).toHaveTextContent('Our Work Speaks')
  expect(heading.querySelector('mark')).toHaveTextContent('Work')
})

describe('LazyImage', () => {
  test('priority images load eagerly with high priority', () => {
    render(<LazyImage {...img} priority />)
    const el = screen.getByAltText('House')
    expect(el).toHaveAttribute('fetchpriority', 'high')
    expect(el).not.toHaveAttribute('loading', 'lazy')
  })
  test('default images are lazy and async', () => {
    render(<LazyImage {...img} />)
    const el = screen.getByAltText('House')
    expect(el).toHaveAttribute('loading', 'lazy')
    expect(el).toHaveAttribute('decoding', 'async')
    expect(el).toHaveAttribute('width', '800')
  })
})
