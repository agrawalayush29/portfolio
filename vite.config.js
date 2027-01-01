import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need absolute URLs. Change this if the site moves to another address.
const siteUrl = 'https://ayushagrawaljaypee.vercel.app'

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
