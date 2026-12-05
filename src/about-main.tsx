import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import AboutPage from './pages/AboutPage.tsx'

const rootElement = document.getElementById('root')!
const page = (
  <StrictMode>
    <AboutPage />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page)
} else {
  createRoot(rootElement).render(page)
}
