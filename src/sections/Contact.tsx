import { ContactForm } from '../components/ContactForm'
import { site } from '../data/site'
import { useTexts } from '../i18n'

export function Contact() {
  const { t, fill } = useTexts()
  const c = t.contact
  const social = site.social.filter((s) => s.url)
  const rows: { name: string; text: string; links: { label: string; url: string }[]; missing: string }[] = [
    { ...c.email, links: site.email ? [{ label: site.email, url: `mailto:${site.email}` }] : [] },
    { ...c.discord, links: site.discordUrl ? [{ label: c.discord.link, url: site.discordUrl }] : [] },
    { ...c.social, links: social.map((s) => ({ label: s.name, url: s.url })) },
    { ...c.store, links: site.storeUrl ? [{ label: c.store.link, url: site.storeUrl }] : [] },
  ]
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2 id="contact-title">{c.title}</h2>
          <p>{fill(c.text)}</p>
          <img src="/images/art/studio-sm.webp" width="840" height="473" alt={c.logoAlt} loading="lazy" />
        </div>
        <dl className="contact-list">
          {rows.map((r) => (
            <div key={r.name}>
              <dt>{r.name}</dt>
              <dd>
                <span>{r.text}</span>
                {r.links.length ? (
                  r.links.map((l) => (
                    <a key={l.url} href={l.url}>
                      {l.label}
                    </a>
                  ))
                ) : (
                  <em>{r.missing}</em>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <ContactForm />
      </div>
    </section>
  )
}
