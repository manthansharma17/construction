import { process } from '../../data/site.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Process({ tone = 'white' }) {
  return (
    <Section tone={tone} aria-labelledby="process-title">
      <Reveal>
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title="Eight clear steps from first call to keys"
          highlight="first call to keys"
          intro="You always know what happens next, who is responsible and when it will be done."
        />
      </Reveal>
      <Reveal as="ol" childAs="li" stagger step={80} className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {process.map((step, i) => (
          <div key={step.title} className="relative border-t border-line pt-6 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-12 before:bg-accent">
            <span className="text-small font-semibold text-stone tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 text-h3 font-semibold">{step.title}</h3>
            <p className="mt-3 text-stone">{step.text}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
