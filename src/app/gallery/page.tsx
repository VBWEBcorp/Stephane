import type { Metadata } from 'next'

import { connectDB } from '@/lib/db'
import { GallerySettings, GalleryImage } from '@/models/Gallery'
import { siteConfig } from '@/lib/seo'
import GalleryContent from './gallery-content'

export const revalidate = 3600

const defaultSettings = {
  enabled: true,
  title: 'Souvenirs de voyage',
  description:
    "Quelques aperçus de nos séjours, destinations et moments partagés avec nos voyageurs. À remplacer à terme par les vraies photos de l'agence.",
  eyebrow: 'En images',
  heroImage:
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80',
}

// Galerie fallback : photos thématiques (destinations + voyage adapté)
// À remplacer par les vraies photos Just Travel via l'admin /admin/gallery
const fallbackImages = [
  {
    _id: 'fb-1',
    title: 'Gorges du Verdon',
    description: 'Séjour France : 4 jours, 3 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1200&q=80',
    category: 'France',
  },
  {
    _id: 'fb-2',
    title: 'Marchés de Strasbourg',
    description: 'Séjour France : 5 jours, 4 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1200&q=80',
    category: 'France',
  },
  {
    _id: 'fb-3',
    title: 'Côte bretonne',
    description: 'Séjour France : 7 jours, 6 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1490633874781-1c63cc424610?auto=format&fit=crop&w=1200&q=80',
    category: 'France',
  },
  {
    _id: 'fb-4',
    title: 'Barcelone',
    description: 'Séjour Europe : 8 jours, 7 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    category: 'Europe',
  },
  {
    _id: 'fb-5',
    title: 'Fjord d\'Oslo',
    description: 'Séjour Europe : 7 jours, 6 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    category: 'Europe',
  },
  {
    _id: 'fb-6',
    title: 'Londres',
    description: 'Séjour Europe : 7 jours, 6 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    category: 'Europe',
  },
  {
    _id: 'fb-7',
    title: 'Croisière Méditerranée',
    description: 'Séjour international : 8 jours, 7 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
    category: 'International',
  },
  {
    _id: 'fb-8',
    title: 'New York',
    description: 'Séjour international : 10 jours, 9 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1200&q=80',
    category: 'International',
  },
  {
    _id: 'fb-9',
    title: 'La Réunion',
    description: 'Séjour international : 8 jours, 7 nuits',
    imageUrl:
      'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=80',
    category: 'International',
  },
  {
    _id: 'fb-10',
    title: "L'équipe Just Travel",
    description: 'Stéphane, Julie et Geoffrey',
    imageUrl: '/julie.png',
    category: 'Équipe',
  },
  {
    _id: 'fb-11',
    title: 'En coulisses',
    description: 'Préparation des séjours',
    imageUrl: '/stephane.png',
    category: 'Équipe',
  },
  {
    _id: 'fb-12',
    title: 'Horizons',
    description: 'Préparer son prochain voyage',
    imageUrl:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    category: 'Voyage',
  },
]

export async function generateMetadata(): Promise<Metadata> {
  try {
    await connectDB()
    const settings = (await GallerySettings.findOne().lean()) as any

    const title = settings?.title || defaultSettings.title
    const description = settings?.description || defaultSettings.description

    return {
      title,
      description,
      openGraph: {
        type: 'website',
        title,
        description,
        url: `${siteConfig.url}/gallery`,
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
        canonical: '/gallery',
      },
    }
  } catch {
    return { title: defaultSettings.title }
  }
}

export default async function GalleryPage() {
  let settings: any = defaultSettings
  let images: any[] = []

  try {
    await connectDB()
    const [settingsDoc, imagesDocs] = await Promise.all([
      GallerySettings.findOne().lean(),
      GalleryImage.find({ active: true })
        .sort({ order: 1 })
        .select('title description imageUrl category')
        .limit(60)
        .lean(),
    ])

    if (settingsDoc) settings = settingsDoc
    images = (imagesDocs as any[]).map((img) => ({
      ...img,
      _id: String(img._id),
    }))
  } catch {
    // Fallback gracieux
  }

  // Si pas d'images en base (ou pas de DB), utiliser les images fallback thématiques
  if (images.length === 0) {
    images = fallbackImages
  }

  return <GalleryContent initialSettings={settings as any} initialImages={images as any} />
}
