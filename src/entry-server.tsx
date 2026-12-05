// 빌드할 때 각 페이지 내용을 미리 HTML로 만들기 위한 파일 (검색엔진용)
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import ClosurePage from './pages/ClosurePage.tsx'
import FaqPage from './pages/FaqPage.tsx'
import PropertyPage from './pages/PropertyPage.tsx'
import BookkeepingPage from './pages/BookkeepingPage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import { FAQ_ITEMS } from './faqData.ts'

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

export function renderClosure(): string {
  return renderToString(
    <StrictMode>
      <ClosurePage />
    </StrictMode>,
  )
}

export function renderFaq(): string {
  return renderToString(
    <StrictMode>
      <FaqPage />
    </StrictMode>,
  )
}

// 검색엔진용 FAQ 구조화 데이터 (화면의 질문·답변과 같은 내용)
export function faqJsonLd(): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`
}

export function renderProperty(): string {
  return renderToString(
    <StrictMode>
      <PropertyPage />
    </StrictMode>,
  )
}

export function renderBookkeeping(): string {
  return renderToString(
    <StrictMode>
      <BookkeepingPage />
    </StrictMode>,
  )
}

export function renderAbout(): string {
  return renderToString(
    <StrictMode>
      <AboutPage />
    </StrictMode>,
  )
}
