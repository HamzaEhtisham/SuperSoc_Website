import {
  FlaskConical,
  Layers3,
  Server,
  ShieldCheck,
  Radar,
  Network,
  Workflow,
  Database,
  Activity,
  Terminal,
  Radio,
} from 'lucide-react'
import { site } from '../data/siteContent'
import TopologyDeck from '../components/TopologyDeck'
const stack = [ShieldCheck, Activity, Radar, Network, Workflow, Database]
const metadata = [Server, Radio, Terminal]
export default function Hero({ Scene }) {
  const { hero } = site
  const [start, end] = hero.title.split(hero.accent)
  return (
    <section id="platform" aria-labelledby="hero-title">
      <div className="soc-grid-bg hero-surface">
        <div className="wrap hero-layout grid items-center lg:grid-cols-12">
          <div className="hero-copy lg:col-span-5">
            <p className="status">
              <span />
              {hero.status}
            </p>
            <h1 id="hero-title">
              {start}
              {end !== undefined && (
                <>
                  <span className="highlight">{hero.accent}</span>
                  {end}
                </>
              )}
            </h1>
            <p className="lede">{hero.description}</p>
            <div className="actions flex flex-wrap gap-3">
              <a href="#early-access" className="btn primary">
                <FlaskConical />
                {site.request}
              </a>
              <a href="#architecture" className="btn secondary">
                <Layers3 />
                {hero.inspect}
              </a>
            </div>
            <ul className="protocols">
              {hero.badges.map((label, i) => {
                const Icon = metadata[i]
                return (
                  <li key={label}>
                    <Icon size={14} aria-hidden="true" />
                    {label}
                  </li>
                )
              })}
            </ul>
          </div>
          <TopologyDeck Scene={Scene} />
        </div>
      </div>
      <div className="border-y border-white/10 bg-panel/60">
        <ul className="wrap proof">
          {hero.proof.map((label, i) => {
            const Icon = stack[i]
            return (
              <li key={label}>
                <Icon aria-hidden="true" />
                {label}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
