import glassHouse from '../assets/images/glass-house.webp'
import familyHome from '../assets/images/family-home.webp'
import duplex from '../assets/images/duplex.webp'
import villaPool from '../assets/images/villa-pool.webp'
import brickCube from '../assets/images/brick-cube.webp'
import facadeWhite from '../assets/images/facade-white.webp'
import facadeTimber from '../assets/images/facade-timber.webp'
import facadeModern from '../assets/images/facade-modern.webp'
import scaffold from '../assets/images/frame-scaffold.webp'
import blueprint from '../assets/images/blueprint.webp'
import engineer from '../assets/images/site-engineer.webp'
import lounge from '../assets/images/interior-lounge.webp'
import living from '../assets/images/interior-living.webp'
import minimal from '../assets/images/interior-minimal.webp'
import fireplace from '../assets/images/interior-fireplace.webp'
import kitchenOpen from '../assets/images/kitchen-open.webp'
import kitchenTiles from '../assets/images/kitchen-tiles.webp'
import bedroomWarm from '../assets/images/bedroom-warm.webp'
import bedroomSuite from '../assets/images/bedroom-suite.webp'
import renoBefore from '../assets/images/reno-before.webp'
import renoBare from '../assets/images/reno-bare.webp'
import renoPainting from '../assets/images/reno-painting.webp'
import cottage from '../assets/images/prefab-cottage.webp'
import cabins from '../assets/images/prefab-cabins.webp'
import siteTower from '../assets/images/site-tower.webp'
import { img } from '../lib/utils.js'

const tall = (src, alt) => img(src, alt, 960, 1200)

export const projects = [
  {
    slug: 'lakeview-residence',
    title: 'Lakeview Residence',
    service: 'construction',
    location: 'Lakeview Colony, [City]',
    year: 2025,
    area: '3,200 sq. ft.',
    duration: '11 months',
    summary: 'A G+1 family home with a double-height living room and glazed gables, delivered two weeks ahead of the agreed date.',
    cover: img(glassHouse, 'Two-storey house with glass gables and a landscaped driveway'),
    before: img(scaffold, 'House under construction with scaffolding around the roof'),
    after: img(familyHome, 'Finished brick family home with a green lawn'),
    gallery: [img(glassHouse, 'Front elevation with glass gables'), img(familyHome, 'Finished home from the street'), img(living, 'Living room with fireplace wall and white sofa')],
  },
  {
    slug: 'courtyard-villa',
    title: 'Courtyard Villa',
    service: 'architecture',
    location: 'Ring Road, [City]',
    year: 2025,
    area: '5,600 sq. ft.',
    duration: '14 months',
    summary: 'A low, horizontal villa planned around an infinity pool, with deep overhangs that keep the afternoon sun off the glass.',
    cover: img(villaPool, 'Villa terrace with a curved infinity pool'),
    gallery: [img(villaPool, 'Pool terrace and deck'), img(blueprint, 'Working floor plan for the villa'), tall(facadeWhite, 'White facade with tall windows')],
  },
  {
    slug: 'brick-cube-house',
    title: 'Brick Cube House',
    service: 'architecture',
    location: 'Green Park, [City]',
    year: 2024,
    area: '2,100 sq. ft.',
    duration: '9 months',
    summary: 'A compact, solid brick home on a narrow plot, designed for low maintenance and natural cross-ventilation.',
    cover: img(brickCube, 'Cube-shaped grey brick house on a lawn'),
    gallery: [img(brickCube, 'Brick house from the garden'), tall(facadeModern, 'Detail of white modern facade')],
  },
  {
    slug: 'greenfield-duplex',
    title: 'Greenfield Duplex',
    service: 'construction',
    location: 'Greenfield Enclave, [City]',
    year: 2024,
    area: '4,400 sq. ft.',
    duration: '12 months',
    summary: 'Two mirrored family units under one roof, built on a fixed-price contract with weekly progress reports to both owners.',
    cover: img(duplex, 'Yellow duplex house with balconies under a blue sky'),
    gallery: [img(duplex, 'Duplex front view'), img(engineer, 'Site engineer checking the build'), img(siteTower, 'Construction progress on site')],
  },
  {
    slug: 'city-apartment-interiors',
    title: 'City Apartment Interiors',
    service: 'interiors',
    location: 'Central Avenue, [City]',
    year: 2025,
    area: '1,850 sq. ft.',
    duration: '10 weeks',
    summary: 'A 3BHK apartment reworked with a modular kitchen, concealed storage and warm lighting throughout.',
    cover: img(lounge, 'Living room with grey sofa and black-and-white art'),
    gallery: [img(lounge, 'Living room'), img(kitchenOpen, 'Open kitchen with breakfast table'), img(bedroomSuite, 'Master bedroom with walk-in wardrobe'), img(minimal, 'Minimal study corner')],
  },
  {
    slug: 'hillside-home-interiors',
    title: 'Hillside Home Interiors',
    service: 'interiors',
    location: 'Hill Road, [City]',
    year: 2024,
    area: '2,600 sq. ft.',
    duration: '12 weeks',
    summary: 'Full interiors for a new bungalow — fireplace wall, patterned-tile kitchen and timber-panelled bedrooms.',
    cover: img(fireplace, 'Living room with fireplace, TV and white sofa'),
    gallery: [img(fireplace, 'Living room with fireplace'), img(kitchenTiles, 'Kitchen with patterned tile backsplash'), img(bedroomWarm, 'Bedroom with timber headboard wall')],
  },
  {
    slug: 'old-town-flat-renovation',
    title: 'Old Town Flat Renovation',
    service: 'renovation',
    location: 'Old Town, [City]',
    year: 2025,
    area: '1,200 sq. ft.',
    duration: '8 weeks',
    summary: 'A 30-year-old flat stripped back to the slab: new plumbing, wiring, waterproofing, flooring and a fresh layout.',
    cover: img(living, 'Renovated living room with white sofa'),
    before: img(renoBefore, 'Stripped room with damaged ceiling before renovation'),
    after: img(living, 'Same flat after renovation with new finishes'),
    gallery: [img(renoBefore, 'Before: stripped back to the slab'), img(renoPainting, 'Painting the feature wall'), img(living, 'After: finished living room')],
  },
  {
    slug: 'terrace-floor-extension',
    title: 'Terrace Floor Extension',
    service: 'extension',
    location: 'Sector 4, [City]',
    year: 2024,
    area: '900 sq. ft. added',
    duration: '4 months',
    summary: 'A full second floor added after a load assessment of the original structure, with timber screens to match the new look.',
    cover: tall(facadeTimber, 'Facade with timber screens and large windows'),
    before: img(renoBare, 'Empty terrace room before the extension'),
    after: img(bedroomSuite, 'Finished new bedroom on the added floor'),
    gallery: [tall(facadeTimber, 'Timber-screened facade'), tall(facadeModern, 'New floor exterior'), img(bedroomSuite, 'Bedroom on the new floor')],
  },
  {
    slug: 'garden-studio',
    title: 'Garden Studio',
    service: 'prefab',
    location: 'Farmhouse Road, [City]',
    year: 2025,
    area: '320 sq. ft.',
    duration: '5 days on site',
    summary: 'An insulated prefab studio craned into a back garden and finished in under a week — used as a home office.',
    cover: img(cottage, 'Prefab cottage in a garden with stone paving'),
    gallery: [img(cottage, 'Studio in the garden'), img(cabins, 'Row of prefab cabins by the water')],
  },
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
