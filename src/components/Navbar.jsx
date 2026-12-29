import { useState, useEffect, useRef } from 'react'
import { Menu, X, Radio } from 'lucide-react'
import { site } from '../data/siteContent'
import BrandMark from './BrandMark'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#platform')
  const toggle = useRef(null)
  const bar = useRef(null)
  const [news, ...more] = site.announcement.split(' — ')
  useEffect(() => {
    const entries = [...site.nav.map((item) => item.href), '#early-access'].map((href) =>
      document.querySelector(href),
    )
    function track() {
      const section = entries.filter((el) => el.getBoundingClientRect().top <= 125).pop()
      setActive(section ? '#' + section.id : '#platform')
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])
  useEffect(() => {
    if (!open) return
    const closeOutside = (e) => {
      if (!bar.current.contains(e.target)) setOpen(false)
    }
    const escape = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    const resize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    window.addEventListener('resize', resize)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      window.removeEventListener('resize', resize)
    }
  }, [open])
  const links = site.nav.map(({ label, href }) => (
    <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>
      {label}
    </a>
  ))
  return (
    <>
      <div className="announcement">
        <a href="#preview">
          <Radio size={16} aria-hidden="true" />
          <span>
            {news}
            {more.length > 0 && (
              <>
                {' '}
                — <strong>{more.join(' — ')}</strong>
              </>
            )}
          </span>
        </a>
      </div>
      <header
        className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 backdrop-blur-xl"
        ref={bar}
        onClick={(e) => {
          if (e.target.closest('a')) setOpen(false)
        }}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-2 lg:h-[78px]">
          <BrandMark />
          <nav className="nav-links hidden lg:flex" aria-label={site.navLabel}>
            {links}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#early-access" className="btn primary nav-cta">
              {site.request}
            </a>
            <button
              className="grid size-10 place-items-center lg:hidden"
              ref={toggle}
              aria-label={site.menu}
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav
          id="drawer"
          aria-label={site.navLabel}
          hidden={!open}
          className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-b border-white/10 bg-obsidian px-6 py-4 lg:hidden"
        >
          {links}
          <a href="#early-access" className="btn primary mt-3 w-full">
            {site.request}
          </a>
        </nav>
      </header>
    </>
  )
}
