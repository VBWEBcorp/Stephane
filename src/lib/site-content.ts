/**
 * site-content.ts — Contenu du site Just Travel
 *
 * Agence de voyage spécialisée dans les séjours adaptés aux personnes en
 * situation de handicap moteur, cérébrolésion ou traumatisme crânien.
 *
 * Toute la copie + tous les visuels par défaut sont centralisés ici.
 * Le CMS (via /api/content/[pageId]) peut surcharger n'importe quelle valeur
 * en runtime ; ce qui est ici sert de fallback / d'état initial.
 *
 * Pour les icônes : passe une chaîne ("Globe", "Phone", "Heart"...) — elle est
 * résolue par `getIcon()` côté composant. Liste complète des icônes :
 * https://lucide.dev/icons/
 */

// ============================================================================
//                          IMAGES — pool de visuels
// ============================================================================
// Visuels voyage / paysages — à remplacer à terme par les photos réelles
// des séjours organisés par Just Travel.

export const images = {
  // Hero homepage — images des vraies destinations Just Travel (3 groupes)
  heroCarousel: [
    // France : Gorges du Verdon
    'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1920&q=80',
    // Europe : Barcelone (Park Güell)
    'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1920&q=80',
    // International : New York
    'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1920&q=80',
  ],

  // Section "Notre histoire" sur la home
  story:
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',

  // Page À propos — voyageur en fauteuil contemplant un paysage
  aboutHero:
    'https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&w=1920&q=80',

  // Page Services — accompagnement, mer / liberté
  servicesHero:
    'https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1920&q=80',

  // Page Contact — préparation de voyage / cartes / projet
  contactHero:
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80',

  // Page À propos — galerie 4 images
  aboutGallery: [
    'https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=600&q=80',
  ],

  // Page Services — images illustrant chaque prestation
  services: [
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1502301197179-65228ab57f78?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1200&q=80',
  ],

  // Section CTA — 2 colonnes d'images animées en marquee vertical
  ctaScrollColumns: {
    col1: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=500&fit=crop&q=75',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=500&fit=crop&q=75',
      'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=400&h=500&fit=crop&q=75',
      'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=400&h=500&fit=crop&q=75',
    ],
    col2: [
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=500&fit=crop&q=75',
      'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=400&h=500&fit=crop&q=75',
      'https://images.unsplash.com/photo-1502786129293-79981df4e689?w=400&h=500&fit=crop&q=75',
      'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=400&h=500&fit=crop&q=75',
    ],
  },

  // GalleryCarousel sur la home
  homeGallery: [
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=720&q=80',
    'https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=720&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=720&q=80',
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=720&q=80',
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=720&q=80',
    'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=720&q=80',
  ],
}

// ============================================================================
//                          HOME — Hero + sections
// ============================================================================

export const heroContent = {
  eyebrow: 'Agence de voyages',
  title: "Voyagez. Vivez. On s'occupe du reste.",
  description:
    'Des voyages sur-mesure, conçus pour vous ressembler et créer des souvenirs qui vous suivent partout.',
  button1: 'Nous contacter',
  button2: 'Découvrir nos voyages',
  tagline: 'Just Travel, bien plus qu\'un voyage.',
  images: images.heroCarousel,
}

export const storyContent = {
  eyebrow: 'Qui sommes-nous',
  title: "Just Travel, c'est…",
  paragraph1:
    "…une agence de voyage spécialisée dans la création de séjours et l'accompagnement des personnes en situation de handicap moteur et/ou atteintes de cérébrolésion et/ou de traumatisme crânien.",
  paragraph2:
    "Notre mission est de rendre accessible l'inaccessible. Nous construisons ensemble vos vacances en prenant en compte vos besoins et surtout vos envies. Quelques jours en France ? Une aventure à l'autre bout du monde ? Nous vous proposons un large choix de destinations mais également la possibilité de co-construire votre voyage sur mesure afin de voyager exactement comme vous le voulez.",
  image: images.story,
  // Termes surlignés en bleu (effet marker) — repris de la DA du site original
  highlights: [
    'handicap moteur',
    'cérébrolésion',
    'traumatisme crânien',
    "rendre accessible l'inaccessible",
  ],
}

