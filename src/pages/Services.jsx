import Comparison from '../components/sections/Comparison.jsx'
import FAQ from '../components/sections/FAQ.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import Process from '../components/sections/Process.jsx'
import ServicesGrid from '../components/sections/ServicesGrid.jsx'
import { pages } from '../data/pages.js'

export default function Services() {
  return (
    <>
      <PageHeader {...pages.services} crumbs={[{ label: 'Services', to: '/services' }]} />
      <ServicesGrid showHeading={false} tone="white" />
      <Process tone="paper" />
      <Comparison />
      <FAQ />
      <FinalCTA />
    </>
  )
}
