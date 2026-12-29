import { ShieldCheck, Radar, Radio, Network, Workflow, UserRoundCheck } from 'lucide-react'
import SectionHeader, { TechnicalText } from '../components/SectionHeader'
import TiltCard from '../components/TiltCard'
import { site } from '../data/siteContent'
const icons = [ShieldCheck, Radar, Radio, Network, Workflow, UserRoundCheck]
export default function PlatformFeatures() {
  return (
    <section id="features" className="wrap section">
      <SectionHeader content={site.features} />
      <div className="card-grid md:grid-cols-2 lg:grid-cols-3">
        {site.features.cards.map(({ title, body, tags }, i) => {
          const Icon = icons[i]
          return (
            <TiltCard key={title}>
              <Icon
                size={29}
                className="mb-6 text-technical"
                strokeWidth={1.55}
                aria-hidden="true"
              />
              <h3>{title}</h3>
              <p className="body mb-6 mt-3">
                <TechnicalText>{body}</TechnicalText>
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </TiltCard>
          )
        })}
      </div>
    </section>
  )
}
