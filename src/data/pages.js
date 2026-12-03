import facadeModern from '../assets/images/facade-modern.webp'
import siteCity from '../assets/images/site-city.webp'
import { img } from '../lib/utils.js'

export const pages = {
  about: {
    eyebrow: 'About us',
    title: 'Builders who still answer the phone',
    highlight: 'answer the phone',
    intro: 'Architects, engineers, interior designers and site supervisors under one roof — so one team owns your home from the first sketch to the day you move in.',
    image: img(facadeModern, 'Modern two-storey home with clean white walls and large windows'),
  },
  services: {
    eyebrow: 'Services',
    title: 'Six services, one accountable team',
    highlight: 'one accountable team',
    intro: 'Design a new home, build it, furnish it, or improve the one you have. Every service comes with a fixed price, a written schedule and a named project manager.',
    image: img(siteCity, 'Construction site with cranes against a city skyline'),
  },
  projects: {
    eyebrow: 'Our work',
    title: 'Homes we’ve built, room by room',
    highlight: 'room by room',
    intro: 'Recent homes, interiors, renovations and prefab builds. Filter by service, open any project for photos, numbers and the story behind it.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Tell us about your plot',
    highlight: 'your plot',
    intro: 'Share a few details and we’ll call you back with a ballpark estimate and next steps. Prefer to talk now? Call or WhatsApp us.',
    formTitle: 'Get a free estimate',
    formIntro: 'Takes under a minute, with no obligation.',
    detailsTitle: 'Contact details',
    mapTitle: 'Map showing our office location',
    showMap: 'Show map',
    openMap: 'Open in Google Maps',
  },
  project: {
    factsLabel: 'Project facts',
    beforeAfterEyebrow: 'Before & after',
    beforeAfterTitle: 'Drag to see the change',
    galleryEyebrow: 'Gallery',
    galleryTitle: 'Inside the project',
    next: 'Next project',
    cta: 'Get an estimate for a similar home',
  },
  service: {
    includedEyebrow: 'What’s included',
    includedTitle: 'Everything this service covers',
    projectsEyebrow: 'Related projects',
    faqTitle: 'Questions about',
    othersEyebrow: 'More services',
    othersTitle: 'Explore other services',
  },
}
