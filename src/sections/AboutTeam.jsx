import TiltCard from '../components/TiltCard'
import { Github, Linkedin, Phone } from 'lucide-react'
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
          {site.team.members.map(({ name, initials, role, description, linkedin, phone }) => (
            <TiltCard key={name}>
              <div className="flex items-center gap-4">
                <span
                  className="grid size-14 shrink-0 place-items-center rounded-full border border-technical/30 bg-royal/10 font-mono text-lg text-sky-300"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3>{name}</h3>
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${name} on LinkedIn (opens in a new tab)`}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-sky-300 transition-colors hover:bg-royal/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
                    >
                      <Linkedin size={20} aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-sky-200">{role}</p>
                </div>
              </div>
              <p className="body mt-4">{description}</p>
              {phone && (
                <a
                  href={`tel:${phone.replace(/^0/, '+92').replaceAll(' ', '')}`}
                  aria-label={`Call ${name} at ${phone}`}
                  className="mt-2 inline-flex min-h-11 items-center gap-2 rounded font-mono text-sm text-sky-300 hover:text-white focus-visible:outline focus-visible:outline-sky-300"
                >
                  <Phone size={16} aria-hidden="true" />
                  {phone}
                </a>
              )}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
