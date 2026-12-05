// 빌드된 각 페이지의 HTML 안에 내용을 미리 채워 넣습니다.
// 네이버 등 자바스크립트를 잘 실행하지 못하는 검색 로봇도 내용을 읽을 수 있게 됩니다.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const mod = await import(pathToFileURL(serverEntry).href)

const pages = [
  { file: 'dist/index.html', render: mod.render },
  { file: 'dist/closure/index.html', render: mod.renderClosure },
  { file: 'dist/about/index.html', render: mod.renderAbout },
  { file: 'dist/bookkeeping/index.html', render: mod.renderBookkeeping },
  { file: 'dist/property/index.html', render: mod.renderProperty },
  { file: 'dist/faq/index.html', render: mod.renderFaq, jsonLd: mod.faqJsonLd },
]

const marker = '<div id="root"></div>'
for (const page of pages) {
  const htmlPath = path.join(root, page.file)
  let template = fs.readFileSync(htmlPath, 'utf-8')
  if (page.jsonLd) template = template.replace('<!--FAQ_JSONLD-->', page.jsonLd())
  if (!template.includes(marker)) {
    throw new Error(`${page.file} 에서 <div id="root"></div> 를 찾지 못했습니다.`)
  }
  const appHtml = page.render()
  fs.writeFileSync(htmlPath, template.replace(marker, `<div id="root">${appHtml}</div>`))
  console.log(`prerender 완료: ${page.file} (${appHtml.length.toLocaleString()}자)`)
}
