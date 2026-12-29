import SectionHeader, { TechnicalText } from '../components/SectionHeader'
import TiltCard from '../components/TiltCard'
import { site } from '../data/siteContent'
export default function UniquenessPillars() {
  return (
    <section id="uniqueness" className="band section">
      <div className="wrap">
        <SectionHeader content={site.unique} />
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {site.unique.cards.map(({ number, title, body }, i) => (
            <TiltCard
              className={i === 0 || i === 3 ? 'pillar md:col-span-5' : 'pillar md:col-span-7'}
              key={number}
            >
              <div className="flex items-start gap-4">
                <span className="tag">{number}</span>
                <h3 className="mt-0.5">{title}</h3>
              </div>
              <p className="body mt-5">
                <TechnicalText>{body}</TechnicalText>
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
