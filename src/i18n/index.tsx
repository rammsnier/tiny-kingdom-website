import { createContext, useContext } from 'react'
import { site } from '../data/site'
import { de } from './de'
import { en, type Texts } from './en'
import { es } from './es'
import { pl } from './pl'
import { pt } from './pt'

/** The languages of the game, with the name each one has for itself. English is at /, the others at /es, /de and so on. */
export const languages = { en: 'English', es: 'Español', de: 'Deutsch', pt: 'Português', pl: 'Polski' } as const
export type Lang = keyof typeof languages
export const langs = Object.keys(languages) as Lang[]
export const texts: Record<Lang, Texts> = { en, es, de, pt, pl }

export type PageName = 'home' | 'privacy' | 'not-found'

/** Address of a page in a language. */
export function pathOf(page: PageName, lang: Lang) {
  const base = lang === 'en' ? '' : `/${lang}`
  return page === 'privacy' ? `${base}/privacy-policy` : base || '/'
}

/** One text for all languages, or one for each. A missing language shows the English one. */
export type LocalText = string | ({ en: string } & Partial<Record<Lang, string>>)

export const PageContext = createContext<{ lang: Lang; page: PageName }>({ lang: 'en', page: 'home' })

export function useTexts() {
  const { lang, page } = useContext(PageContext)
  const home = pathOf('home', lang)
  return {
    t: texts[lang],
    lang,
    page,
    home,
    privacy: pathOf('privacy', lang),
    local: (text: LocalText) => (typeof text === 'string' ? text : (text[lang] ?? text.en)),
    fill: (text: string) => text.replace('{studio}', site.studio).replace('{game}', site.game),
  }
}
