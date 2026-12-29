import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site } from './src/data/siteContent.js'

const escapeHTML = (text) =>
  text.replace(
    /[&<>"']/g,
    (ch) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[ch],
  )

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-metadata',
      transformIndexHtml(html) {
        return html.replace(/__SITE_(TITLE|DESCRIPTION|NAME)__/g, (_, key) =>
          escapeHTML(
            { TITLE: site.meta.title, DESCRIPTION: site.meta.description, NAME: site.brand }[key],
          ),
        )
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three'
        },
      },
    },
  },
})