// Aperçu des services sur la home (4 cards)
// `iconName` correspond à une icône lucide (voir https://lucide.dev/icons/)
export const servicesPreviewContent = {
  eyebrow: 'Nos prestations',
  title: 'Des voyages pensés pour vous, adaptés à vos besoins',
  description:
    "Que vous voyagiez seul, en famille ou entre amis, nous construisons des séjours qui s'adaptent à votre situation et à vos envies.",
  items: [
    {
      iconName: 'Users',
      title: 'Séjours en petit groupe',
      desc: "Des voyages pré-établis à dates fixes, en petit comité (minimum 2 personnes), pour partir accompagné et rencontrer d'autres voyageurs.",
    },
    {
      iconName: 'Compass',
      title: 'Voyages sur-mesure',
      desc: 'Construction personnalisée de votre séjour : en famille, entre amis ou en solo, selon vos envies, votre rythme et votre budget.',
    },
    {
      iconName: 'HandHeart',
      title: 'Aide aux financements',
      desc: 'Nous vous guidons dans les démarches pour obtenir les aides financières existantes selon votre département et votre situation.',
    },
    {
      iconName: 'Sparkles',
      title: 'Activités hors-cadre',
      desc: 'Plongée, parapente, balades en quad adapté… Nous proposons des expériences qui sortent de l\'ordinaire, avec un accompagnement adapté.',
    },
  ],
}

export const testimonialsContent = {
  eyebrow: 'Témoignages',
  title: 'Ils ont voyagé avec Just Travel',
  description:
    "Des voyageurs qui pensaient certaines destinations inaccessibles et qui en sont revenus transformés.",
  items: [
    { name: 'Sophie M.', company: 'Voyage en Crète', text: "Première fois que je partais en vacances en dehors d'une structure spécialisée. L'organisation était parfaite, je me suis sentie en confiance du début à la fin.", stars: 5 },
    { name: 'Thomas et Claire L.', company: 'Séjour à Marrakech', text: "Julie et Stéphane ont vraiment écouté nos contraintes et nos envies. On a vécu un vrai voyage, pas un parcours médicalisé. Merci.", stars: 5 },
    { name: 'Marc R.', company: 'Petit groupe Andalousie', text: "Partir avec d'autres personnes dans la même situation, c'est une expérience humaine forte. On revient avec des amis.", stars: 5 },
    { name: 'Famille D.', company: 'Voyage sur-mesure Vietnam', text: "Notre fils a une cérébrolésion. Nous pensions ne plus jamais pouvoir partir loin. Just Travel a tout rendu possible.", stars: 5 },
    { name: 'Nadia K.', company: 'Week-end Provence', text: "Hébergement classique et non spécialisé, mais parfaitement accessible. Exactement ce qu'on cherchait : voyager comme tout le monde.", stars: 5 },
    { name: 'Olivier T.', company: 'Plongée adaptée en Corse', text: "Je n'imaginais pas pouvoir refaire de la plongée. Just Travel a trouvé les bons partenaires et le bon matériel.", stars: 5 },
    { name: 'Isabelle P.', company: 'Voyage solo à Lisbonne', text: "Partir seule après mon accident, c'était mon défi. L'agence m'a accompagnée à chaque étape, sans jamais infantiliser.", stars: 5 },
    { name: 'Famille B.', company: 'Séjour ski adapté Alpes', text: "Une semaine de ski avec notre fille en fauteuil. Le matériel, les pistes, l'hébergement : tout était parfaitement pensé.", stars: 5 },
    { name: 'Pierre G.', company: 'Petit groupe Maroc', text: "Une équipe humaine, à l'écoute, qui n'hésite pas à co-construire le voyage avec nous. Un vrai partenariat.", stars: 5 },
    { name: 'Léa et Antoine', company: 'Lune de miel Maurice', text: "Notre voyage de noces, après l'accident d'Antoine. On a osé y croire, et Just Travel nous a permis de le vivre.", stars: 5 },
  ],
}

export const galleryContent = {
  eyebrow: 'En images',
  title: 'Quelques moments capturés en chemin',
  images: images.homeGallery,
}

export const ctaContent = {
  eyebrow: 'Et si on parlait de votre prochain voyage ?',
  title: 'Construisons ensemble votre séjour',
  description:
    "Un premier échange, sans engagement, pour comprendre vos besoins, vos envies et imaginer un voyage qui vous ressemble.",
  button: 'Prendre contact',
  scrollImages: images.ctaScrollColumns,
}

