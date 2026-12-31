import { langs, languages, pathOf, useTexts, type Lang } from '../i18n'
import { rememberLanguage } from '../i18n/storage'

export function LanguageSelect() {
  const { t, lang, page } = useTexts()
  return (
    <label className="language">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19M12 2.5c3 3 4 6 4 9.5s-1 6.5-4 9.5c-3-3-4-6-4-9.5s1-6.5 4-9.5z" />
      </svg>
      <span className="visually-hidden">{t.nav.language}</span>
      <select
        value={lang}
        onChange={(e) => {
          const next = e.target.value as Lang
          rememberLanguage(next)
          location.href = pathOf(page, next)
        }}
      >
        {langs.map((l) => (
          <option key={l} value={l} lang={l}>
            {languages[l]}
          </option>
        ))}
      </select>
    </label>
  )
}
