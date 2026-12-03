import { ArrowRight, Check } from 'lucide-react'
import triangle from '../../assets/shapes/triangle-1.svg'
import { about } from '../../data/site.js'
import { stats } from '../../data/stats.js'
import Button from '../ui/Button.jsx'
import LazyImage from '../ui/LazyImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function About({ cta = true }) {
  const years = stats.find((s) => /year/i.test(s.label))

  return (
    <Section aria-labelledby="about-title" containerClassName="grid items-center gap-16 lg:grid-cols-12 lg:gap-24">
      <Reveal direction="left" className="relative lg:col-span-5">
        <img src={triangle} alt="" aria-hidden="true" width="400" height="346" className="absolute -top-12 -right-8 w-40 md:-right-12 md:w-56" />
        <LazyImage {...about.image} className="relative aspect-[4/5] rounded-card" />
        {years && (
          <div className="absolute right-4 bottom-6 rounded-card bg-ink px-6 py-5 text-white shadow-card md:-right-8">
            <p className="text-h2 font-semibold">{years.value}{years.suffix}</p>
            <p className="mt-1 text-eyebrow font-semibold uppercase text-white/60">{years.label}</p>
          </div>
        )}
      </Reveal>
      <Reveal direction="right" className="lg:col-span-7">
        <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} highlight={about.highlight} />
        <div className="mt-6 max-w-[65ch] space-y-4 text-stone">
          {about.body.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {about.points.map((p) => (
            <li key={p} className="flex items-center gap-3 font-medium">
              <span className="grid size-6 place-items-center rounded-full bg-accent">
                <Check aria-hidden="true" className="size-3.5" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        {cta && <Button to="/about" variant="dark" icon={ArrowRight} className="mt-10">Our story</Button>}
      </Reveal>
    </Section>
  )
}
