import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import ClosurePage from './pages/ClosurePage.tsx'

const rootElement = document.getElementById('root')!
const page = (
  <StrictMode>
    <ClosurePage />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page)
} else {
  createRoot(rootElement).render(page)
}
