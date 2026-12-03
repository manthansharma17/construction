import blueprint from '../assets/images/blueprint.webp'
import engineer from '../assets/images/site-engineer.webp'
import lounge from '../assets/images/interior-lounge.webp'
import painting from '../assets/images/reno-painting.webp'
import timber from '../assets/images/facade-timber.webp'
import cottage from '../assets/images/prefab-cottage.webp'
import { img } from '../lib/utils.js'

export const services = [
  {
    slug: 'architecture',
    title: 'Architecture',
    tagline: 'Smart designs, timeless spaces',
    summary: 'Plans, elevations and 3D views drawn around how your family actually lives — approved and build-ready.',
    icon: 'Compass',
    image: img(blueprint, 'Architectural floor plan with a pen and ruler'),
    features: ['Site study and Vastu-aware layouts', 'Floor plans, elevations and 3D views', 'Structural design by licensed engineers', 'Municipal approval drawings'],
  },
  {
    slug: 'construction',
    title: 'Construction',
    tagline: 'Quality construction, built to last',
    summary: 'Turnkey home construction with engineer supervision, branded materials and 400+ quality checks.',
    icon: 'HardHat',
    image: img(engineer, 'Site engineer in a hard hat reviewing plans outside a new home'),
    features: ['Fixed-price contract with a payment schedule', 'Branded cement, steel and fittings', 'Licensed engineer on every site', '1.5-year defect liability warranty'],
  },
  {
    slug: 'interiors',
    title: 'Interiors',
    tagline: 'Detailed design, made to your taste',
    summary: 'Kitchens, wardrobes, lighting and finishes designed and executed by one accountable team.',
    icon: 'Sofa',
    image: img(lounge, 'Bright living room with grey sofa and lounge chairs'),
    features: ['Modular kitchens and wardrobes', 'False ceilings and lighting design', 'Material and finish selection', 'Furniture and décor styling'],
  },
  {
    slug: 'renovation',
    title: 'Renovation',
    tagline: 'Shake up or spruce up your space',
    summary: 'Structural repairs, re-plumbing, flooring and full makeovers without the chaos of managing trades.',
    icon: 'Hammer',
    image: img(painting, 'Painter rolling yellow stripes onto a wall'),
    features: ['Structural audit before work starts', 'Waterproofing, plumbing and rewiring', 'Flooring, tiling and painting', 'Phased work so you can stay in'],
  },
  {
    slug: 'extension',
    title: 'Extension',
    tagline: 'Expand your home with confidence',
    summary: 'Add a floor or a room with structural checks first, so the new part and the old part stay sound.',
    icon: 'Layers',
    image: img(timber, 'Modern facade with timber screens and large windows'),
    features: ['Load assessment of the existing structure', 'Additional floors and rooms', 'Seamless matching of finishes', 'Approvals for added built-up area'],
  },
  {
    slug: 'prefab',
    title: 'Prefab',
    tagline: 'Efficient building, faster handover',
    summary: 'Factory-built rooms and studios installed on site in days, with far less dust and noise.',
    icon: 'Boxes',
    image: img(cottage, 'Small prefabricated cottage in a landscaped garden'),
    features: ['Rooms installed in as little as 5 days', 'Insulated, weatherproof panels', 'Relocatable and expandable', 'Ideal for studios, offices and guest rooms'],
  },
]

export const findService = (slug) => services.find((s) => s.slug === slug)
