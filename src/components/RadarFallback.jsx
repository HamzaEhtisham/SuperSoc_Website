import { memo } from 'react'
import { site } from '../data/siteContent'
import { project } from '../utils/topology'

const { nodes } = site.topology
const tau = Math.PI * 2
const xy = (a, r, h = 0) => [Math.cos(a) * r, Math.sin(a) * r * 0.46 + h]
const points = (r, h = 0, n = 8) =>
  Array.from({ length: n }, (_, i) => xy((tau * i) / n + Math.PI / n, r, h))

function Disc({ r, y, depth, signal = '#37ccff', segments = 8 }) {
  const top = points(r, y, segments)
  return (
    <g>
      <polygon
        points={points(r, y + depth, segments).join(' ')}
        fill="#041226"
        stroke={signal}
        strokeOpacity=".75"
      />
      {top.slice(0, segments / 2).map(([x, h], i) => {
        const [x2, h2] = top[i + 1]
        return (
          <path
            key={i}
            d={`M${x} ${h} L${x2} ${h2}v${depth}L${x} ${h + depth}Z`}
            fill={i % 2 ? 'url(#steel)' : 'url(#rim)'}
            stroke="#28669a"
            strokeWidth=".55"
          />
        )
      })}
      <polygon points={top.join(' ')} fill="url(#deck)" stroke={signal} strokeWidth="1.15" />
      <polygon
        points={points(r * 0.83, y, segments).join(' ')}
        fill="#071731"
        stroke={signal}
        strokeOpacity=".6"
        strokeWidth=".9"
      />
    </g>
  )
}
function Diamond({ color, r }) {
  return (
    <g>
      <ellipse rx={r * 2} ry={r * 1.7} fill={color} opacity=".18" filter="url(#mist)" />
      <g stroke={color} strokeWidth=".8" strokeLinejoin="round">
        <path d={`M0 ${-r * 1.35} L${r} 0 0 ${r * 1.2} ${-r} 0Z`} fill="#081b38" />
        <path d={`M0 ${-r * 1.35} L${r} 0 0 ${r * 0.32} ${-r} 0Z`} fill={color} />
        <path d={`M0 ${-r * 1.35}L${-r} 0 0 ${r * 0.32}Z`} fill="white" opacity=".58" />
        <path d={`M0 ${r * 1.2} L${-r} 0 0 ${r * 0.32}Z`} fill={color} opacity=".63" />
        <path d={`M0 ${r * 1.2} L${r} 0 0 ${r * 0.32}Z`} fill={color} opacity=".22" />
      </g>
    </g>
  )
}
function Satellite({ node, active }) {
  const [x, y] = project(node)
  const c = node.color
  const drop = 21.3 + node.height * 53.28
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cy={drop}
        rx="42"
        ry="19"
        fill="#041225"
        fillOpacity=".7"
        stroke={c}
        strokeOpacity={active ? 1 : 0.35}
      />
      <ellipse
        cy={drop}
        rx="46"
        ry="21"
        stroke={c}
        strokeOpacity=".6"
        strokeDasharray="2 5"
        fill="none"
      />
      <path d={`M-19 16V${drop}h38V16`} fill={c} opacity=".08" />
      <Disc r={32} y={21} depth={6} segments={12} signal={c} />
      <ellipse
        rx="21"
        ry="9"
        cy="20"
        fill={c}
        fillOpacity=".16"
        stroke={c}
        strokeWidth="2"
        className="luminous"
        style={{ color: c }}
      />
      <path d="M0 18V6" stroke={c} strokeWidth="2" />
      {active && <ellipse rx="41" ry="28" stroke={c} fill="none" strokeDasharray="4 4" />}
      <Diamond color={c} r={active ? 19 : 15} />
    </g>
  )
}
function Beacon() {
  return (
    <g transform="translate(360 210)">
      <ellipse rx="126" ry="57" fill="url(#pool)" stroke="#3ebeff" strokeOpacity=".5" />
      <ellipse
        rx="119"
        ry="54"
        fill="none"
        stroke="#2ebeff"
        strokeDasharray="2 4"
        strokeWidth="3"
      />
      <Disc y={-7} r={107} depth={8} segments={12} />
      <Disc y={-21} r={97} depth={11} />
      <path
        d="M-90 -1L-37 24H37L90 -1"
        stroke="#168dff"
        strokeWidth="3"
        fill="none"
        className="luminous"
      />
      <Disc y={-31} r={86} depth={10} />
      <ellipse cy="-32" rx="65" ry="30" fill="url(#pool)" stroke="#2abbff" strokeWidth="2" />
      <ellipse
        cy="-32"
        rx="52"
        ry="24"
        stroke="#47e5ff"
        fill="none"
        strokeDasharray="28 4"
        strokeWidth="3"
        className="luminous"
      />
      <g stroke="#5ad3ff" strokeWidth=".85" strokeOpacity=".45" fill="none">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * tau) / 12,
            b = ((i + 0.5) * tau) / 12
          return (
            <g key={i}>
              <path
                d={`M${xy(a, 112, -38)} L${xy(b, 98, -94)} ${xy(a + tau / 12, 112, -38)} M${xy(b, 98, -94)} L${xy(a, 59, -137)} ${xy(b - tau / 12, 98, -94)} M${xy(a, 59, -137)} L0 -157`}
              />
              <circle cx={xy(b, 98)[0]} cy={xy(b, 98, -94)[1]} r="1.75" fill="#9eeaff" />
            </g>
          )
        })}
        <polygon points={points(98, -94, 12).join(' ')} />
        <polygon points={points(59, -137, 12).join(' ')} />
      </g>
      <ellipse cy="-87" rx="72" ry="90" fill="#1076ff" opacity=".28" filter="url(#mist)" />
      <g stroke="#77dbff" strokeLinejoin="round">
        <path d="M0 -161L47 -100 39 -56 0 -27 -39 -56 -47 -100Z" fill="url(#crystal)" />
        <path d="M0 -161L0 -80 -47 -100Z" fill="#71deff" />
        <path d="M0 -161L47 -100 0 -80Z" fill="#338cff" />
        <path d="M0 -161L-17 -91 0 -80Z" fill="#d3fbff" />
        <path d="M0 -80L47 -100 39 -56 0 -27Z" fill="#0841de" opacity=".7" />
        <path d="M0 -80L0 -27 -16 -53 -17 -91Z" fill="#3bc3ff" />
        <path d="M0 -161L17 -90 15 -52 0 -27" fill="none" strokeWidth=".7" />
      </g>
      {[-12, 14].map((angle, i) => (
        <g key={angle} transform={`translate(0 -75) rotate(${angle})`}>
          <path
            d="M-122 0A122 36 0 1 0 122 0"
            stroke={i ? '#2a85ff' : '#5bdeff'}
            strokeWidth="1.6"
            fill="none"
            className="luminous"
          />
          <path
            d="M-122 0 A122 36 0 0 1 -46 -33 M46 -33 A122 36 0 0 1 122 0"
            stroke="#69bfff"
            strokeWidth="1"
            opacity=".55"
            fill="none"
          />
          <circle cx={i ? -96 : 106} cy={i ? 22 : 18} r="3" fill="#c9fcff" className="luminous" />
        </g>
      ))}
    </g>
  )
}
function Link({ node, index, active }) {
  const [x, y] = project(node)
  const endX = 360 + (x - 360) * 0.19,
    endY = 176 + node.z * 5
  const d = `M${x} ${y + 16} Q${(x + endX) * 0.5} ${Math.min(y + 12, endY) - 39} ${endX} ${endY}`
  const highlight = active === index
  const returning = node.flow === 'response'
  return (
    <g
      opacity={
        active == null || active === 7 || highlight || (active === 8 && returning) ? 1 : 0.42
      }
      style={{ color: node.color }}
    >
      <path
        d={d}
        stroke={node.color}
        fill="none"
        strokeWidth={highlight ? 5 : 3}
        opacity=".28"
        className="luminous"
      />
      <path d={d} stroke={node.color} fill="none" strokeWidth={highlight ? 2.5 : 1.35} />
      <path
        d={d}
        stroke="#edfcff"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="3 97"
        strokeDashoffset={-index * 13}
        className="packet luminous"
        style={{
          animationDelay: -index * 0.57 + 's',
          animationDirection: returning
            ? 'reverse'
            : node.flow === 'cycle'
              ? 'alternate'
              : 'normal',
        }}
      />
      {returning && (
        <path
          d={d}
          stroke="#39ffbb"
          strokeWidth="3"
          pathLength="100"
          fill="none"
          strokeDasharray="3 97"
          className="packet return-packet"
        />
      )}
    </g>
  )
}

