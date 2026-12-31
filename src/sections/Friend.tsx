import { useTexts } from '../i18n'

export function Friend() {
  const { t } = useTexts()
  return (
    <section className="friend" aria-labelledby="friend-title">
      <img
        src="/images/art/perla.webp"
        srcSet="/images/art/perla-sm.webp 840w, /images/art/perla.webp 1672w"
        sizes="100vw"
        width="1672"
        height="930"
        loading="lazy"
        alt={t.friend.alt}
      />
      <div className="friend-card">
        <h2 id="friend-title">{t.friend.title}</h2>
        <p>{t.friend.text}</p>
      </div>
    </section>
  )
}
