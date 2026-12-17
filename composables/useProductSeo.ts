export interface ProductSeoLocalized {
  title: string
  description: string
  keywords: string
  ogAlt: string
}

export interface ProductSeoOptions {
  /** Path starting with '/', e.g. '/', '/core', '/studio', '/zevroute' */
  path: string
  /** Relative path under public/, e.g. '/og-core.png' */
  ogImage: string
  en: ProductSeoLocalized
  zh: ProductSeoLocalized
  /** Structured JSON-LD object (can use @graph) */
  jsonLd: Record<string, unknown>
}

const SITE_URL = 'https://zevzev.io'
const SITE_NAME = 'ZevZev Open Source'

export function useProductSeo(options: ProductSeoOptions) {
  const { locale } = useLocale()
  const canonicalUrl = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`
  const absoluteOgImage = `${SITE_URL}${options.ogImage}`
  const localized = computed(() => (locale.value === 'zh' ? options.zh : options.en))

  useSeoMeta({
    title: () => localized.value.title,
    description: () => localized.value.description,
    keywords: () => localized.value.keywords,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    ogSiteName: SITE_NAME,
    ogType: 'website',
    ogUrl: canonicalUrl,
    ogLocale: () => (locale.value === 'zh' ? 'zh_CN' : 'en_US'),
    ogTitle: () => localized.value.title,
    ogDescription: () => localized.value.description,
    ogImage: absoluteOgImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/png',
    ogImageAlt: () => localized.value.ogAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: () => localized.value.title,
    twitterDescription: () => localized.value.description,
    twitterImage: absoluteOgImage,
    twitterImageAlt: () => localized.value.ogAlt
  })

  useHead({
    htmlAttrs: {
      lang: () => (locale.value === 'zh' ? 'zh-CN' : 'en')
    },
    link: [
      { rel: 'canonical', href: canonicalUrl }
    ],
    script: [
      {
        key: `jsonld-${options.path}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify(options.jsonLd)
      }
    ]
  })
}
