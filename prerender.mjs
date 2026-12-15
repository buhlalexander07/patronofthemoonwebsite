import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const serverDir = 'dist-server'
const entry = fs.readdirSync(serverDir).find((f) => /^entry-server\.m?js$/.test(f))
const { render } = await import(pathToFileURL(path.resolve(serverDir, entry)).href)

const files = [
  'index.html',
  'about/index.html',
  'music/index.html',
  'photos/index.html',
  'shows/index.html',
  'contact/index.html',
  '404.html',
]

for (const f of files) {
  const file = path.join('dist', f)
  const html = fs.readFileSync(file, 'utf8')
  const page = /data-page="([^"]+)"/.exec(html)?.[1]
  const out = html.replace('<div id="root"></div>', `<div id="root">${render(page)}</div>`)
  fs.writeFileSync(file, out)
  console.log(`prerendered ${f}`)
}

fs.rmSync(serverDir, { recursive: true, force: true })