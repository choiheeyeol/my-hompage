import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import FaqPage from './pages/FaqPage.tsx'

const rootElement = document.getElementById('root')!
const page = (
  <StrictMode>
    <FaqPage />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page)
} else {
  createRoot(rootElement).render(page)
}
