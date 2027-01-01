import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need absolute URLs. Vercel provides the production domain at build time.
const host = globalThis.process?.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = host ? `https://${host}` : ''

export default defineConfig({
  build: { rollupOptions: { input: ['index.html', '404.html'] } },
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
})
