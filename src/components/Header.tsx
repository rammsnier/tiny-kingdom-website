import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { useTexts } from '../i18n'
import { LanguageSelect } from './LanguageSelect'

const links = ['about', 'story', 'elements', 'enemies', 'features', 'gallery', 'contact'] as const

export function Header({ solid }: { solid: boolean }) {
  const { t, home } = useTexts()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`header${solid || scrolled || open ? ' is-solid' : ''}`}>
      <div className="header-inner">
        <a className="header-name" href={home}>
          <img src="/images/brand/icon-slingshot.webp" width="56" height="56" alt="" />
          <span>Tiny Kingdom</span>
        </a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? t.nav.close : t.nav.menu}
        </button>
        <nav id="site-nav" className={open ? 'is-open' : ''} aria-label={t.nav.label}>
          {links.map((id) => (
            <a key={id} href={`${home}#${id}`} onClick={() => setOpen(false)}>
              {t.nav[id]}
            </a>
          ))}
          <a className="nav-store" href={site.storeUrl || `${home}#quest`} onClick={() => setOpen(false)}>
            {site.storeUrl ? t.nav.get : t.nav.soon}
          </a>
          <LanguageSelect />
        </nav>
      </div>
    </header>
  )
}
