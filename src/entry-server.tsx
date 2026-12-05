// 빌드할 때 각 페이지 내용을 미리 HTML로 만들기 위한 파일 (검색엔진용)
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import ClosurePage from './pages/ClosurePage.tsx'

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
