import Meta from '../components/layout/Meta.jsx'
import { useState } from 'react'
import { ArrowUpRight, Clock, Mail, Map as MapIcon, MapPin, Phone } from 'lucide-react'
import FAQ from '../components/sections/FAQ.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import Button from '../components/ui/Button.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import QuoteForm from '../components/ui/QuoteForm.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Section from '../components/ui/Section.jsx'
import { pages } from '../data/pages.js'
import { site } from '../data/site.js'
import { WhatsApp } from '../lib/icons.jsx'
import { telLink, waLink } from '../lib/utils.js'

const row = 'flex gap-4'
const icon = 'grid size-10 shrink-0 place-items-center rounded-full bg-accent'
const label = 'text-eyebrow font-semibold uppercase text-stone'

export default function Contact() {
  const copy = pages.contact
  const { address } = site
  const [showMap, setShowMap] = useState(false)
  const fullAddress = `${address.street}, ${address.locality}, ${address.city}, ${address.region} ${address.postalCode}`

  const mapQuery = encodeURIComponent(fullAddress)

  return (
    <>
      <Meta title="Contact" description={copy.intro} />
      <PageHeader {...copy} crumbs={[{ label: 'Contact', to: '/contact' }]} />

      <Section containerClassName="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="self-start rounded-card bg-white p-6 shadow-card ring-1 ring-line md:p-10 lg:col-span-7">
          <h2 className="text-h3 font-semibold">{copy.formTitle}</h2>
          <p className="mt-2 text-stone">{copy.formIntro}</p>
          <QuoteForm className="mt-8" />
        </Reveal>

        <Reveal direction="right" className="lg:col-span-5">
          <section aria-labelledby="contact-details-title">
            <h2 id="contact-details-title" className="text-h3 font-semibold">{copy.detailsTitle}</h2>
            <ul className="mt-8 space-y-6">
              <li className={row}>
                <span className={icon}><Phone aria-hidden="true" className="size-4" /></span>
                <span>
                  <span className={label}>Call</span>
                  <a href={telLink(site.phone)} className="mt-1 block font-semibold hover:underline">{site.phoneDisplay}</a>
                </span>
              </li>
              <li className={row}>
                <span className={icon}><WhatsApp aria-hidden="true" className="size-4" /></span>
                <span>
                  <span className={label}>WhatsApp</span>
                  <a href={waLink(site.whatsapp, site.whatsappMessage)} className="mt-1 block font-semibold hover:underline">Message us</a>
                </span>
              </li>
              <li className={row}>
                <span className={icon}><Mail aria-hidden="true" className="size-4" /></span>
                <span>
                  <span className={label}>Email</span>
                  <a href={`mailto:${site.email}`} className="mt-1 block font-semibold hover:underline">{site.email}</a>
                </span>
              </li>
              <li className={row}>
                <span className={icon}><MapPin aria-hidden="true" className="size-4" /></span>
                <span>
                  <span className={label}>Office</span>
                  <address className="mt-1 not-italic">{fullAddress}</address>
                </span>
              </li>
              <li className={row}>
                <span className={icon}><Clock aria-hidden="true" className="size-4" /></span>
                <span>
                  <span className={label}>Hours</span>
                  <span className="mt-1 block">{site.hours}</span>
                </span>
              </li>
            </ul>
          </section>
          <div className="mt-10 aspect-4/3 overflow-hidden rounded-card bg-paper ring-1 ring-line">
            {showMap ? (
              <iframe
                title={copy.mapTitle}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            ) : (
              <div className="grid h-full place-items-center bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-size-[32px_32px] p-6">
                <div className="flex flex-col items-center gap-6 text-center">
                  <span className="grid size-14 place-items-center rounded-full bg-accent shadow-card">
                    <MapPin aria-hidden="true" className="size-6" />
                  </span>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button variant="dark" icon={MapIcon} iconPosition="left" onClick={() => setShowMap(true)}>{copy.showMap}</Button>
                    <Button variant="outline" icon={ArrowUpRight} href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} className="bg-white">
                      {copy.openMap}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </Section>

      <FAQ />
      <FinalCTA />
    </>
  )
}
