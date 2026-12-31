// Writes each page's content into its HTML file, so it can be read without JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('.prerender/prerender.js')).href)
for (const [file, page] of [['index', 'home'], ['privacy-policy', 'privacy'], ['404', 'not-found']]) {
  const path = `dist/${file}.html`
  const html = await readFile(path, 'utf8')
  if (!html.includes('<!--app-->')) throw new Error(`${path} has no place for the page`)
  await writeFile(path, html.replace('<!--app-->', () => render(page)))
  console.log(`prerendered ${path}`)
}
await rm('.prerender', { recursive: true, force: true })
