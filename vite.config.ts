import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/** Fills in absolute addresses. Social networks ignore relative image links. */
function siteUrl(url: string): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml(html, ctx) {
      const path = ctx.path.includes('privacy-policy') ? '/privacy-policy' : '/'
      const own = url && !ctx.path.includes('404')
      return html
        .replaceAll('%SITE_URL%', url)
        .replace('<!--canonical-->', own ? `<link rel="canonical" href="${url}${path}" />\n    <meta property="og:url" content="${url}${path}" />` : '')
    },
    generateBundle() {
      if (this.environment.config.build.ssr) return
      const map = url ? `\nSitemap: ${url}/sitemap.xml\n` : ''
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${map}` })
      if (url)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc></url>\n  <url><loc>${url}/privacy-policy</loc></url>\n</urlset>\n`,
        })
    },
  }
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Cloudflare Pages sets CF_PAGES_URL by itself, so shared links work before there is a domain.
  const url = (env.VITE_SITE_URL || env.CF_PAGES_URL || '').replace(/\/$/, '')
  return {
    define: { __YEAR__: JSON.stringify(new Date().getFullYear()) },
    plugins: [react(), siteUrl(url)],
    build: isSsrBuild
      ? { copyPublicDir: false }
      : {
          rollupOptions: {
            input: {
              main: resolve(import.meta.dirname, 'index.html'),
              privacy: resolve(import.meta.dirname, 'privacy-policy.html'),
              notFound: resolve(import.meta.dirname, '404.html'),
            },
          },
        },
  }
})
