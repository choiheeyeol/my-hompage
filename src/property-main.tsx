import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import PropertyPage from './pages/PropertyPage.tsx'

const rootElement = document.getElementById('root')!
const page = (
  <StrictMode>
    <PropertyPage />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page)
} else {
  createRoot(rootElement).render(page)
}
