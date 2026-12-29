import SectionHeader, { TechnicalText } from '../components/SectionHeader'
import { site } from '../data/siteContent'
export default function Pipeline() {
  return (
    <section className="section soc-grid-bg" id="pipeline">
      <div className="wrap">
        <SectionHeader content={site.pipeline} />
        <ol className="track">
          {site.pipeline.steps.map(({ number, title, body }) => (
            <li key={number}>
              <span className="step">{number}</span>
              <h3>{title}</h3>
              <p className="body mt-3">
                <TechnicalText>{body}</TechnicalText>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
