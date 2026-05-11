/**
 * ============================================================================
 *  CONFIGURATION CENTRALE DU SITE — THD SERVICES
 * ============================================================================
 *
 *  ⭐ C'EST LE SEUL FICHIER À MODIFIER pour changer les textes, le numéro
 *  de téléphone, l'email, les services, les témoignages, les tarifs, etc.
 *
 *  Tout le reste du site va automatiquement utiliser ces informations.
 * ============================================================================
 */

export const site = {
  // ─── Identité ──────────────────────────────────────────────────────────
  name: 'THD Services',
  shortName: 'THD',
  tagline: 'Artisan de confiance',
  city: 'Paris',
  area: 'Paris et Île-de-France',

  // ─── Coordonnées ───────────────────────────────────────────────────────
  phone: '+33 7 69 54 86 14',         // pour le lien tel:
  phoneDisplay: '07 69 54 86 14',     // pour l'affichage
  email: 'thdmathys9@gmail.com',
  whatsapp: '33769548614',             // sans le "+" et sans espaces

  // ─── Réseaux sociaux (optionnel) ───────────────────────────────────────
  social: {
    instagram: '',
    facebook: '',
  },

  // ─── SEO ───────────────────────────────────────────────────────────────
  seo: {
    title: 'THD Services — Petits travaux & montage de meubles à Paris',
    description:
      'Artisan à Paris et en Île-de-France : montage IKEA, bricolage, pose d\'étagères, petites rénovations, dépannage. Travail propre, ponctuel, devis gratuit sous 24h.',
    keywords: [
      'petits travaux Paris',
      'montage meuble IKEA Paris',
      'bricolage Paris',
      'artisan Paris',
      'dépannage Paris',
      'pose étagère Paris',
      'montage cuisine Paris',
      'petite rénovation Paris',
      'handyman Paris',
      'homme toutes mains Paris',
    ],
    url: 'https://thd-services.fr',
  },
};

// ─── Section HERO ────────────────────────────────────────────────────────
export const hero = {
  eyebrow: 'Artisan à Paris & Île-de-France',
  // Le titre est découpé en mots/segments pour l'animation d'apparition.
  // Utilisez "italic:" devant un segment pour l'afficher en italique.
  titleWords: [
    'Petits travaux',
    '&',
    'montage de meubles',
    'italic:à domicile.',
  ],
  subtitle:
    'Bricolage, réparations, pose d\'étagères, montage IKEA. Un artisan sérieux, ponctuel, qui rend votre intérieur fonctionnel — sans complication.',
  ctaPrimary: 'Me contacter',
  ctaSecondary: 'Voir mes tarifs',
};

// ─── Marquee (bande défilante sous le hero) ──────────────────────────────
export const marqueeItems = [
  'Montage IKEA',
  'Bricolage',
  'Pose d\'étagères',
  'Fixation TV',
  'Petites rénovations',
  'Dépannage 24/72h',
  'Peinture',
  'Montage de cuisine',
];

// ─── Section STATS (compteurs animés) ────────────────────────────────────
export const stats = [
  { value: 150, suffix: '+', label: 'Interventions' },
  { value: 4.9, suffix: '/5', decimals: 1, label: 'Note moyenne' },
  { value: 24, suffix: 'h', label: 'Réponse garantie' },
  { value: 100, suffix: '%', label: 'Clients satisfaits' },
];

// ─── Section SERVICES ────────────────────────────────────────────────────
// Pour changer une icône : voir https://lucide.dev/icons (nom en PascalCase)
export const services = [
  {
    icon: 'Wrench',
    title: 'Montage IKEA',
    description:
      'Armoires, lits, dressings, bureaux. Montage rapide et soigné, sans pièces manquantes au final.',
  },
  {
    icon: 'Hammer',
    title: 'Bricolage',
    description:
      'Tous les petits travaux du quotidien que vous repoussez depuis des mois.',
  },
  {
    icon: 'Drill',
    title: 'Réparations',
    description:
      'Porte qui grince, étagère qui tombe, plinthe abîmée : je remets en état.',
  },
  {
    icon: 'PaintRoller',
    title: 'Peinture',
    description:
      'Retouches, petites surfaces, raccords. Travail propre et bâches de protection.',
  },
  {
    icon: 'Library',
    title: 'Pose d\'étagères',
    description:
      'Fixation murale solide, niveau au millimètre, sur tous types de murs.',
  },
  {
    icon: 'Boxes',
    title: 'Petits travaux',
    description:
      'Tringles, miroirs, TV au mur, luminaires, rangements sur mesure.',
  },
  {
    icon: 'Zap',
    title: 'Dépannage',
    description:
      'Intervention rapide pour les petits soucis du quotidien. Devis clair, pas de surprise.',
  },
  {
    icon: 'ChefHat',
    title: 'Montage de cuisine',
    description:
      'Caissons, plans de travail, électroménager. Cuisine fonctionnelle, prête à l\'emploi.',
  },
];