export const faqContent = {
  eyebrow: 'FAQ',
  title: 'Vos questions, nos réponses',
  description:
    "Les questions que se posent souvent les voyageurs avant de nous confier l'organisation de leur séjour.",
  items: [
    {
      question: 'À qui s\'adressent les voyages Just Travel ?',
      answer:
        "Notre agence est spécialisée dans l'accompagnement des personnes en situation de handicap moteur, cérébrolésion et/ou traumatisme crânien. Nous accueillons aussi les proches, familles et amis qui voyagent avec elles.",
    },
    {
      question: 'Quelle est la différence entre un séjour en petit groupe et un voyage sur-mesure ?',
      answer:
        "Les séjours en petit groupe sont des voyages pré-établis avec des dates et un programme définis (à partir de 2 personnes). Les voyages sur-mesure sont construits avec vous, selon vos envies, votre rythme et votre composition (solo, famille, amis).",
    },
    {
      question: 'Vos hébergements sont-ils dans des structures spécialisées ?',
      answer:
        "Nous privilégions au maximum des hôtels et hébergements classiques accessibles, plutôt que des structures uniquement médicalisées. L'objectif est de voyager comme tout le monde, avec les adaptations nécessaires en plus.",
    },
    {
      question: 'Puis-je bénéficier d\'aides financières pour mon voyage ?',
      answer:
        "Oui, plusieurs dispositifs d'aide existent selon votre département de résidence, votre situation et vos revenus. Nous vous guidons dans les démarches et l'identification des aides auxquelles vous pouvez prétendre.",
    },
    {
      question: 'Puis-je partir depuis une autre ville que Nice ?',
      answer:
        "Bien sûr. Bien que notre agence soit basée à Nice (et que les tarifs affichés partent de Nice), nous organisons des départs depuis n'importe quel point de France ou d'Europe. Parlons-en lors de notre premier échange.",
    },
    {
      question: 'Êtes-vous une agence agréée ?',
      answer:
        "Just Travel est immatriculée auprès d'Atout France et dispose d'une garantie financière, conformément à la réglementation des agences de voyage en France. Vos paiements sont sécurisés.",
    },
  ],
}

// ============================================================================
//                          ABOUT — page À propos
// ============================================================================

export const aboutContent = {
  hero: {
    eyebrow: 'À propos',
    title: 'Notre histoire',
    description:
      "Just Travel, c'est avant tout l'histoire de deux fondateurs : Stéphane et Julie. Deux parcours, une conviction commune.",
    image: images.aboutHero,
  },
  // Deux portraits fondateurs (repris mot pour mot du site agence-just-travel.com/notre-histoire)
  founders: [
    {
      name: 'Stéphane',
      hook: "Salut, moi c'est Stéphane !",
      image: '/stephane.png',
      paragraphs: [
        "Pour la petite histoire, mon frère Geoffrey a subi un grave accident à la suite d'un match de rugby en mars 2017. Après la réanimation, puis de longs mois de rééducation, il m'exprime une demande. Il désire partir quelques jours en vacances, afin de s'évader de la routine et du poids des jours ordinaires.",
        "À la suite du deuxième voyage, ma décision est prise : je veux contribuer à faire voyager les personnes en situation de handicap. Je me lance donc dans la formation d'éducateur spécialisé à HÉTIS, à Nice.",
      ],
    },
    {
      name: 'Julie',
      hook: "Hello, moi c'est Julie !",
      image: '/julie.png',
      paragraphs: [
        "C'est en 2020 que je fais la rencontre de Stéphane et de Geoffrey. Venant du monde du management et de la communication, je cherchais plus de sens à mon aventure professionnelle et à ma passion pour le voyage.",
        "C'est alors que nous avons décidé d'unir nos forces afin de créer Just Travel. Pour approfondir notre expertise, nous avons tous deux effectué un MBA en management touristique en apprentissage dans une agence de voyage adaptée.",
        "Nous avons ensuite été incubés par Pépite et Live For Good, afin d'être préparés au mieux pour faire partie de l'Économie Sociale et Solidaire.",
      ],
    },
  ],
  // Anecdote finale sur le nom (reprise mot pour mot du site original)
  nameStory: {
    label: "Le saviez-vous ?",
    text: "« Ju » vient de Julie et « St » de Stéphane, et notre projet s'appelle « Just Travel », car peu importe ton niveau de mobilité, juste voyage !",
  },
  stats: [
    { value: '2017', label: "L'accident, le déclic" },
    { value: '2020', label: 'Rencontre Julie & Stéphane' },
    { value: 'MBA', label: 'Management touristique' },
    { value: 'ESS', label: 'Économie sociale et solidaire' },
  ],
  values: [
    {
      iconName: 'Heart',
      title: 'À votre écoute',
      description:
        "Avant tout, nous écoutons. Vos besoins, vos contraintes, vos envies. C'est de là que naît un bon voyage.",
    },
    {
      iconName: 'Compass',
      title: "S'adapter",
      description: "Pas de programme imposé. Nous co-construisons chaque séjour à votre rythme et selon vos possibilités.",
    },
    {
      iconName: 'ShieldCheck',
      title: 'En toute confiance',
      description:
        "Immatriculée Atout France avec garantie financière. Vos paiements et votre voyage sont sécurisés.",
    },
  ],
  gallery: images.aboutGallery,
}

