import { useTexts } from '../i18n'

export function Friend() {
  const { t } = useTexts()
  return (
    <section className="friend" aria-labelledby="friend-title">
      <img
        src="/images/art/hero-perla.webp"
        srcSet="/images/art/hero-perla-sm.webp 840w, /images/art/hero-perla.webp 1920w"
        sizes="100vw"
        width="1920"
        height="1067"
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