// ─── Section PROCESS (étapes d'intervention) ─────────────────────────────
export const process = [
  {
    step: '01',
    title: 'Vous m\'appelez',
    description:
      'Un appel, un message WhatsApp ou un email. Décrivez votre besoin en quelques mots.',
  },
  {
    step: '02',
    title: 'Je vous réponds sous 24h',
    description:
      'Estimation claire, sans surprise. Si nécessaire, je passe voir sur place avant d\'engager quoi que ce soit.',
  },
  {
    step: '03',
    title: 'On fixe un créneau',
    description:
      'Vous choisissez le jour qui vous arrange — soir et samedi possibles. J\'arrive à l\'heure dite.',
  },
  {
    step: '04',
    title: 'Travail propre, livraison nette',
    description:
      'Bâches de protection, aspirateur en fin de chantier. Vous récupérez votre intérieur prêt à vivre.',
  },
];

// ─── Section TÉMOIGNAGES ─────────────────────────────────────────────────
// Pour ajouter un témoignage : copiez un bloc, modifiez les valeurs.
// "highlight" : true affiche le témoignage en grand format mis en valeur.
export const testimonials = [
  {
    quote:
      'Intervention impeccable pour le montage de mon dressing IKEA. Ponctuel, propre, et le travail est nickel. Je recommande sans hésiter.',
    name: 'Sophie L.',
    location: 'Paris 11ᵉ',
    service: 'Montage dressing',
    rating: 5,
    highlight: true,
  },
  {
    quote:
      'J\'avais besoin de fixer une TV au mur et de poser des étagères dans le salon. Tout a été fait en une demi-journée, à un prix très correct.',
    name: 'Marc D.',
    location: 'Boulogne-Billancourt',
    service: 'Fixation murale',
    rating: 5,
  },
  {
    quote:
      'Réactif, sympathique et vraiment compétent. Il a su régler en 30 minutes un problème que je traînais depuis des semaines.',
    name: 'Camille R.',
    location: 'Paris 15ᵉ',
    service: 'Dépannage',
    rating: 5,
  },
  {
    quote:
      'Très bon contact, devis envoyé le soir même. Je referai appel à lui pour mes prochains petits travaux.',
    name: 'Julien M.',
    location: 'Vincennes',
    service: 'Bricolage',
    rating: 5,
  },
  {
    quote:
      'Montage complet d\'une cuisine IKEA, plan de travail compris. Patient, méticuleux, et un vrai souci du détail.',
    name: 'Aïcha B.',
    location: 'Paris 18ᵉ',
    service: 'Cuisine IKEA',
    rating: 5,
    highlight: true,
  },
  {
    quote:
      'Service rapide et efficace pour des étagères murales un peu compliquées à poser (mur en placo). Résultat parfait.',
    name: 'Thomas P.',
    location: 'Issy-les-Moulineaux',
    service: 'Pose d\'étagères',
    rating: 5,
  },
];

// ─── Section "COMMENT JE FACTURE" (remplace les tarifs fixes) ────────────
// Approche transparente : chaque mission est différente, donc devis sur mesure.
// On rassure le client sur la méthode, sans s'enfermer dans un prix fixe.
export const pricingApproach = {
  eyebrow: 'Tarifs',
  title: 'Chaque mission est unique.',
  subtitle:
    'Plutôt que de proposer des forfaits qui ne correspondent jamais vraiment à votre besoin, je préfère établir un devis clair, adapté à votre projet — et toujours gratuit.',
  principles: [
    {
      icon: 'FileText',
      title: 'Devis gratuit',
      description:
        'Je vous envoie une estimation détaillée sous 24h, sans engagement de votre part. Pour les projets complexes, je peux passer voir sur place — c\'est offert à Paris.',
    },
    {
      icon: 'Scale',
      title: 'Prix juste & sur mesure',
      description:
        'Le tarif dépend du temps réel passé, du matériel nécessaire et de la difficulté. Pas de marge cachée, pas de minimum forfaitaire artificiel.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Aucune surprise',
      description:
        'Le devis accepté = le prix final. Si un imprévu apparaît en cours d\'intervention, je vous préviens avant de continuer, jamais après.',
    },
  ],
  // Indicatif optionnel - sera affiché dans une bande discrète
  hint: 'À titre indicatif, la plupart des interventions se situent entre 30 € (petit dépannage) et 250 € (journée complète). Mais le mieux reste un devis.',
  cta: {
    label: 'Demander un devis gratuit',
    href: '#contact',
  },
};