// ============================================================================
//                          SERVICES — page Services
// ============================================================================

export const servicesContent = {
  hero: {
    eyebrow: 'Nos prestations',
    title: 'Du clé en main au voyage sur-mesure',
    description:
      "Deux formules pour partir : nos séjours en petit groupe à dates fixes, ou un voyage sur-mesure entièrement co-construit avec vous. Et un processus de réservation clair pour vous accompagner.",
  },
  kpis: [
    { value: '2', label: 'formules' },
    { value: '2+', label: 'voyageurs / groupe' },
    { value: '7', label: 'étapes claires' },
  ],
  // 2 piliers principaux — repris du site original (sejours-en-petit-groupe + voyages-surmesure)
  list: [
    {
      iconName: 'Users',
      title: 'Séjours en petit groupe',
      description:
        "2 voyageurs + 2 accompagnants. À deux, c'est mieux ! Des séjours en milieu ordinaire, dans des hôtels classiques, accompagnés par des professionnels pour l'assistance quotidienne. Destinés aux personnes en situation de handicap moteur, cérébrolésion et/ou traumatisme crânien.",
      points: [
        '2 voyageurs + 2 accompagnants',
        'Hébergement en milieu ordinaire (hôtels)',
        'Aides financières mobilisables',
      ],
      image: images.services[0],
    },
    {
      iconName: 'Compass',
      title: 'Voyages sur-mesure',
      description:
        "Destination, dates et accompagnement au choix ! C'est vous qui décidez. Nous co-construisons votre voyage pas à pas, de l'idée au concret. Vous choisissez les dates, la destination, vos compagnons de voyage et les activités.",
      points: [
        'Destination, dates et compagnons au choix',
        "Co-construction de l'idée jusqu'au concret",
        'Accompagnement pas à pas',
      ],
      image: images.services[1],
    },
  ],
}

// ============================================================================
//                       DESTINATIONS — séjours en petit groupe
// ============================================================================
// Repris de https://www.agence-just-travel.com/sejours-en-petit-groupe

