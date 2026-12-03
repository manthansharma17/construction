import p1 from '../assets/partners/partner-1.svg'
import p2 from '../assets/partners/partner-2.svg'
import p3 from '../assets/partners/partner-3.svg'
import p4 from '../assets/partners/partner-4.svg'
import p5 from '../assets/partners/partner-5.svg'
import p6 from '../assets/partners/partner-6.svg'
import p7 from '../assets/partners/partner-7.svg'
import p8 from '../assets/partners/partner-8.svg'
import p9 from '../assets/partners/partner-9.svg'
import p10 from '../assets/partners/partner-10.svg'

const logos = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10]

export const partners = logos.map((src, i) => ({
  name: `Partner brand ${i + 1}`,
  logo: { src, alt: `Partner brand ${i + 1}`, width: 180, height: 40 },
}))
