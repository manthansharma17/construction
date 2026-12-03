import Meta from '../components/layout/Meta.jsx'
import { useParams } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import FAQ from '../components/sections/FAQ.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import Process from '../components/sections/Process.jsx'
import ProjectsGallery from '../components/sections/ProjectsGallery.jsx'
import { ServiceCard } from '../components/sections/ServicesGrid.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { pages } from '../data/pages.js'
import { findService, services } from '../data/services.js'
import { site } from '../data/site.js'
import { WhatsApp } from '../lib/icons.jsx'
import { useQuote } from '../lib/quote.jsx'
import { waLink } from '../lib/utils.js'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { open } = useQuote()
  const service = findService(slug)
  if (!service) return <NotFound />

  const copy = pages.service
  const others = services.filter((s) => s.slug !== slug).slice(0, 3)
  const name = service.title.toLowerCase()

  return (
    <>
      <Meta title={service.title} description={service.summary} image={service.image.src} />
      <PageHeader
        eyebrow={service.tagline}
        title={service.title}
        intro={service.summary}
        image={service.image}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title, to: `/services/${slug}` }]}
      >
        <Button size="lg" icon={ArrowRight} onClick={() => open(slug)}>Get estimate for {service.title}</Button>
        <div className="hidden sm:block">
          <Button size="lg" variant="outline" icon={WhatsApp} iconPosition="left" href={waLink(site.whatsapp, `${site.whatsappMessage} (${service.title})`)}>
            WhatsApp
          </Button>
        </div>
      </PageHeader>

      <Section aria-labelledby="included-title">
        <SectionHeading id="included-title" eyebrow={copy.includedEyebrow} title={copy.includedTitle} />
        <Reveal as="ul" childAs="li" stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {service.features.map((feature, i) => (
            <div key={feature} className="flex h-full flex-col justify-between gap-12 rounded-card bg-paper p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full bg-accent">
                  <Check aria-hidden="true" className="size-5" />
                </span>
                <span className="text-small font-semibold text-stone">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="text-h3 font-semibold text-balance">{feature}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <ProjectsGallery
        service={slug}
        limit={3}
        showFeatured={false}
        tone="paper"
        heading={{ eyebrow: copy.projectsEyebrow, title: `${service.title} work we’re proud of`, highlight: 'proud of' }}
      />
      <Process />
      <FAQ items={service.faqs} title={`${copy.faqTitle} ${name}`} highlight={name} />

      <Section aria-labelledby="others-title">
        <SectionHeading id="others-title" eyebrow={copy.othersEyebrow} title={copy.othersTitle} />
        <Reveal stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {others.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </Reveal>
      </Section>

      <FinalCTA service={slug} tone="paper" />
    </>
  )
}
