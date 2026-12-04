import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function seoSiteUrlPlugin(): Plugin {
  return {
    name: 'seo-site-url',
    transformIndexHtml(html) {
      const vercelDomain =
        process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || ''
      const baseUrl = vercelDomain ? `https://${vercelDomain.replace(/^https?:\/\//, '')}` : ''
      return html.replaceAll('__SITE_URL__', baseUrl)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoSiteUrlPlugin()],
})
