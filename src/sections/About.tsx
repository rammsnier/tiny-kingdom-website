import { useTexts } from '../i18n'

export function About() {
  const { t } = useTexts()
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <figure className="about-art">
          <img
            src="/images/art/battle-towers.webp"
            srcSet="/images/art/battle-towers-sm.webp 900w, /images/art/battle-towers.webp 1920w"
            sizes="(max-width: 960px) 94vw, 56vw"
            width="1920"
            height="1080"
            loading="lazy"
            alt={t.about.alt}
          />
        </figure>
        <div className="about-text">
          <h2 id="about-title">{t.about.title}</h2>
          <p>{t.about.text}</p>
        </div>
        <ul className="about-points">
          {t.about.points.map(([name, text]) => (
            <li key={name}>
              <strong>{name}</strong>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