function RadarFallback({ active }) {
  return (
    <svg className="fallback" viewBox="0 0 720 390" aria-hidden="true">
      <defs>
        <filter id="mist" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id="steel">
          <stop stopColor="#305585" />
          <stop offset="1" stopColor="#04122e" />
        </linearGradient>
        <linearGradient id="rim" x2="0" y2="1">
          <stop stopColor="#17417b" />
          <stop offset="1" stopColor="#0a2248" />
        </linearGradient>
        <linearGradient id="crystal" x2=".68" y2="1">
          <stop stopColor="#8eefff" />
          <stop offset=".58" stopColor="#084ff4" />
          <stop offset="1" stopColor="#14c8ff" />
        </linearGradient>
        <radialGradient id="deck">
          <stop stopColor="#031327" />
          <stop offset=".8" stopColor="#123969" />
          <stop offset="1" stopColor="#091f3c" />
        </radialGradient>
        <radialGradient id="pool">
          <stop stopColor="#148dff" />
          <stop offset=".8" stopColor="#0945d4" stopOpacity=".35" />
          <stop offset="1" stopColor="#0c4282" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sweep">
          <stop stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="1" stopColor="#38bdf8" stopOpacity=".19" />
        </linearGradient>
      </defs>
      <g transform="translate(360 210) scale(1 .46)">
        <circle r="335" fill="url(#pool)" opacity=".26" />
        {[79, 144, 180, 230, 273, 291, 314, 330, 346].map((r, i) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke="#419eea"
            strokeWidth={i === 5 ? 2 : 1}
            strokeDasharray={i % 3 === 1 ? '4 8' : undefined}
            opacity={i % 3 === 2 ? 0.6 : 0.36}
          />
        ))}
        <circle
          r="320"
          fill="none"
          stroke="#55bfff"
          strokeDasharray="1 7"
          strokeWidth="8"
          opacity=".55"
        />
        <circle
          r="301"
          fill="none"
          stroke="#459eff"
          strokeDasharray="51 65 24 31"
          strokeWidth="4"
          opacity=".65"
        />
        {Array.from({ length: 48 }, (_, i) => (
          <path
            key={i}
            transform={'rotate(' + i * 7.5 + ')'}
            d={i % 4 ? 'M325 0H336' : 'M56 0H346'}
            stroke="#54beff"
            strokeWidth="1"
            opacity={i % 4 ? 0.5 : 0.25}
          />
        ))}
        <g className="radar-sweep">
          <path d="M0 0L238 -219A323 323 0 0 1 323 0Z" fill="url(#sweep)" />
          <path d="M0 0H323" stroke="#54cdff" opacity=".5" />
        </g>
        <circle
          className="ping"
          cx="-214"
          cy="187"
          r="10"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
        />
      </g>
      {nodes.map((node, i) => (
        <Link node={node} key={node.name} active={active} index={i} />
      ))}
      <Beacon />
      {nodes.map((node, i) => (
        <Satellite node={node} active={active === i} key={node.name} />
      ))}
      <path
        d="M598 310L626 334H674"
        strokeWidth={active === 8 ? 2.7 : 1}
        stroke="#f4ae47"
        strokeDasharray="3 3"
        fill="none"
      />
      <g stroke="#66ccff" fill="#071c36" transform="translate(682 334)">
        <rect x="-11" y="-8" width="22" height="15" rx="2" />
        <path d="M0 7V11M-6 11H6" />
      </g>
    </svg>
  )
}
export default memo(RadarFallback)
