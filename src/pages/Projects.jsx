import FinalCTA from '../components/sections/FinalCTA.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import ProjectsGallery from '../components/sections/ProjectsGallery.jsx'
import { pages } from '../data/pages.js'

export default function Projects() {
  return (
    <>
      <PageHeader {...pages.projects} crumbs={[{ label: 'Projects', to: '/projects' }]} />
      <ProjectsGallery showHeading={false} limit={Infinity} />
      <FinalCTA tone="paper" />
    </>
  )
}