// ─── Section À PROPOS ────────────────────────────────────────────────────
export const about = {
  eyebrow: 'À propos',
  title: 'Un artisan, pas une grande enseigne.',
  paragraphs: [
    'THD Services, c\'est avant tout un engagement : un travail propre, des horaires respectés, et un interlocuteur unique du premier appel à la fin du chantier.',
    'J\'interviens à Paris et dans toute l\'Île-de-France, principalement pour des particuliers qui n\'ont pas le temps — ou pas l\'envie — de monter eux-mêmes leurs meubles, fixer leurs étagères, ou s\'occuper des petites réparations qui s\'accumulent.',
  ],
  values: [
    { number: '01', label: 'Travail propre', detail: 'Bâches, aspirateur, finitions soignées.' },
    { number: '02', label: 'Ponctualité', detail: 'À l\'heure dite, sans exception.' },
    { number: '03', label: 'Intervention rapide', detail: 'Devis sous 24h, intervention sous 72h.' },
    { number: '04', label: 'Devis gratuit', detail: 'Prix clair, sans surprise sur la facture.' },
  ],
};

// ─── Section FAQ ─────────────────────────────────────────────────────────
export const faq = [
  {
    question: 'Sur quelles zones intervenez-vous ?',
    answer:
      'Je me déplace dans tout Paris intra-muros et en proche couronne (Hauts-de-Seine, Val-de-Marne, Seine-Saint-Denis). Pour les communes plus éloignées en Île-de-France, contactez-moi : c\'est possible avec un léger supplément de déplacement.',
  },
  {
    question: 'Sous combien de temps pouvez-vous intervenir ?',
    answer:
      'Je vous réponds toujours sous 24 heures avec une estimation. Pour les interventions, je propose en général un créneau sous 72h. En cas d\'urgence, je fais mon possible pour intervenir le jour même.',
  },
  {
    question: 'Le devis est-il gratuit ?',
    answer:
      'Oui, toujours. Pour la plupart des petits travaux, le devis se fait à distance sur la base d\'une description ou de quelques photos. Si une visite est nécessaire pour des projets plus complexes, elle reste gratuite à Paris.',
  },
  {
    question: 'Apportez-vous votre matériel ?',
    answer:
      'Tout l\'outillage est fourni (perceuse, niveaux, etc.). Les petites fournitures (chevilles, vis standard) sont incluses. Les matériaux spécifiques (peinture, étagères, meubles) sont à votre charge — je peux vous conseiller sur les achats si besoin.',
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer:
      'Virement bancaire, espèces, et chèque. Une facture vous est systématiquement remise après l\'intervention.',
  },
  {
    question: 'Travaillez-vous le week-end ?',
    answer:
      'Oui, le samedi sans supplément. Le dimanche reste possible en cas d\'urgence avec un tarif majoré.',
  },
  {
    question: 'Êtes-vous assuré ?',
    answer:
      'Oui, je dispose d\'une assurance responsabilité civile professionnelle qui couvre l\'ensemble des interventions chez mes clients. Attestation disponible sur simple demande.',
  },
];

// ─── Section CONTACT ─────────────────────────────────────────────────────
export const contact = {
  eyebrow: 'Contact',
  title: 'Un projet ? Parlons-en.',
  subtitle:
    'Décrivez votre besoin en quelques mots, je vous réponds en moins de 24 heures avec une estimation.',
  hours: 'Lundi — Samedi · 8h — 19h',
};

// ─── Navigation ──────────────────────────────────────────────────────────
export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Témoignages', href: '#temoignages' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];
