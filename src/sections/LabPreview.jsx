import { useState } from 'react'
import {
  Activity,
  CircleCheck,
  Database,
  Fingerprint,
  Monitor,
  Network,
  Radar,
  RotateCcw,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react'
import { site } from '../data/siteContent'
import SectionHeader from '../components/SectionHeader'
const { lab } = site

// Set lab.frames[].screenshotSrc to a public image URL to replace any interactive example.
function Frame({ title, screenshotSrc, icon: Icon, children, className = '' }) {
  const [failed, setFailed] = useState(false)
  const capture = screenshotSrc && !failed
  return (
    <article className={'preview-frame panel hud-brackets ' + className}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
        <h3 className="flex items-center gap-2.5 text-lg">
          <Icon className="shrink-0 text-technical" size={20} aria-hidden="true" />
          {title}
        </h3>
        <span className="capture">
          {lab.badge}
          {!capture && ' · ' + lab.mock}
        </span>
      </div>
      {capture ? (
        <img
          src={screenshotSrc}
          loading="lazy"
          alt={title}
          onError={() => setFailed(true)}
          className="w-full"
        />
      ) : (
        children
      )}
    </article>
  )
}

function Inspector() {
  const [raw, setRaw] = useState(false)
  return (
    <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-2">
      <div className="flex flex-col items-start justify-center gap-5">
        <div className="flex flex-wrap gap-2">
          <span className="tag">{lab.sample}</span>
          <span className="tag critical">{lab.severity}</span>
        </div>
        <h4 className="font-display text-2xl font-semibold">{lab.summary}</h4>
        <div className="flex flex-wrap gap-2">
          {lab.sigma.map((text) => (
            <span className="tag" key={text}>
              <CircleCheck size={14} />
              {text}
            </span>
          ))}
        </div>
        <a
          href={lab.taxiiUrl}
          className="font-mono text-sm text-sky-300 underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          {lab.taxii}
        </a>
      </div>
      <div className="min-w-0 rounded-lg border border-white/10 bg-obsidian/70 p-4 font-mono text-sm sm:p-5">
        <div className="mb-4 flex gap-2">
          {lab.tabs.map((tab, i) => (
            <button
              key={tab}
              className="chip"
              aria-pressed={raw === !!i}
              onClick={() => setRaw(!!i)}
            >
              {tab}
            </button>
          ))}
        </div>
        {raw ? (
          <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-all leading-6 text-sky-100">
            {JSON.stringify(lab.payload, null, 2)}
          </pre>
        ) : (
          <dl>
            {[
              lab.payload.agent.name,
              lab.payload.data.srcip,
              <a
                href={lab.techniqueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 underline underline-offset-4"
              >
                {lab.technique}
              </a>,
            ].map((val, i) => (
              <div
                key={lab.fields[i]}
                className="flex flex-wrap justify-between gap-2 border-t border-white/10 py-3"
              >
                <dt className="text-muted">{lab.fields[i]}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  )
}
function Graph() {
  const icons = [Monitor, Activity, Radar, Network]
  return (
    <div className="p-5 sm:p-7">
      <span className="tag pending">{lab.stage}</span>
      <div className="graph">
        <svg viewBox="0 0 400 130" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="link">
              <stop stopColor="#2476ee" />
              <stop offset="1" stopColor="#53deff" />
            </linearGradient>
          </defs>
          <path d="M50 91L150 39 250 91 350 39" fill="none" stroke="url(#link)" strokeWidth="2" />
          <path
            d="M50 91L150 39 250 91 350 39"
            fill="none"
            stroke="#9cf5ff"
            strokeDasharray="4 12"
          />
        </svg>
        {lab.graph.map((label, i) => {
          const Icon = icons[i]
          return (
            <div key={label}>
              <span>
                <Icon size={21} aria-hidden="true" />
              </span>
              {label}
            </div>
          )
        })}
      </div>
    </div>
  )
}
function Response() {
  const [reverted, setReverted] = useState(false)
  return (
    <div className="grid gap-5 p-5 sm:p-7">
      <div className="flex flex-wrap gap-3">
        <span className="tag safe">{lab.allow}</span>
        <span className="tag pending">{lab.pending}</span>
      </div>
      <ul className="grid gap-2">
        {lab.actions.map((label) => (
          <li key={label} className="flex items-center gap-3 font-mono text-sm text-slate-300">
            <span className="size-1.5 rounded-full bg-amber-400" />
            {label}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
        <span role="status" className={reverted ? 'text-emerald-300' : 'text-muted'}>
          {reverted ? lab.reverted : lab.prior}
        </span>
        <button className="chip" onClick={() => setReverted(!reverted)}>
          <RotateCcw size={14} />
          {reverted ? lab.reset : lab.revert}
        </button>
      </div>
    </div>
  )
}
function Feedback() {
  const [choice, setChoice] = useState(null)
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 p-5 sm:p-7">
      <div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
          <Fingerprint size={18} className="text-sky-300" />
          {lab.role}
          <span className="tag">{lab.auth}</span>
          {lab.store}
        </div>
        <p className="body mt-4">{lab.feedback}</p>
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {lab.verdicts.map((label, i) => (
            <button
              key={label}
              className="chip"
              aria-pressed={choice === i}
              onClick={() => setChoice(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="mt-4 flex items-center gap-2 font-mono text-sm text-muted">
          <Database size={15} />
          {lab.collection}
          {choice !== null && ' · ' + lab.verdictState[choice]}
        </p>
      </div>
    </div>
  )
}
export default function LabPreview() {
  return (
    <section id="preview" className="section band">
      <div className="wrap">
        <SectionHeader content={lab} />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Frame {...lab.frames[0]} icon={Activity} className="lg:col-span-2">
            <Inspector />
          </Frame>
          <Frame {...lab.frames[1]} icon={Network}>
            <Graph />
          </Frame>
          <Frame {...lab.frames[2]} icon={ShieldCheck}>
            <Response />
          </Frame>
          <Frame {...lab.frames[3]} icon={UserRoundCheck} className="lg:col-span-2">
            <Feedback />
          </Frame>
        </div>
      </div>
    </section>
  )
}
