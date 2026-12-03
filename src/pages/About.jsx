import AboutSection from '../components/sections/About.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import Partners from '../components/sections/Partners.jsx'
import Process from '../components/sections/Process.jsx'
import Stats from '../components/sections/Stats.jsx'
import TechShowcase from '../components/sections/TechShowcase.jsx'
import ValuePillars from '../components/sections/ValuePillars.jsx'
import { pages } from '../data/pages.js'

export default function About() {
  return (
    <>
      <PageHeader {...pages.about} crumbs={[{ label: 'About', to: '/about' }]} />
      <Stats />
      <ValuePillars />
      <AboutSection cta={false} />
      <Process tone="paper" />
      <Partners />
      <TechShowcase />
      <FinalCTA />
    </>
  )
}
