import { useTexts } from '../i18n'

export function NotFound() {
  const { t, home } = useTexts()
  return (
    <section className="page-top not-found">
      <img src="/images/hero/dragon-green.webp" width="560" height="396" alt="" />
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <a className="button button-gold" href={home}>
        {t.notFound.back}
      </a>
    </section>
  )
}
