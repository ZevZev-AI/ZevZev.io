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
            'ZevZev is the open-source platform for Intelligent Organizations. Define, orchestrate, evaluate, and govern digital employees with Employee as Code (zevzev.io/v1).'
        },
        { name: 'theme-color', content: '#090b10' },
        { property: 'og:title', content: 'ZevZev — Employee as Code. Governed by design.' },
        {
          property: 'og:description',
          content:
            'Kubernetes manages containers. ZevZev manages digital employees. Open-source spec (zevzev.io/v1), CLI, and ZevZev Studio.'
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
