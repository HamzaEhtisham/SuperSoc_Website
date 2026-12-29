import { motion, useReducedMotion } from 'framer-motion'

export function Reveal({ children, className }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function SectionHeader({ content }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{content.eyebrow}</p>
      <h2>{content.title}</h2>
      {content.subtitle && <p className="subhead">{content.subtitle}</p>}
    </Reveal>
  )
}

export function TechnicalText({ children }) {
  return children.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))
}
