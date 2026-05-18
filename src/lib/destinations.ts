/**
 * destinations.ts, Fiches détaillées des séjours en petit groupe
 *
 * Données reprises mot pour mot des pages détail du site original
 * (https://www.agence-just-travel.com/<slug>).
 */

export type Destination = {
  slug: string
  name: string
  subtitle?: string
  group: 'France' | 'Europe' | 'International'
  duration: string
  groupComposition: string
  priceFrom: string
  priceNote?: string
  heroImage: string
  cardImage: string
  activities: string[]
  itineraries?: string[]
  included: string[]
  notIncluded: string[]
  importantNote?: string
  financialAidNote?: string
}

const NOTE_MODIFICATIONS =
  "Just Travel peut effectuer des modifications si cela est nécessaire, notamment en raison de contraintes locales ou de changements imposés par nos prestataires. Des alternatives équivalentes vous seront proposées en amont."

const NOTE_AIDES =
  "Des aides financières sont mobilisables, contactez-nous pour en savoir plus !"

export const destinations: Destination[] = [
  // ─────────────────────────────────────────── FRANCE ──────────────────────────────────────────
  {
    slug: 'gorges-du-verdon',
    name: 'Verdon',
    subtitle: 'Gorges du Verdon',
    group: 'France',
    duration: '4 jours · 3 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 2 490 € / pers',
    priceNote: 'Hors aides financières',
    heroImage:
      'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Parapente adapté',
      'Visite de Moustiers-Sainte-Marie',
      'Balade en pédalo le long des Gorges & sur le Lac de Sainte-Croix',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 3 étoiles',
      'Formule demi-pension',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: ['Assurances rapatriement & annulation', 'Repas du midi'],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
  {
    slug: 'bretagne',
    name: 'Bretagne',
    group: 'France',
    duration: '7 jours · 6 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 3 990 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1490633874781-1c63cc424610?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1490633874781-1c63cc424610?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Visite guidée de Saint-Malo intra-muros',
      'Excursion au Mont-Saint-Michel',
      'Côte de Granit Rose (Perros-Guirec, Ploumanac\'h)',
      'Presqu\'île de Quiberon & Côte sauvage',
      'Découverte de la pointe du Raz',
      'Initiation à la dégustation de crêpes et galettes bretonnes',
      'Visite des sites mégalithiques de Carnac',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 3 étoiles',
      'Petit-déjeuner',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      'Repas du midi et du soir',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
  {
    slug: 'strasbourg',
    name: 'Strasbourg',
    group: 'France',
    duration: '5 jours · 4 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 3 490 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Marchés de Noël',
      'Visite guidée de la ville',
      'Croisière sur le Rhin',
      'Musée historique de Strasbourg',
      'Cathédrale Notre-Dame',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 4 étoiles',
      'Petit-déjeuner',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      'Repas du midi et du soir',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },

  // ─────────────────────────────────────────── EUROPE ──────────────────────────────────────────
  {
    slug: 'barcelone',
    name: 'Barcelone',
    group: 'Europe',
    duration: '8 jours · 7 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 3 490 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Visite guidée du centre historique',
      'Parc Güell',
      'Sagrada Família',
      'Téléphérique',
      'Château de Montjuïc',
      'Musée Picasso',
      'Quartier El Born',
      'Optionnel : match de FC Barcelone',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel accessible',
      'Petit-déjeuner',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      'Repas du midi et du soir',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
  {
    slug: 'oslo',
    name: 'Oslo',
    group: 'Europe',
    duration: '7 jours · 6 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 4 490 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Visite guidée d\'Oslo',
      'Mini-croisière dans le fjord',
      "Musée national d'Oslo",
      'Concert de jazz ou opéra (selon préférences et disponibilités)',
      'Musée des Vikings',
      'Parc Vigeland',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 4 étoiles',
      'Petit-déjeuner',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      'Repas du midi et du soir',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
  {
    slug: 'londres',
    name: 'Londres',
    group: 'Europe',
    duration: '7 jours · 6 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 4 990 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Visite guidée de Londres',
      'Harry Potter Studio',
      'British Museum',
      'Covent Garden',
      'Relève de la garde à Buckingham Palace',
      'Croisière sur la Tamise',
      'Camden Town',
      'Little Venice',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 3 étoiles',
      'Petit-déjeuner',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      'Repas du midi et du soir',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },

  // ──────────────────────────────────────── INTERNATIONAL ──────────────────────────────────────
  {
    slug: 'croisiere-mediterranee',
    name: 'Croisière',
    subtitle: 'Méditerranée',
    group: 'International',
    duration: '8 jours · 7 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 3 990 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Pension complète à bord (buffet & restaurant principal)',
      'Forfait boissons non alcoolisées',
      'Spectacles & animations',
      'Accès à la salle de fitness',
    ],
    itineraries: [
      'Cannes → Barcelone → Ibiza → Sardaigne → Rome → Florence → Cannes',
      'Cannes → Gênes → La Spezia → Rome → Palma de Majorque → Barcelone → Cannes',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Cabine PMR avec balcon',
      'Pension complète (buffet & restaurant principal)',
      'Forfait boissons non alcoolisées',
      'Spectacles & animations',
      'Accès à la salle de fitness',
      'Départ depuis Cannes',
    ],
    notIncluded: ['Assurances rapatriement & annulation', 'Excursions optionnelles'],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
  {
    slug: 'new-york',
    name: 'New York',
    group: 'International',
    duration: '10 jours · 9 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 7 990 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Visite guidée de New York',
      'Empire State Building',
      'Croisière vers la Statue de la Liberté',
      'Célébration du 4 juillet (fête nationale)',
      'Musée Madame Tussauds',
      'Times Square',
      'Central Park',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 4 étoiles',
      'Petit-déjeuner',
      'Activités listées',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      'Repas du midi et du soir',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
  {
    slug: 'la-reunion',
    name: 'La Réunion',
    group: 'International',
    duration: '8 jours · 7 nuits',
    groupComposition: '2 voyageurs & 2 accompagnants',
    priceFrom: 'À partir de 9 990 € / pers',
    heroImage:
      'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1920&q=80',
    cardImage:
      'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=80',
    activities: [
      'Visite guidée du Jardin des Parfums & Épices',
      'Initiation à la danse Maloya',
      'Visite du Musée du Rhum',
      'Croisière en catamaran au coucher de soleil',
      'Optionnel : visite du village artisanal de Cilaos ou survol en hélicoptère',
    ],
    included: [
      "Accompagnement en 1 pour 1 pour tous les gestes de la vie quotidienne",
      'Chambre PMR en hôtel 3 étoiles avec spa',
      'Petit-déjeuner quotidien',
      '5 jours d\'excursions avec bus adapté et déjeuner inclus',
      "Transport aller/retour au départ de Nice (possibilité de départ ailleurs moyennant frais)",
      'Transports sur place',
    ],
    notIncluded: [
      'Assurances rapatriement & annulation (orientation possible)',
      '3 déjeuners et tous les dîners',
    ],
    importantNote: NOTE_MODIFICATIONS,
    financialAidNote: NOTE_AIDES,
  },
]

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug)
}

export function getAllDestinationSlugs(): string[] {
  return destinations.map((d) => d.slug)
}
