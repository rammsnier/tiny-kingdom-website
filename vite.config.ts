import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const page = (file: string) => resolve(import.meta.dirname, file)

export default defineConfig(({ isSsrBuild }) => ({
  define: { __YEAR__: JSON.stringify(new Date().getFullYear()) },
  plugins: [react()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rollupOptions: { input: { main: page('index.html'), privacy: page('privacy-policy.html'), notFound: page('404.html') } } },
}))
