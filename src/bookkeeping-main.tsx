import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import BookkeepingPage from './pages/BookkeepingPage.tsx'

const rootElement = document.getElementById('root')!
const page = (
  <StrictMode>
    <BookkeepingPage />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page)
} else {
  createRoot(rootElement).render(page)
}
