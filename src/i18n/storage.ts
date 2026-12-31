/** The same name is used by the short script in the HTML pages. */
const KEY = 'tk-lang'

/** Remembers a language that was chosen by hand, so that the page no longer decides by itself. */
export function rememberLanguage(lang: string) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // Storage can be switched off. The links still work.
  }
}
