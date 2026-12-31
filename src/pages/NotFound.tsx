import { useTexts } from '../i18n'

export function NotFound() {
  const { t, home } = useTexts()
  return (
    <section className="page-top not-found">
      <img src="/images/enemies/dragon-moss-right.webp" width="748" height="678" alt="" />
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <a className="button button-gold" href={home}>
        {t.notFound.back}
      </a>
    </section>
  )
}
