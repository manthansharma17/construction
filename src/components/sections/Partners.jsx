import { partners } from '../../data/partners.js'
import Marquee from '../ui/Marquee.jsx'
import Section from '../ui/Section.jsx'

export default function Partners() {
  return (
    <Section tight aria-labelledby="partners-title" className="border-y border-line">
      <h2 id="partners-title" className="text-center text-eyebrow font-semibold uppercase text-stone">
        Trusted brands we build with
      </h2>
      <Marquee speed={45} className="mt-10">
        {partners.map((p) => (
          <img
            key={p.name}
            {...p.logo}
            loading="lazy"
            decoding="async"
            className="h-8 w-auto opacity-60 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0"
          />
        ))}
      </Marquee>
    </Section>
  )
}
