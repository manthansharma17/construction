import { ArrowRight, Phone } from 'lucide-react'
import triangleAccent from '../../assets/shapes/triangle-1.svg'
import triangleOutline from '../../assets/shapes/triangle-3.svg'
import { finalCta, site } from '../../data/site.js'
import { WhatsApp } from '../../lib/icons.jsx'
import { useQuote } from '../../lib/quote.jsx'
import { telLink, waLink } from '../../lib/utils.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import { Highlight } from '../ui/SectionHeading.jsx'
import Section from '../ui/Section.jsx'

export default function FinalCTA({ service, tone = 'white' }) {
  const { open } = useQuote()

  return (
    <Section tone={tone} aria-labelledby="cta-title" className="py-16! md:py-24!">
      <Reveal className="on-dark relative overflow-hidden rounded-card bg-ink px-6 py-16 text-white md:px-16 md:py-24">
        <img src={triangleAccent} alt="" aria-hidden="true" width="400" height="346" className="pointer-events-none absolute -right-20 -bottom-24 w-72 animate-[drift-1_26s_ease-in-out_infinite] motion-reduce:animate-none md:-right-10 md:w-[26rem]" />
        <img src={triangleOutline} alt="" aria-hidden="true" width="400" height="346" className="pointer-events-none absolute top-10 right-[28%] hidden w-24 animate-[drift-2_22s_ease-in-out_infinite] opacity-40 invert motion-reduce:animate-none lg:block" />
        <div className="relative max-w-3xl">
          <h2 id="cta-title" className="text-h1 font-semibold text-balance">
            <Highlight text={finalCta.title} highlight={finalCta.highlight} />
          </h2>
          <p className="mt-6 max-w-[55ch] text-white/70">{finalCta.text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button size="lg" icon={ArrowRight} onClick={() => open(service)}>Get Estimate</Button>
            <Button size="lg" variant="outline" icon={WhatsApp} iconPosition="left" href={waLink(site.whatsapp, site.whatsappMessage)}>WhatsApp</Button>
            <Button size="lg" variant="ghost" icon={Phone} iconPosition="left" href={telLink(site.phone)} className="ml-2">{site.phoneDisplay}</Button>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
