import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PageContext, texts, type Lang, type PageName } from './i18n'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { PrivacyPolicy } from './pages/PrivacyPolicy'

const pages = { home: Home, privacy: PrivacyPolicy, 'not-found': NotFound }

export function App({ page, lang }: { page: PageName; lang: Lang }) {
  const Page = pages[page]
  return (
    <PageContext value={{ lang, page }}>
      <a className="skip-link" href="#main">
        {texts[lang].nav.skip}
      </a>
      <Header solid={page !== 'home'} />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer />
    </PageContext>
  )
}
