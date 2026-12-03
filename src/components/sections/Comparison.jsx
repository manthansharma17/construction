import { Check, Phone, X } from 'lucide-react'
import { comparison, site } from '../../data/site.js'
import { telLink } from '../../lib/utils.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const cell = 'block px-6 md:table-cell md:px-8 md:py-6'

export default function Comparison() {
  return (
    <Section tone="ink" aria-labelledby="comparison-title">
      <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          id="comparison-title"
          dark
          eyebrow="Why build with us"
          title="The difference is in the details you never have to chase"
          highlight="never"
        />
        <Button href={telLink(site.phone)} icon={Phone} iconPosition="left">Talk to our team</Button>
      </Reveal>

      <Reveal className="mt-12 md:mt-16">
        <table role="table" className="block w-full text-left md:table md:border-collapse">
          <caption className="sr-only">{comparison.us} compared with a {comparison.them.toLowerCase()}</caption>
          <thead role="rowgroup" className="max-md:sr-only">
            <tr role="row" className="text-eyebrow font-semibold uppercase">
              <th role="columnheader" scope="col" className={`${cell} w-1/5 text-white/50`}>What matters</th>
              <th role="columnheader" scope="col" className={`${cell} rounded-t-card border-t-2 border-accent bg-graphite text-accent`}>{comparison.us}</th>
              <th role="columnheader" scope="col" className={`${cell} text-white/50`}>{comparison.them}</th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="grid gap-4 md:table-row-group">
            {comparison.rows.map((row, i) => (
              <tr role="row" key={row.topic} className="block rounded-card bg-graphite py-6 md:table-row md:rounded-none md:bg-transparent md:py-0">
                <th role="rowheader" scope="row" className={`${cell} text-h3 font-semibold md:border-t md:border-white/10`}>{row.topic}</th>
                <td role="cell" className={`${cell} mt-4 md:mt-0 md:border-t md:border-white/10 md:bg-graphite ${i === comparison.rows.length - 1 ? 'md:rounded-b-card' : ''}`}>
                  <span className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                    <span>
                      <span className="sr-only md:hidden">{comparison.us}: </span>
                      {row.us}
                    </span>
                  </span>
                </td>
                <td role="cell" className={`${cell} mt-3 text-white/50 md:mt-0 md:border-t md:border-white/10`}>
                  <span className="flex gap-3">
                    <X aria-hidden="true" className="mt-1 size-5 shrink-0" />
                    <span>
                      <span className="sr-only md:hidden">{comparison.them}: </span>
                      {row.them}
                    </span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  )
}
