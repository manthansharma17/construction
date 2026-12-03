import Meta from '../components/layout/Meta.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import ProjectsGallery from '../components/sections/ProjectsGallery.jsx'
import { pages } from '../data/pages.js'

export default function Projects() {
  return (
    <>
      <Meta title="Projects" description={pages.projects.intro} />
      <PageHeader {...pages.projects} crumbs={[{ label: 'Projects', to: '/projects' }]} />
      <ProjectsGallery showHeading={false} limit={Infinity} />
      <FinalCTA tone="paper" />
    </>
  )
}
