// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  ssr: true,
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'ZevZev — Employee as Code & Open Digital Workforce Platform',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Open-source stack for Intelligent Organizations: ZevZev Core (zevzev.io/v1), ZevZev Studio dual-mode workbench, and ZevRoute scene-aware AI gateway with 7-layer fallback.'
        },
        { name: 'theme-color', content: '#090b10' },
        { property: 'og:title', content: 'ZevZev — Employee as Code. Governed by design.' },
        {
          property: 'og:description',
          content:
            'Open-source stack: ZevZev Core (zevzev.io/v1), ZevZev Studio, and ZevRoute scene-aware AI gateway.'
        },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap'
        }
      ]
    }
  }
})
