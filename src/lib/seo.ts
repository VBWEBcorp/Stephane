export const siteConfig = {
  name: 'Just Travel',
  url: 'https://www.agence-just-travel.com',
  locale: 'fr_FR',
  description:
    "Agence de voyage spécialisée dans les séjours adaptés aux personnes en situation de handicap moteur, cérébrolésion ou traumatisme crânien. S'adapter, pour vous faire voyager.",
  ogImage: 'https://www.agence-just-travel.com/og.png',
  twitterHandle: '@agence.just.travel',
  themeColor: '#0ea5e9',
  phone: '+33 6 15 05 45 09',
  email: 'contact@agence-just-travel.com',
  address: {
    street: '160 av de la Lanterne',
    city: 'Nice',
    postalCode: '06200',
    country: 'FR',
  },
  socials: {
    instagram: 'https://www.instagram.com/agence.just.travel/',
    facebook: 'https://www.facebook.com/agence.just.travel',
    linkedin: 'https://www.linkedin.com/company/agence-just-travel/',
  },
} as const

export type SeoMeta = {
  title?: string
  description?: string
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

export function buildTitle(page?: string) {
  if (!page) return siteConfig.name
  return `${page} - ${siteConfig.name}`
}

export const routes = [
  '/',
  '/a-propos',
  '/services',
  '/contact',
  '/mentions-legales',
  '/politique-de-confidentialite',
  '/conditions-generales',
  '/politique-cookies',
] as const
