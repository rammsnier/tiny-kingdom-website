import type { ReactNode } from 'react'
import { site } from '../data/site'
import { pathOf, useTexts } from '../i18n'

const p = site.privacy

/** Turns **bold**, [[marked gaps]] and {values} into elements. A value that is not known yet becomes a marked gap. */
function useRich() {
  const { t } = useTexts()
  const gaps = t.policy.gaps
  return (text: string): ReactNode[] =>
    text.split(/(\*\*.+?\*\*|\[\[.+?\]\]|\{\w+\})/).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('[[')) return <mark key={i}>[{part.slice(2, -2)}]</mark>
      if (!part.startsWith('{')) return part
      const name = part.slice(1, -1)
      if (name === 'game' || name === 'studio') return site[name]
      const key = name as keyof typeof gaps
      if (!p[key]) return <mark key={i}>[{gaps[key]}]</mark>
      return key === 'email' ? (
        <a key={i} href={`mailto:${p.email}`}>
          {p.email}
        </a>
      ) : (
        p[key]
      )
    })
}

export function PrivacyPolicy() {
  const { t } = useTexts()
  const rich = useRich()
  return (
    <article className="page-top policy">
      <h1>{t.policy.title}</h1>
      <p className="policy-meta">
        {site.game}
        <br />
        {t.policy.validFrom} {rich('{effectiveDate}')}
      </p>
      {t.policy.original && (
        <p className="policy-meta">
          {t.policy.original}{' '}
          <a href={pathOf('privacy', 'en')} hrefLang="en" lang="en">
            Privacy Policy
          </a>
        </p>
      )}
      {!p.reviewed && <p className="policy-draft">{rich(t.policy.draft)}</p>}
      {t.policy.parts.map((part) => (
        <section key={part.id} aria-labelledby={part.id}>
          <h2 id={part.id}>{part.title}</h2>
          {part.body.map((block, i) =>
            typeof block === 'string' ? (
              <p key={i}>{rich(block)}</p>
            ) : (
              <ul key={i}>
                {block.map((item, j) => (
                  <li key={j}>{rich(item)}</li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}
    </article>
  )
}
