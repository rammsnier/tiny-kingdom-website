import { useEffect, useState } from 'react'
import { site } from '../data/site'

const links = [
  ['The game', 'about'],
  ['Elements', 'elements'],
  ['Enemies', 'enemies'],
  ['Features', 'features'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
]

export function Header({ solid }: { solid: boolean }) {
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
        <a className="header-name" href="/">
          <img src="/favicon.png" width="40" height="40" alt="" />
          <span>Tiny Kingdom</span>
        </a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'is-open' : ''} aria-label="Main">
          {links.map(([label, id]) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-store" href={site.storeUrl || '/#quest'} onClick={() => setOpen(false)}>
            {site.storeUrl ? 'Get the game' : 'Coming soon'}
          </a>
        </nav>
      </div>
    </header>
  )
}
