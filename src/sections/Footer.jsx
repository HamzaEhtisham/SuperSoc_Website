import { site } from '../data/siteContent'
import BrandMark from '../components/BrandMark'
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d16]">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-9 py-12">
          <div>
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">{site.tagline}</p>
          </div>
          <nav
            className="flex max-w-lg flex-wrap items-center gap-x-6 gap-y-4 text-sm text-slate-300 md:justify-end"
            aria-label={site.footer.nav}
          >
            {site.nav.map(({ label, href }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
            <a target="_blank" rel="noopener noreferrer" href={site.repo}>
              {site.footer.github}
            </a>
            <span
              aria-disabled="true"
              className="rounded-md border border-white/10 px-3 py-1.5 text-slate-400"
            >
              {site.footer.docs}
            </span>
          </nav>
        </div>
        <p className="border-t border-white/10 py-6 text-sm text-slate-400">
          {site.footer.copyright}
        </p>
      </div>
    </footer>
  )
}
