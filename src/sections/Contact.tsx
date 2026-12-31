import { site } from '../data/site'

export function Contact() {
  const social = site.social.filter((s) => s.url)
  const rows: { name: string; text: string; links: { label: string; url: string }[]; missing: string }[] = [
    { name: 'Email', text: 'Questions, press and support.', links: site.email ? [{ label: site.email, url: `mailto:${site.email}` }] : [], missing: 'Address to be announced' },
    { name: 'Discord', text: 'Talk to us and to other players.', links: site.discordUrl ? [{ label: 'Join the server', url: site.discordUrl }] : [], missing: 'Server to be announced' },
    { name: 'Social media', text: 'News and short clips.', links: social.map((s) => ({ label: s.name, url: s.url })), missing: 'Channels to be announced' },
    { name: 'Meta Horizon Store', text: 'Where the game will be.', links: site.storeUrl ? [{ label: 'Open the store page', url: site.storeUrl }] : [], missing: 'Page to be announced' },
  ]
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2 id="contact-title">Send word to the castle</h2>
          <p>{site.studio} is the studio behind Tiny Kingdom.</p>
          <img src="/images/art/studio-sm.webp" width="840" height="473" alt={`${site.studio} Game Studio logo on a tropical island`} loading="lazy" />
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
      </div>
    </section>
  )
}
