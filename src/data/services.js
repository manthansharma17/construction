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
    faqs: [
      { q: 'How long does the design stage take?', a: 'Usually 3–5 weeks: a site study, two rounds of layout revisions, then elevations, 3D views and approval drawings.' },
      { q: 'Can you design for a plot you have not bought yet?', a: 'Yes. We can do a feasibility check first, so you know what the plot allows before you commit.' },
      { q: 'Do I have to build with you if you design the house?', a: 'No. The drawings are yours. Most clients do build with us because the same team carries the design through.' },
    ],
  },
  {
    slug: 'construction',
    title: 'Construction',
    tagline: 'Quality construction, built to last',
    summary: 'Turnkey home construction with engineer supervision, branded materials and 400+ quality checks.',
    icon: 'HardHat',
    image: img(engineer, 'Site engineer in a hard hat reviewing plans outside a new home'),
    features: ['Fixed-price contract with a payment schedule', 'Branded cement, steel and fittings', 'Licensed engineer on every site', '1.5-year defect liability warranty'],
    faqs: [
      { q: 'Is the price really fixed?', a: 'Yes. The contract lists every material by brand and grade. The price changes only if you change the scope, and that change is agreed in writing first.' },
      { q: 'How do I know the work is going well?', a: 'A licensed engineer is on site, you get weekly photo updates, and you are invited to every staged quality inspection.' },
      { q: 'What happens if the handover is late?', a: 'Your contract carries an assured handover date. Delays caused by us are covered by the terms in your agreement.' },
    ],
  },
  {
    slug: 'interiors',
    title: 'Interiors',
    tagline: 'Detailed design, made to your taste',
    summary: 'Kitchens, wardrobes, lighting and finishes designed and executed by one accountable team.',
    icon: 'Sofa',
    image: img(lounge, 'Bright living room with grey sofa and lounge chairs'),
    features: ['Modular kitchens and wardrobes', 'False ceilings and lighting design', 'Material and finish selection', 'Furniture and décor styling'],
    faqs: [
      { q: 'Can you do interiors for a home you did not build?', a: 'Yes. We measure the space, check services such as wiring and plumbing, and design around what is already there.' },
      { q: 'How long do interiors take?', a: 'A typical 3BHK takes 8–12 weeks from approved design to handover, depending on the finishes you choose.' },
      { q: 'Do I get to see the design before work starts?', a: 'Yes. You approve layouts, 3D views and material samples before anything is ordered.' },
    ],
  },
  {
    slug: 'renovation',
    title: 'Renovation',
    tagline: 'Shake up or spruce up your space',
    summary: 'Structural repairs, re-plumbing, flooring and full makeovers without the chaos of managing trades.',
    icon: 'Hammer',
    image: img(painting, 'Painter rolling yellow stripes onto a wall'),
    features: ['Structural audit before work starts', 'Waterproofing, plumbing and rewiring', 'Flooring, tiling and painting', 'Phased work so you can stay in'],
    faqs: [
      { q: 'Can we live in the house during renovation?', a: 'Often, yes. We phase the work room by room and seal off dust where we can.' },
      { q: 'Do you check the structure first?', a: 'Always. A structural audit comes before any quote, so hidden problems are priced in, not discovered later.' },
      { q: 'Can you renovate just one room?', a: 'Yes. Kitchens, bathrooms and single rooms are common renovation jobs for us.' },
    ],
  },
  {
    slug: 'extension',
    title: 'Extension',
    tagline: 'Expand your home with confidence',
    summary: 'Add a floor or a room with structural checks first, so the new part and the old part stay sound.',
    icon: 'Layers',
    image: img(timber, 'Modern facade with timber screens and large windows'),
    features: ['Load assessment of the existing structure', 'Additional floors and rooms', 'Seamless matching of finishes', 'Approvals for added built-up area'],
    faqs: [
      { q: 'Can my house take another floor?', a: 'It depends on the existing foundation and columns. We assess the load first and tell you honestly what is possible.' },
      { q: 'Do I need new approvals for an extension?', a: 'Usually, yes, for added built-up area. We prepare the drawings and handle the approval process.' },
      { q: 'Will the new part match the old?', a: 'We match finishes, levels and details so the extension looks like it was always there.' },
    ],
  },
  {
    slug: 'prefab',
    title: 'Prefab',
    tagline: 'Efficient building, faster handover',
    summary: 'Factory-built rooms and studios installed on site in days, with far less dust and noise.',
    icon: 'Boxes',
    image: img(cottage, 'Small prefabricated cottage in a landscaped garden'),
    features: ['Rooms installed in as little as 5 days', 'Insulated, weatherproof panels', 'Relocatable and expandable', 'Ideal for studios, offices and guest rooms'],
    faqs: [
      { q: 'How long does a prefab room take?', a: 'Once the base is ready, a room can be installed in as little as 5 days.' },
      { q: 'Is prefab as strong as a regular building?', a: 'Our panels are insulated and weatherproof and built for long-term use. For permanent living spaces we specify the structure accordingly.' },
      { q: 'Can a prefab unit be moved later?', a: 'Yes. Units can be relocated or expanded, which suits studios, offices and guest rooms.' },
    ],
  },
]

export const findService = (slug) => services.find((s) => s.slug === slug)
