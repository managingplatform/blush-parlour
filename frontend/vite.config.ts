import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const escapeXml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')

function getProductionOrigin(value: string | undefined) {
  if (!value?.trim()) return undefined

  try {
    const url = new URL(value.trim())
    const hostname = url.hostname.toLowerCase()
    const isLocal = hostname === 'localhost' || hostname.endsWith('.localhost') || hostname.endsWith('.local')
    const isExample = hostname === 'example.com' || hostname.endsWith('.example') || hostname.endsWith('.example.com')
    const isIpAddress = /^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname) || hostname.includes(':')

    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash ||
      isLocal ||
      isExample ||
      isIpAddress
    ) {
      console.warn('SITE_URL must be a verified HTTPS origin without a path. Production SEO signals remain disabled.')
      return undefined
    }

    return url.origin
  } catch {
    console.warn('SITE_URL is not a valid URL. Production SEO signals remain disabled.')
    return undefined
  }
}

function productionSeoPlugin(siteOrigin: string | undefined): Plugin {
  return {
    name: 'blush-production-seo',
    apply: 'build',
    transformIndexHtml(html) {
      if (!siteOrigin) return html

      const imageUrl = `${siteOrigin}/images/skincare-treatment.webp`
      const productionTags = [
        `<link rel="canonical" href="${siteOrigin}/" />`,
        `<meta property="og:url" content="${siteOrigin}/" />`,
        `<meta property="og:image" content="${imageUrl}" />`,
        '<meta property="og:image:type" content="image/webp" />',
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="1800" />',
        '<meta property="og:image:alt" content="Fictional editorial skincare photograph in the BLUSH website demonstration" />',
        '<meta name="twitter:card" content="summary_large_image" />',
        `<meta name="twitter:image" content="${imageUrl}" />`,
      ].join('\n    ')

      return html
        .replace('<meta name="robots" content="noindex, nofollow" />', '<meta name="robots" content="index, follow" />')
        .replace('</head>', `    ${productionTags}\n  </head>`)
    },
    generateBundle() {
      const robots = siteOrigin
        ? `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`
        : 'User-agent: *\nDisallow: /\n'

      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })

      if (siteOrigin) {
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${escapeXml(`${siteOrigin}/`)}</loc>\n  </url>\n</urlset>\n`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, process.cwd(), '')
  const siteOrigin = getProductionOrigin(SITE_URL)

  return {
    plugins: [react(), tailwindcss(), productionSeoPlugin(siteOrigin)],
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
  }
})
