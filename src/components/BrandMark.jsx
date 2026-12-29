import { useId } from 'react'
import { site } from '../data/siteContent'

export default function BrandMark() {
  const id = useId()
  return (
    <a
      className="brand inline-flex items-center gap-2.5 font-display font-bold tracking-[-0.045em]"
      href="#platform"
    >
      <svg width="34" height="38" viewBox="0 0 36 40" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2=".65" y2="1">
            <stop stopColor="#5bd6ff" />
            <stop offset="1" stopColor="#2563ff" />
          </linearGradient>
        </defs>
        <path
          d="M18 2 34 8v10c0 8-5 14-16 20C7 32 2 26 2 18V8Z"
          fill="#0d2861"
          stroke={'url(#' + id + ')'}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g stroke="#75d9ff" strokeWidth="2" strokeLinejoin="round">
          <path d="M10 12v10l8 6 8-6V12l-8 6-8-6Zm8 6v10" />
        </g>
        {[
          [10, 12],
          [26, 12],
          [18, 18],
          [18, 28],
        ].map(([x, y]) => (
          <circle key={x + y} cx={x} cy={y} r="2.5" fill="#e3f6ff" />
        ))}
      </svg>
      {site.brand}
    </a>
  )
}
