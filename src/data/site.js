import heroImage from '../assets/images/hero.webp'
import villaPool from '../assets/images/villa-pool.webp'
import brickCube from '../assets/images/brick-cube.webp'
import fireplace from '../assets/images/interior-fireplace.webp'
import kitchenOpen from '../assets/images/kitchen-open.webp'
import facadeWhite from '../assets/images/facade-white.webp'
import { img } from '../lib/utils.js'

export const site = {
  name: '[Company Name]',
  shortName: '[Company]',
  city: '[City]',
  url: 'https://www.example.com',
  tagline: 'Home construction, design and interiors',
  description: 'Architecture, construction, interiors, renovation, extensions and prefab homes — one team, one fixed price, one handover date.',
  phone: '9876543210',
  phoneDisplay: '+91 98765 43210',
  whatsapp: '9876543210',
  whatsappMessage: "Hi, I'd like an estimate for my project.",
  email: 'hello@example.com',
  address: {
    street: '105, Example Complex, Main Road',
    locality: 'Central',
    city: '[City]',
    region: 'Madhya Pradesh',
    postalCode: '452001',
    country: 'IN',
  },
  hours: 'Mon–Sat, 9:30 am – 7:00 pm',
  hoursSchema: 'Mo-Sa 09:30-19:00',
  social: [
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'Instagram' },
    { label: 'Facebook', href: 'https://facebook.com/', icon: 'Facebook' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'Linkedin' },
    { label: 'YouTube', href: 'https://youtube.com/', icon: 'Youtube' },
  ],
  budgets: ['Under ₹25 lakh', '₹25–50 lakh', '₹50 lakh – ₹1 crore', '₹1 crore +'],
  responseTime: 'within 24 hours',
}

export const hero = {
  eyebrow: 'Design · Build · Interiors',
  lines: ['We build', 'homes that', 'outlast us.'],
  highlight: 'outlast',
  sub: 'One accountable team for architecture, construction and interiors — with a fixed price and a handover date you can hold us to.',
  interval: 6000,
  // Replace with the client's own photos, at least 1920 × 1080.
  slides: [
    { image: img(heroImage, 'Modern home with glass gables glowing at dusk'), caption: 'Lakeview Residence', to: '/projects/lakeview-residence' },
    { image: img(villaPool, 'Villa terrace with a curved infinity pool'), caption: 'Courtyard Villa', to: '/projects/courtyard-villa' },
    { image: img(fireplace, 'Living room with fireplace and white sofa'), caption: 'Hillside Home Interiors', to: '/projects/hillside-home-interiors' },
    { image: img(brickCube, 'Cube-shaped grey brick house on a lawn'), caption: 'Brick Cube House', to: '/projects/brick-cube-house' },
    { image: img(kitchenOpen, 'Open kitchen with a breakfast table'), caption: 'City Apartment Interiors', to: '/projects/city-apartment-interiors' },
  ],
  trust: ['130+ families', '400+ quality checks', '1.5-year warranty'],
}

export const pillars = [
  { icon: 'Target', title: 'Mission-driven', text: 'Every decision is judged by one question: will this home still be right for you in 30 years?' },
  { icon: 'ShieldCheck', title: 'Reliable', text: 'Fixed prices, written schedules and a team that answers the phone. No surprise bills at the end.' },
  { icon: 'Workflow', title: 'Process-driven', text: 'Documented methods and 400+ quality checks on every site, borrowed from large-project practice.' },
]

export const about = {
  eyebrow: 'Who we are',
  title: 'One team from first sketch to final handover',
  highlight: 'final handover',
  body: [
    'We started as a small site team and grew into a full design-build studio: architects, engineers, interior designers and site supervisors working under one roof.',
    'That means one contract, one point of contact and one team responsible for the result — not five contractors blaming each other.',
  ],
  image: img(facadeWhite, 'White modern facade with tall windows', 960, 1200),
  points: ['Licensed engineers on every site', 'Branded, specified materials', 'Weekly photo updates'],
}

export const process = [
  { title: 'Consultation', text: 'We listen to how you live, your budget and your timeline.' },
  { title: 'Site visit', text: 'Survey, soil and access checks so the plan fits the plot.' },
  { title: 'Design', text: 'Plans, elevations and 3D views, revised until they feel right.' },
  { title: 'Estimate', text: 'An itemised, fixed-price quote with every brand listed.' },
  { title: 'Approvals', text: 'We prepare drawings and handle municipal approvals.' },
  { title: 'Construction', text: 'Engineer-supervised build with weekly progress reports.' },
  { title: 'Inspection', text: 'Staged quality checks, with you invited to every one.' },
  { title: 'Handover', text: 'Keys, documents, warranty — on the date we agreed.' },
]

export const comparison = {
  us: site.shortName,
  them: 'Typical builder',
  rows: [
    { topic: 'Price', us: 'Fixed, itemised quote with a scheduled payment plan', them: 'Vague estimates and surprise bills at the end' },
    { topic: 'Convenience', us: 'Design, approvals, build and interiors under one roof', them: 'Dozens of trips to vendors and contractors' },
    { topic: 'Timelines', us: 'Written schedule and an assured handover date', them: 'Long delays with little communication' },
    { topic: 'Quality', us: 'Licensed engineers, branded materials, 400+ checks', them: 'No formal checks, unbranded materials' },
    { topic: 'Warranty', us: '1.5-year defect liability period', them: 'No warranty once you move in' },
  ],
}

export const tech = [
  { icon: 'CalendarRange', title: 'Project scheduling', text: 'A Gantt plan for every project, so each trade knows exactly when it starts.' },
  { icon: 'ChartLine', title: 'Schedule monitoring', text: 'Monthly tracking of plan versus actual, shared with you, not hidden from you.' },
  { icon: 'Smartphone', title: 'Progress app', text: 'Photos, payments and documents for your project, on your phone.' },
  { icon: 'ClipboardCheck', title: 'Quality checklists', text: 'Digital sign-offs at each stage, from rebar spacing to tile levels.' },
]

export const finalCta = {
  title: 'Ready to build something that lasts?',
  highlight: 'lasts',
  text: 'Tell us about your plot and plans. You’ll get a call back with a ballpark estimate and next steps — no obligation.',
}