export const destinationsContent = {
  eyebrow: 'Destinations',
  title: 'Où partons-nous ?',
  description:
    'Nos séjours en petit groupe sur des destinations sélectionnées. Tarifs indicatifs au départ de Nice.',
  // 3 groupes : France · Europe · International (repris du site original)
  // Chaque groupe a un bandeau (image + titre script) et 3 cartes destinations.
  groups: [
    {
      label: 'France',
      // Drapeau français en fond du bandeau de section
      banner: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1920&q=80',
      items: [
        {
          slug: 'gorges-du-verdon',
          name: 'Verdon',
          duration: '4 jours & 3 nuits',
          priceFrom: 'à partir de 2 490 €',
          image: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1200&q=80',
        },
        {
          slug: 'strasbourg',
          name: 'Strasbourg',
          duration: '5 jours & 4 nuits',
          priceFrom: 'à partir de 3 490 €',
          image: 'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1200&q=80',
        },
        {
          slug: 'bretagne',
          name: 'Bretagne',
          duration: '7 jours & 6 nuits',
          priceFrom: 'à partir de 3 990 €',
          image: 'https://images.unsplash.com/photo-1490633874781-1c63cc424610?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    {
      label: 'Europe',
      // Bandeau Europe — cityscape européen
      banner: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1920&q=80',
      items: [
        {
          slug: 'barcelone',
          name: 'Barcelone',
          duration: '8 jours & 7 nuits',
          priceFrom: 'à partir de 3 490 €',
          image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
        },
        {
          slug: 'oslo',
          name: 'Oslo',
          duration: '7 jours & 6 nuits',
          priceFrom: 'à partir de 4 490 €',
          image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
        },
        {
          slug: 'londres',
          name: 'Londres',
          duration: '7 jours & 6 nuits',
          priceFrom: 'à partir de 4 990 €',
          image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    {
      label: 'International',
      // Mappemonde / globe terrestre
      banner: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1920&q=80',
      items: [
        {
          slug: 'croisiere-mediterranee',
          name: 'Croisière',
          subtitle: 'Méditerranée',
          duration: '8 jours & 7 nuits',
          priceFrom: 'à partir de 3 990 €',
          image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
        },
        {
          slug: 'new-york',
          name: 'New York',
          duration: '10 jours & 9 nuits',
          priceFrom: 'à partir de 7 990 €',
          image: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1200&q=80',
        },
        {
          slug: 'la-reunion',
          name: 'La Réunion',
          duration: '8 jours & 7 nuits',
          priceFrom: 'à partir de 9 990 €',
          image: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
  ],
}

// ============================================================================
//                       PROCESSUS DE RÉSERVATION — 7 étapes
// ============================================================================
// Repris de https://www.agence-just-travel.com/processus-de-reservation

export const bookingProcessContent = {
  eyebrow: 'Comment ça marche',
  title: 'Le processus de réservation',
  description:
    'Sept étapes claires, de votre première prise de contact à votre départ. Nous vous accompagnons à chacune.',
  steps: [
    {
      n: '01',
      title: 'Contact initial',
      desc: "Vous nous écrivez par e-mail, téléphone ou via le formulaire de contact. Vous nous partagez vos envies de voyage et vos coordonnées.",
    },
    {
      n: '02',
      title: 'Formulaire voyageur',
      desc: "Nous vous envoyons un formulaire pour avoir une vue d'ensemble sur vos besoins et vos souhaits en termes de voyage.",
    },
    {
      n: '03',
      title: 'Rencontre',
      desc: "En présentiel ou en visio, nous échangeons pour affiner votre projet. Nous vous orientons vers les aides financières potentiellement mobilisables.",
    },
    {
      n: '04',
      title: 'Devis',
      desc: "Un devis vous est envoyé aussi rapidement que possible, sur la base de l'entretien, des disponibilités de nos prestataires et de votre budget.",
    },
    {
      n: '05',
      title: 'Acompte',
      desc: "La réservation est confirmée après signature du devis, des CGV et versement d'un acompte de 30 %.",
    },
    {
      n: '06',
      title: 'Solde',
      desc: 'Le solde doit être versé au plus tard 30 jours avant la date de départ.',
    },
    {
      n: '07',
      title: 'Documents de voyage',
      desc: 'Vous recevez tous les détails de votre voyage quelques jours avant le départ.',
    },
  ],
}

// ============================================================================
//                          CONTACT — page Contact
// ============================================================================

export const contactContent = {
  hero: {
    eyebrow: 'Contact',
    title: 'Parlons de votre prochain voyage',
    description:
      "Un projet, une question, une envie d'évasion ? Remplissez le formulaire ou écrivez-nous directement. Nous répondons sous 48h.",
  },
  // Les coordonnées (phone, email, address) viennent de siteConfig dans seo.ts
}

// ============================================================================
//                          BLOG — page Blog
// ============================================================================

export const blogContent = {
  hero: {
    eyebrow: 'Carnet de voyage',
    title: 'Histoires & destinations',
    description:
      "Récits de voyageurs, conseils pratiques pour partir en situation de handicap, destinations testées et approuvées par notre équipe.",
  },
}

// ============================================================================
//                          GALLERY — page Galerie
// ============================================================================

export const galleryPageContent = {
  hero: {
    eyebrow: 'En images',
    title: 'Nos voyages en photos',
    description:
      "Les souvenirs ramenés par nos voyageurs : couchers de soleil, instants partagés, paysages traversés. Une galerie qui grandit voyage après voyage.",
  },
}
