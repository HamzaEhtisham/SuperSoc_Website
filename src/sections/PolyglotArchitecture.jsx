import { useState } from 'react'
import { Server, Network, Database, Files, Layers3 } from 'lucide-react'
import { site } from '../data/siteContent'
import SectionHeader, { TechnicalText } from '../components/SectionHeader'

const icons = [Server, Network, Database, Files]
const data = site.architecture
export default function PolyglotArchitecture() {
  const [selected, setSelected] = useState(0)
  const [hover, setHover] = useState(null)
  const active = hover ?? selected
  const layer = data.layers[active]
  const Icon = icons[active]
  return (
    <section id="architecture" className="section wrap">
      <SectionHeader content={data} />
      <div className="layer-layout">
        <div className="stack-scene">
          <div className="stack preserve-3d">
            {data.layers.map(({ name, layer }, i) => {
              const Symbol = icons[i]
              return (
                <button
                  key={name}
                  aria-pressed={selected === i}
                  aria-controls="inspector"
                  style={{ '--order': i, '--level': 1.5 - i }}
                  className={'slab preserve-3d ' + (active === i ? 'selected' : '')}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setHover(i)
                  }}
                  onPointerLeave={() => setHover(null)}
                  onFocus={(event) => {
                    if (event.target.matches(':focus-visible')) setHover(i)
                  }}
                  onBlur={() => setHover(null)}
                  onClick={() => {
                    setSelected(i)
                    setHover(null)
                  }}
                >
                  <Symbol aria-hidden="true" />
                  <span>{layer}</span>
                  <strong>{name}</strong>
                  {i < 3 && (
                    <>
                      <i className="rail left-4" />
                      <i className="rail right-4" />
                    </>
                  )}
                </button>
              )
            })}
          </div>
        </div>
        <div
          id="inspector"
          className="panel hud-brackets p-6 sm:p-9"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="eyebrow flex items-center gap-2 uppercase">
            <Layers3 size={17} />
            {data.inspector}
          </p>
          <div className="my-6 flex items-center gap-3 border-t border-white/10 pt-6 font-mono text-sm text-sky-200">
            <Icon size={22} />
            {layer.layer}
          </div>
          <h3 className="text-2xl">{layer.name}</h3>
          <p className="body mt-4">
            <TechnicalText>{layer.body}</TechnicalText>
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {layer.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 border-y border-white/10 py-6 font-mono text-sm text-slate-400">
        {data.stack.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  )
}
