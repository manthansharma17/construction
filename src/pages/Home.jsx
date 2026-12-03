import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

export default function Home() {
  return (
    <>
      <Section tone="paper" className="min-h-[70svh]">
        <SectionHeading as="h1" eyebrow="Phase A preview" title="Layout, tokens and components are ready" highlight="ready" intro="Home sections arrive in Phase B. Scroll to see the navbar hide and show, the sticky estimate buttons, and the footer." />
      </Section>
      <Section><div className="h-[120svh]" /></Section>
    </>
  )
}
