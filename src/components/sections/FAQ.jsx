import { Phone } from 'lucide-react'
import { faqs } from '../../data/faqs.js'
import { site } from '../../data/site.js'
import { WhatsApp } from '../../lib/icons.jsx'
import { telLink, waLink } from '../../lib/utils.js'
import Accordion from '../ui/Accordion.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function FAQ({ items = faqs, title = 'Questions we hear every week', highlight = 'every week', tone = 'paper' }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return (
    <Section tone={tone} aria-labelledby="faq-title" containerClassName="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5">
        <SectionHeading id="faq-title" eyebrow="FAQ" title={title} highlight={highlight} intro="Still unsure about something? Ask us directly — a real person picks up." />
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={telLink(site.phone)} variant="dark" icon={Phone} iconPosition="left">{site.phoneDisplay}</Button>
          <Button href={waLink(site.whatsapp, site.whatsappMessage)} variant="outline" icon={WhatsApp} iconPosition="left">WhatsApp</Button>
        </div>
      </Reveal>
      <Reveal className="lg:col-span-7">
        <Accordion items={items} defaultOpen={0} />
      </Reveal>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Section>
  )
}
