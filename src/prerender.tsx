import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { langs, pathOf, texts, type Lang, type PageName } from './i18n'

export { langs, pathOf }

export const render = (page: PageName, lang: Lang) =>
  renderToString(
    <StrictMode>
      <App page={page} lang={lang} />
    </StrictMode>,
  )

export function head(page: PageName, lang: Lang) {
  const m = texts[lang].meta
  if (page === 'privacy') return { title: m.privacyTitle, description: m.privacyDescription }
  if (page === 'not-found') return { title: m.notFoundTitle, description: m.notFoundDescription }
  return { title: m.title, description: m.description }
}
