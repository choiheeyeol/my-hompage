// 빌드할 때 홈페이지 내용을 미리 HTML로 만들기 위한 파일 (검색엔진용)
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
