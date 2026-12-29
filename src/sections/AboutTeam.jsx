import TiltCard from '../components/TiltCard'
import { Github } from 'lucide-react'
import { site } from '../data/siteContent'
import SectionHeader from '../components/SectionHeader'
export default function AboutTeam() {
  return (
    <section id="team" className="section band">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader content={site.team} />
          <a
            className="btn secondary mt-8 rounded-full"
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
            {site.team.repoLabel}
          </a>
        </div>
        <div className="grid gap-4">
          {site.team.founders.map(({ name, initials, role, description }) => (
            <TiltCard key={name}>
              <div className="flex items-center gap-4">
                <span
                  className="grid size-14 shrink-0 place-items-center rounded-full border border-technical/30 bg-royal/10 font-mono text-lg text-sky-300"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <div>
                  <h3>{name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-sky-200">{role}</p>
                </div>
              </div>
              <p className="body mt-4">{description}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
