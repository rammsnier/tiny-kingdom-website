// Writes a finished HTML file for every page and language, so that the site can be read without JavaScript
// and search engines find each language. Also writes the sitemap and robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

// The official address. VITE_SITE_URL replaces it, for example after a change of domain.
const url = (loadEnv('production', process.cwd(), '').VITE_SITE_URL || 'https://borabayvr.com').replace(/\/$/, '')
const { render, head, langs, pathOf } = await import(pathToFileURL(resolve('.prerender/prerender.js')).href)
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function put(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`The page has no place for ${pattern}`)
  return html.replace(pattern, () => value)
}

for (const [file, page] of [['index', 'home'], ['privacy-policy', 'privacy'], ['404', 'not-found']]) {
  const template = await readFile(`dist/${file}.html`, 'utf8')
  for (const lang of langs) {
    const { title, description } = head(page, lang)
    const own = url + pathOf(page, lang)
    const links = [
      `<link rel="canonical" href="${own}" />`,
      `<meta property="og:url" content="${own}" />`,
      ...langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${url}${pathOf(page, l)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${url}${pathOf(page, 'en')}" />`,
    ]
    let html = template.replaceAll('%SITE_URL%', url)
    html = put(html, /<html lang="en">/, `<html lang="${lang}">`)
    html = put(html, /<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    html = put(html, /<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escape(description)}" />`)
    html = put(html, /<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${escape(title)}" />`)
    html = put(html, /<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${escape(description)}" />`)
    html = put(html, /<meta property="og:locale" content="en" \/>/, `<meta property="og:locale" content="${lang}" />`)
    html = put(html, /<!--canonical-->/, page === 'not-found' ? '' : links.join('\n    '))
    // Only the English pages look for a better language. An address with a language in it is respected.
    if (lang !== 'en') html = put(html, /\s*<script id="choose-language">[\s\S]*?<\/script>/, '')
    html = put(html, /<!--app-->/, render(page, lang))
    const path = lang === 'en' ? `dist/${file}.html` : file === 'index' ? `dist/${lang}.html` : `dist/${lang}/${file}.html`
    if (lang !== 'en') await mkdir(`dist/${lang}`, { recursive: true })
    await writeFile(path, html)
    console.log(`prerendered ${path}`)
  }
}

const pages = ['home', 'privacy'].flatMap((page) => langs.map((lang) => `  <url><loc>${url}${pathOf(page, lang)}</loc></url>`))
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.join('\n')}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`)
await rm('.prerender', { recursive: true, force: true })
