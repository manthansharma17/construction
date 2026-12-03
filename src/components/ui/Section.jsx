import { cn } from '../../lib/utils.js'
import Container from './Container.jsx'

const tones = {
  white: 'bg-white text-ink',
  paper: 'bg-paper text-ink',
  ink: 'on-dark bg-ink text-white',
}

export default function Section({ id, tone = 'white', tight = false, className, containerClassName, children, ...rest }) {
  return (
    <section
      id={id}
      className={cn('relative', tight ? 'py-12 md:py-16' : 'py-20 md:py-28 lg:py-32', tones[tone], className)}
      {...rest}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
