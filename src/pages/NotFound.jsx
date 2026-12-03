import Meta from '../components/layout/Meta.jsx'
import Button from '../components/ui/Button.jsx'
import Section from '../components/ui/Section.jsx'

export default function NotFound() {
  return (
    <>
      <Meta title="Page not found" noindex />
      <Section tone="paper" className="min-h-[60svh]">
        <p className="text-eyebrow font-semibold uppercase text-stone">404</p>
        <h1 className="mt-4 text-h1 font-semibold">Page not found</h1>
        <p className="mt-6 max-w-[65ch] text-stone">The page you're looking for has moved or never existed. These might help:</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/" variant="dark">Home</Button>
          <Button to="/services" variant="outline">Services</Button>
          <Button to="/contact" variant="outline">Contact</Button>
        </div>
      </Section>
    </>
  )
}
