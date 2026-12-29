import { CircleCheck, Clock3, CircleDashed } from 'lucide-react'
import SectionHeader, { TechnicalText } from '../components/SectionHeader'
import { site } from '../data/siteContent'
const states = [
  [CircleCheck, 'safe'],
  [Clock3, 'pending'],
  [CircleDashed, 'planned'],
]
export default function Roadmap() {
  return (
    <section className="section band" id="roadmap">
      <div className="wrap">
        <SectionHeader content={site.roadmap} />
        <div className="card-grid">
          {site.roadmap.columns.map(({ title, items }, i) => {
            const [Icon, color] = states[i]
            return (
              <article
                className="rounded-xl border border-white/10 bg-white/[.015] p-3"
                key={title}
              >
                <h3 className={'tag m-2 mb-5 ' + color}>
                  <Icon size={16} className="shrink-0" aria-hidden="true" />
                  {title}
                </h3>
                <ul className="grid gap-2.5">
                  {items.map((item) => (
                    <li
                      className="rounded-lg border border-white/[.075] bg-panel p-5 leading-relaxed text-slate-300"
                      key={item}
                    >
                      <TechnicalText>{item}</TechnicalText>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
