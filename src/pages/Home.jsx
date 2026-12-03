import Meta from '../components/layout/Meta.jsx'
import About from '../components/sections/About.jsx'
import Comparison from '../components/sections/Comparison.jsx'
import FAQ from '../components/sections/FAQ.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import Hero from '../components/sections/Hero.jsx'
import Partners from '../components/sections/Partners.jsx'
import Process from '../components/sections/Process.jsx'
import ProjectsGallery from '../components/sections/ProjectsGallery.jsx'
import ServicesGrid from '../components/sections/ServicesGrid.jsx'
import Stats from '../components/sections/Stats.jsx'
import TechShowcase from '../components/sections/TechShowcase.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import ValuePillars from '../components/sections/ValuePillars.jsx'

export default function Home() {
  return (
    <>
      <Meta />
      <Hero />
      <div className="relative z-10 bg-white shadow-[0_-24px_48px_-24px_rgb(17_17_17/0.18)]">
        <Stats />
        <ValuePillars />
        <About />
        <ServicesGrid />
        <Process />
        <ProjectsGallery />
        <Partners />
        <Comparison />
        <TechShowcase />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </div>
    </>
  )
}
