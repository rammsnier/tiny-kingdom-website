import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { langs, type Lang, type PageName } from './i18n'
import './styles/index.css'

const root = document.getElementById('root')!
let lang = document.documentElement.lang as Lang
let page = root.dataset.page as PageName

// The build writes a file for each language. The development server has only the English ones, so the address decides.
if (import.meta.env.DEV) {
  lang = langs.find((l) => location.pathname.split('/')[1] === l) ?? 'en'
  if (location.pathname.endsWith('/privacy-policy')) page = 'privacy'
  document.documentElement.lang = lang
}

const app = (
  <StrictMode>
    <App page={page} lang={lang} />
  </StrictMode>
)
// The built site already holds the page's content; the development server does not.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
