import SectionHeader, { TechnicalText } from '../components/SectionHeader'
import { site } from '../data/siteContent'

export default function Comparison() {
  const data = site.comparison
  return (
    <section className="section wrap" id="comparison">
      <SectionHeader content={data} />
      <div
        className="panel mt-10 overflow-x-auto"
        role="region"
        tabIndex={0}
        aria-label={data.title}
      >
        <table className="w-full min-w-[810px] text-left">
          <thead>
            <tr>
              {data.headers.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map(([key, other, ours]) => (
              <tr key={key}>
                <th scope="row">{key}</th>
                <td>{other}</td>
                <td>
                  <TechnicalText>{ours}</TechnicalText>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{data.note}</p>
    </section>
  )
}
