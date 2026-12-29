import { Component, useState, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  Radar,
  Network,
  ChevronDown,
  X,
  Pause,
  Play,
  MousePointer2,
  Radio,
  ShieldCheck,
} from 'lucide-react'
import { site } from '../data/siteContent'
import RadarFallback from './RadarFallback'
import { project } from '../utils/topology'
const t = site.topology
const targets = [...t.nodes, t.core, t.analyst]

export class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <RadarFallback {...this.props} /> : this.props.children
  }
}

export default function TopologyDeck({ Scene }) {
  const [hover, setHover] = useState(null)
  const [locked, setLocked] = useState(null)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const root = useRef(null),
    chooser = useRef(null),
    trigger = useRef(null)
  const active = hover ?? locked
  const node = targets[active]
  const moving = visible && !paused && !reduced
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    obs.observe(root.current)
    return () => obs.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (!chooser.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [open])
  function select(i) {
    setLocked(i)
    setHover(null)
    setOpen(false)
    if (open) trigger.current.focus()
  }
  return (
    <div
      ref={root}
      className={
        'deck hud-brackets lg:col-span-7 h-[320px] sm:h-[460px] lg:h-[520px] ' +
        (moving ? '' : 'paused')
      }
      role="group"
      aria-label={t.label}
      onKeyDown={(e) => {
        if (e.key === 'Escape') select(null)
      }}
    >
      <div className="deck-toolbar">
        <span className="deck-title" title={t.label}>
          <Radar size={16} aria-hidden="true" />
          {t.title}
        </span>
        <div className="flex items-center gap-1.5">
          {!reduced && (
            <button
              className="deck-control"
              aria-label={paused ? t.play : t.pause}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <div ref={chooser} className="relative">
            <button
              ref={trigger}
              className="deck-control"
              aria-label={t.modules}
              aria-expanded={open}
              aria-controls="module-list"
              onClick={() => setOpen(!open)}
            >
              <Network size={15} />
              <span>{t.modules}</span>
              <ChevronDown size={14} />
            </button>
            <div id="module-list" className="module-list" hidden={!open}>
              <button onClick={() => select(null)}>{t.reset}</button>
              {t.nodes.map((n, i) => (
                <button key={n.name} aria-pressed={locked === i} onClick={() => select(i)}>
                  <i style={{ background: n.color }} />
                  {n.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="deck-view">
        <div className="projection">
          <div className="absolute inset-0" aria-hidden="true">
            {reduced || !window.WebGL2RenderingContext ? (
              <RadarFallback active={active} />
            ) : (
              <Scene active={active} moving={moving} />
            )}
          </div>
          {targets.map((item, i) => {
            const [x, y] =
              item === t.core ? [360, 114] : item === t.analyst ? [678, 334] : project(item)
            return (
              <button
                type="button"
                key={item.name}
                aria-label={item.name}
                aria-pressed={locked === i}
                className={
                  'node-hit ' +
                  (item === t.analyst ? 'analyst-target ' : '') +
                  (x > 530 ? 'right-label' : x < 170 ? 'left-label' : '')
                }
                style={{ left: x / 7.2 + '%', top: y / 3.9 + '%', '--signal': item.color }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHover(i)
                }}
                onPointerLeave={() => setHover(null)}
                onFocus={(e) => {
                  if (e.target.matches(':focus-visible')) setHover(i)
                }}
                onBlur={() => setHover(null)}
                onClick={() => select(locked === i ? null : i)}
              >
                {active === i && <span>{item.name}</span>}
              </button>
            )
          })}
        </div>
      </div>
      <div className="readout" aria-live="polite" aria-atomic="true">
        {node ? (
          <div className="module-info">
            <div>
              <strong style={{ color: node.color }}>{node.name}</strong>
              <span>{node.detail}</span>
            </div>
            <p>{node.description}</p>
            <button onClick={() => select(null)} aria-label={t.reset}>
              <X size={17} />
            </button>
          </div>
        ) : (
          <>
            <div className="readout-primary">
              <span>
                <i />
                {t.active}
              </span>
              <span>
                <Radio size={14} />
                {t.stream}
              </span>
            </div>
            <div>
              <span>
                <ShieldCheck size={14} />
                {t.guard}
              </span>
              <span className="hover-hint">
                <MousePointer2 size={13} />
                {t.hint}
              </span>
              <span className="touch-hint">{t.touchHint}</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
