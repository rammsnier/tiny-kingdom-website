import { site } from '../data/site'
import { langs, languages, pathOf, useTexts } from '../i18n'
import { rememberLanguage } from '../i18n/storage'

export function Footer() {
  const { t, lang, page, home, privacy, fill } = useTexts()
  const social = [...site.social, { name: 'Discord', url: site.discordUrl }].filter((s) => s.url)
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <img className="footer-logo" src="/images/brand/logo-2027-sm.webp" width="480" height="320" alt={site.game} loading="lazy" />
        <div>
          <p className="footer-title">{site.game}</p>
          <p>{fill(t.footer.text)}</p>
        </div>
        <nav aria-label={t.footer.label}>
          <a href={privacy}>{t.footer.privacy}</a>
          <a href={`${home}#contact`}>{t.footer.contact}</a>
          {social.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
              {s.name}
            </a>
          ))}
          {social.length === 0 && <span>{t.footer.social}</span>}
        </nav>
      </div>
      <ul className="wrap footer-languages" aria-label={t.nav.language}>
        {langs.map((l) => (
          <li key={l}>
            <a href={pathOf(page, l)} lang={l} hrefLang={l} aria-current={l === lang ? 'true' : undefined} onClick={() => rememberLanguage(l)}>
              {languages[l]}
            </a>
          </li>
        ))}
      </ul>
      <p className="wrap footer-legal">
        © {__YEAR__} {site.studio}. {t.footer.legal}
      </p>
    </footer>
  )
}
