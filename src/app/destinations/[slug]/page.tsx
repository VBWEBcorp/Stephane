import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DestinationDetail } from './destination-detail'
import {
  destinations,
  getAllDestinationSlugs,
  getDestination,
} from '@/lib/destinations'
import { siteConfig } from '@/lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllDestinationSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const dest = getDestination(slug)
  if (!dest) return { title: 'Destination introuvable' }
  const title = dest.subtitle ? `${dest.name}, ${dest.subtitle}` : dest.name
  return {
    title: `${title} | ${siteConfig.name}`,
    description: `Séjour adapté à ${dest.name} : ${dest.duration}, ${dest.groupComposition}. ${dest.priceFrom}.`,
    alternates: { canonical: `/destinations/${slug}` },
    openGraph: {
      title,
      description: `Séjour adapté à ${dest.name}, ${dest.duration} avec accompagnement 1 pour 1.`,
      images: [dest.heroImage],
    },
  }
}

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params
  const destination = getDestination(slug)

  if (!destination) {
    notFound()
  }

  // Suggestions : autres destinations du même groupe (max 3)
  const related = destinations
    .filter((d) => d.slug !== slug && d.group === destination.group)
    .slice(0, 3)

  return <DestinationDetail destination={destination} related={related} />
}
