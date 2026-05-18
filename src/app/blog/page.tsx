import type { Metadata } from 'next'

import { connectDB } from '@/lib/db'
import { BlogSettings, BlogPost } from '@/models/Blog'
import { visiblePostFilter } from '@/lib/blog-filters'
import { siteConfig } from '@/lib/seo'
import BlogPageContent from './blog-page-content'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  try {
    await connectDB()
    const settings = await BlogSettings.findOne().lean() as any

    const title = settings?.title || 'Blog'
    const description = settings?.description || 'Découvrez nos articles, conseils et actualités.'

    return {
      title,
      description,
      openGraph: {
        type: 'website',
        title,
        description,
        url: `${siteConfig.url}/blog`,
        siteName: siteConfig.name,
        locale: siteConfig.locale,
        images: settings?.heroImage ? [{ url: settings.heroImage }] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: settings?.heroImage ? [settings.heroImage] : [],
      },
      alternates: {
        canonical: '/blog',
      },
    }
  } catch {
    return { title: 'Blog' }
  }
}

const defaultSettings = {
  enabled: true,
  title: 'Carnet de voyage',
  description:
    "Récits de voyageurs, conseils pratiques pour partir en situation de handicap, destinations testées et actualités de l'agence.",
  eyebrow: 'Blog',
  heroImage:
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80',
  categories: ['Conseils', 'Témoignages', 'Destinations', 'Activités', 'Pratique', 'Actualités'],
}

// Articles fallback (placeholders thématiques) — à remplacer par les vrais
// articles via l'admin /admin/blog une fois le CMS connecté à MongoDB.
const fallbackPosts = [
  {
    _id: 'fb-post-1',
    title: 'Voyager en situation de handicap : 10 conseils essentiels',
    slug: 'voyager-en-situation-de-handicap-10-conseils',
    excerpt:
      "De la préparation à l'arrivée sur place, nos meilleures astuces pour anticiper et profiter pleinement de votre séjour, quelle que soit votre mobilité.",
    coverImage:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    category: 'Conseils',
    tags: ['préparation', 'accessibilité', 'mobilité'],
    author: 'Équipe Just Travel',
    publishedAt: '2026-04-22T09:00:00.000Z',
  },
  {
    _id: 'fb-post-2',
    title: "Le récit de Geoffrey : son premier voyage après l'accident",
    slug: 'recit-geoffrey-premier-voyage',
    excerpt:
      "Six mois après sa sortie de rééducation, Geoffrey a posé ses valises en Méditerranée. Témoignage d'un déclic qui a inspiré la création de Just Travel.",
    coverImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    category: 'Témoignages',
    tags: ['histoire', 'cérébrolésion', 'évasion'],
    author: 'Stéphane',
    publishedAt: '2026-04-08T09:00:00.000Z',
  },
  {
    _id: 'fb-post-3',
    title: 'Aides financières voyage : le guide département par département',
    slug: 'aides-financieres-voyage-guide',
    excerpt:
      "MDPH, fondations, mutuelles, conseils départementaux : panorama complet des dispositifs mobilisables pour financer votre séjour adapté.",
    coverImage:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    category: 'Pratique',
    tags: ['budget', 'MDPH', 'financement'],
    author: 'Julie',
    publishedAt: '2026-03-25T09:00:00.000Z',
  },
  {
    _id: 'fb-post-4',
    title: 'Strasbourg accessible : 5 jours dans la capitale alsacienne',
    slug: 'strasbourg-accessible-carnet-bord',
    excerpt:
      "Marchés de Noël, cathédrale, croisière sur le Rhin : retour sur un séjour de groupe au cœur de Strasbourg, avec hôtel PMR et bus adapté.",
    coverImage:
      'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1200&q=80',
    category: 'Destinations',
    tags: ['Strasbourg', 'France', 'groupe'],
    author: 'Équipe Just Travel',
    publishedAt: '2026-03-12T09:00:00.000Z',
  },
  {
    _id: 'fb-post-5',
    title: 'Plongée adaptée en Méditerranée : et si on essayait ?',
    slug: 'plongee-adaptee-mediterranee',
    excerpt:
      "Matériel, partenaires formés, sites accessibles : la plongée sous-marine est ouverte à tous. Notre retour d'expérience sur une initiation au large des îles d'Hyères.",
    coverImage:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    category: 'Activités',
    tags: ['plongée', 'sport adapté', 'Méditerranée'],
    author: 'Stéphane',
    publishedAt: '2026-02-28T09:00:00.000Z',
  },
  {
    _id: 'fb-post-6',
    title: "Just Travel intègre l'Économie Sociale et Solidaire",
    slug: 'just-travel-ess-incubation',
    excerpt:
      "Incubés par Pépite et Live For Good, nous officialisons notre engagement dans l'ESS. Ce que ça change concrètement pour vous, voyageurs.",
    coverImage:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
    category: 'Actualités',
    tags: ['ESS', 'engagement', 'incubation'],
    author: 'Julie',
    publishedAt: '2026-02-14T09:00:00.000Z',
  },
  {
    _id: 'fb-post-7',
    title: 'Préparer son séjour en groupe : la checklist Just Travel',
    slug: 'preparer-sejour-groupe-checklist',
    excerpt:
      "Bagages, médicaments, papiers, matériel adapté : votre check-list pratique pour partir l'esprit léger, validée par nos accompagnants.",
    coverImage:
      'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=80',
    category: 'Pratique',
    tags: ['checklist', 'préparation', 'bagages'],
    author: 'Équipe Just Travel',
    publishedAt: '2026-01-30T09:00:00.000Z',
  },
  {
    _id: 'fb-post-8',
    title: 'Parapente adapté au-dessus des Gorges du Verdon',
    slug: 'parapente-adapte-verdon',
    excerpt:
      "Voler au-dessus du grand canyon européen, c'est possible. Retour sur une activité phare de notre séjour Verdon, accessible à tous les niveaux de mobilité.",
    coverImage:
      'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1200&q=80',
    category: 'Activités',
    tags: ['parapente', 'Verdon', 'sensations'],
    author: 'Stéphane',
    publishedAt: '2026-01-16T09:00:00.000Z',
  },
]

export default async function BlogPage() {
  let settings: any = defaultSettings
  let posts: any[] = []
  let jsonLd = null

  try {
    await connectDB()
    const [settingsDoc, postsDocs] = await Promise.all([
      BlogSettings.findOne().lean(),
      BlogPost.find(visiblePostFilter())
        .sort({ publishedAt: -1, createdAt: -1 })
        .select('title slug excerpt coverImage category tags author publishedAt')
        .limit(50)
        .lean(),
    ])

    if (settingsDoc) settings = settingsDoc
    posts = (postsDocs as any[]).map((p) => ({
      ...p,
      _id: String(p._id),
      publishedAt: p.publishedAt ? new Date(p.publishedAt).toISOString() : null,
    }))
  } catch {
    // Fallback gracieux : la page rend avec settings par défaut et fallback posts
  }

  // Si pas d'articles en base (ou pas de DB), utiliser les posts fallback thématiques
  if (posts.length === 0) {
    posts = fallbackPosts
  }

  try {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: settings?.title || 'Blog',
      description: settings?.description || 'Nos dernières actualités',
      url: `${siteConfig.url}/blog`,
      publisher: {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: posts.slice(0, 20).map((post, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${siteConfig.url}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    }
  } catch {
    // Fallback gracieux : la page rend avec settings par défaut et liste vide
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BlogPageContent initialSettings={settings as any} initialPosts={posts as any} />
    </>
  )
}
