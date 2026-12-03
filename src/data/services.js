export const services = [
  {
    slug: 'architecture',
    title: 'Architecture',
    tagline: 'Smart designs, timeless spaces',
    summary: 'Plans, elevations and 3D views drawn around how your family actually lives — approved and build-ready.',
    icon: 'Compass',
  },
  {
    slug: 'construction',
    title: 'Construction',
    tagline: 'Quality construction, built to last',
    summary: 'Turnkey home construction with engineer supervision, branded materials and 400+ quality checks.',
    icon: 'HardHat',
  },
  {
    slug: 'interiors',
    title: 'Interiors',
    tagline: 'Detailed design, made to your taste',
    summary: 'Kitchens, wardrobes, lighting and finishes designed and executed by one accountable team.',
    icon: 'Sofa',
  },
  {
    slug: 'renovation',
    title: 'Renovation',
    tagline: 'Shake up or spruce up your space',
    summary: 'Structural repairs, re-plumbing, flooring and full makeovers without the chaos of managing trades.',
    icon: 'Hammer',
  },
  {
    slug: 'extension',
    title: 'Extension',
    tagline: 'Expand your home with confidence',
    summary: 'Add a floor or a room with structural checks first, so the new part and the old part stay sound.',
    icon: 'Layers',
  },
  {
    slug: 'prefab',
    title: 'Prefab',
    tagline: 'Efficient building, faster handover',
    summary: 'Factory-built rooms and studios installed on site in days, with far less dust and noise.',
    icon: 'Boxes',
  },
]

export const findService = (slug) => services.find((s) => s.slug === slug)
