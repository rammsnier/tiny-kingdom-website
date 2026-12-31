import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, type PageName } from './App'
import './styles/index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App page={root.dataset.page as PageName} />
  </StrictMode>
)
// The built site already holds the page's content; the development server does not.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
