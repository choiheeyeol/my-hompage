// 빌드된 dist/index.html 안에 홈페이지 내용을 미리 채워 넣습니다.
// 네이버 등 자바스크립트를 잘 실행하지 못하는 검색 로봇도 내용을 읽을 수 있게 됩니다.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const htmlPath = path.join(root, 'dist', 'index.html')
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render } = await import(pathToFileURL(serverEntry).href)
const appHtml = render()

const template = fs.readFileSync(htmlPath, 'utf-8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) {
  throw new Error('dist/index.html 에서 <div id="root"></div> 를 찾지 못했습니다.')
}
fs.writeFileSync(htmlPath, template.replace(marker, `<div id="root">${appHtml}</div>`))
console.log(`prerender 완료: ${appHtml.length.toLocaleString()}자 삽입`)
