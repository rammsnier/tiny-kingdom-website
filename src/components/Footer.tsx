import { site } from '../data/site'

export function Footer() {
  const social = [...site.social, { name: 'Discord', url: site.discordUrl }].filter((s) => s.url)
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <img className="footer-logo" src="/images/brand/logo-sm.webp" width="420" height="279" alt={site.game} loading="lazy" />
        <div>
          <p className="footer-title">{site.game}</p>
          <p>A game by {site.studio}. In development for Meta Quest 3 and Meta Quest 3S.</p>
        </div>
        <nav aria-label="Footer">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/#contact">Contact</a>
          {social.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
              {s.name}
            </a>
          ))}
          {social.length === 0 && <span>Social channels coming soon</span>}
        </nav>
      </div>
      <p className="wrap footer-legal">
        © {__YEAR__} {site.studio}. All rights reserved. Meta, Meta Quest and Meta Horizon are trademarks of Meta Platforms, Inc.
      </p>
    </footer>
  )
}
