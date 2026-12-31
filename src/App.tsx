import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { PrivacyPolicy } from './pages/PrivacyPolicy'

export type PageName = 'home' | 'privacy' | 'not-found'

const pages = { home: Home, privacy: PrivacyPolicy, 'not-found': NotFound }

export function App({ page }: { page: PageName }) {
  const Page = pages[page] ?? Home
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header solid={page !== 'home'} />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer />
    </>
  )
}
