// Checks every internal link, anchor, image and video in the built site. Run after `npm run build`.
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))
const text = Object.fromEntries(pages.map((p) => [p, readFileSync(`dist/${p}`, 'utf8')]))
const has = (page, id) => text[page].includes(`id="${id}"`)
let bad = 0
let count = 0
for (const page of pages) {
  const refs = [...text[page].matchAll(/(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1])
  for (const m of text[page].matchAll(/srcset="([^"]+)"/gi)) refs.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]))
  for (const ref of new Set(refs)) {
    if (/^(https?:|mailto:|data:)/.test(ref)) continue
    count++
    const [path, id] = ref.split('#')
    let target = page
    let ok = true
    if (path === '/') target = 'index.html'
    else if (path) {
      target = existsSync(`dist${path}.html`) ? `${path.slice(1)}.html` : null
      ok = !!target || existsSync(`dist${path}`)
    }
    if (ok && id) ok = !!target && has(target, id)
    if (!ok) {
      bad++
      console.error(`broken: ${ref} in ${page}`)
    }
  }
}
console.log(`${count} internal references checked, ${bad} broken`)
process.exit(bad ? 1 : 0)
