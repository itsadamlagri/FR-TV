// lib/seo.ts
import { Metadata } from 'next';

// ---------------------------------------------------------------------------
// CORE BRAND & DOMAIN CONFIGURATION (FRANCE)
// ---------------------------------------------------------------------------
const DOMAIN = 'abonneiptv.org';
const BRAND_NAME = 'Abonnement IPTV';
const SITE_URL = `https://${DOMAIN}`;

// Focus keywords (priority order)
const FOCUS_KEYWORD = 'abonnement IPTV';
const SECONDARY_FOCUS_KEYWORD = 'IPTV France';
const TERTIARY_FOCUS_KEYWORD = 'meilleure IPTV';

const LOCALE = 'fr_FR';
const LANGUAGE = 'fr-FR';
const ADDRESS_COUNTRY = 'FR';
const CURRENCY = 'EUR';

// Stable Organization @id used to link brand entities across JSON-LD blocks
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

// Numéro vers lequel redirige le lien WhatsApp ci-dessous (support-tv.online → wa.me/212723870095).
// Source unique : à mettre à jour si la redirection change.
const WHATSAPP_NUMBER = '+212 723 870095';

// ---------------------------------------------------------------------------
// EXPORTED CONSTANTS
// ---------------------------------------------------------------------------
export const CONSTANTS = {
  DOMAIN,
  BRAND_NAME,
  SITE_URL,

  // Focus keywords
  FOCUS_KEYWORD,
  SECONDARY_FOCUS_KEYWORD,
  TERTIARY_FOCUS_KEYWORD,

  LOCALE,
  LANGUAGE,
  ADDRESS_COUNTRY,
  CURRENCY,
  ORGANIZATION_ID,

  // Primary High-Intent French Keywords
  PRIMARY_KEYWORDS: [
    'abonnement IPTV',
    'IPTV France',
    'meilleure IPTV',
    'meilleur abonnement IPTV',
    'abonnement IPTV France',
    'fournisseur IPTV',
    'service IPTV',
    'IPTV français',
  ],

  // Secondary & High-Intent French Search Terms
  SECONDARY_KEYWORDS: [
    'abonnement IPTV pas cher',
    'chaînes IPTV',
    'IPTV premium',
    'abonnement IPTV en France',
    'abonnement IPTV multi-écrans',
    'IPTV 4K',
    'essai IPTV gratuit',
    'acheter IPTV',
    'IPTV sport',
    'streaming TV en direct',
  ],

  // Business Contact Details
  CONTACT: {
    phone: WHATSAPP_NUMBER,
    whatsapp: WHATSAPP_NUMBER,
    whatsappUrl: 'https://support-tv.online',
    supportHours: 'Assistance client 24/7 par e-mail et chat en direct',
  },

  // Social Media (used in Footer / Header)
  SOCIALS: {
    twitter: 'https://twitter.com/aboiptv', // ⚠️ Replace
    instagram: 'https://instagram.com/aboiptv', // ⚠️ Replace
    facebook: 'https://facebook.com/aboiptv', // ⚠️ Replace
  },

  // Payment Methods (used in Footer / Pricing badges)
  PAYMENT_METHODS: [
    { name: 'PayPal', icon: '/img/payment/1.png' },
    { name: 'Bitcoin & Crypto', icon: '/img/payment/2.png' },
    { name: 'Visa', icon: '/img/payment/3.png' },
    { name: 'Mastercard', icon: '/img/payment/4.png' },
  ],

  // Major Target Cities in France
  TARGET_REGIONS: [
    'Paris',
    'Marseille',
    'Lyon',
    'Toulouse',
    'Nice',
    'Nantes',
    'Strasbourg',
    'Bordeaux',
    'Lille',
    'Montpellier',
    'Rennes',
  ],

  // Value Propositions for French Viewers
  USPS: [
    'Streaming 4K et Full HD sans coupure grâce à une infrastructure serveur dédiée',
    'Accès à plus de 20 000 chaînes en direct, incluant les grandes chaînes françaises, les informations locales et le divertissement premium',
    'Activation instantanée du service dans les 5 minutes suivant la validation de l’abonnement',
    'Couverture complète de la Ligue 1, de la Ligue des Champions, de la Premier League, de la NBA, de la NFL et de la Formule 1, ainsi que des chaînes TF1, France 2, M6, Canal+, beIN Sports et RMC Sport',
    'Compatibilité universelle : Amazon Firestick, Smart TV, Android, iOS, Apple TV, Roku et MAG Box',
  ],
};

// Lien WhatsApp de demande d’essai gratuit
export const WHATSAPP_TRIAL_URL = `${CONSTANTS.CONTACT.whatsappUrl}?text=${encodeURIComponent(
  'Bonjour, je souhaite demander un essai gratuit pour tester la qualité de streaming 4K et la liste des chaînes sur mon appareil avant de m’abonner.'
)}`;

// ---------------------------------------------------------------------------
// POLITIQUE D’INDEXATION — lue par les métadonnées et par le sitemap
// true = indexable et présente dans le sitemap. Les catégories de chaînes et les
// articles de blog sont toujours indexables (ajoutés par app/sitemap.ts).
// ---------------------------------------------------------------------------
export const STATIC_ROUTES: Record<string, boolean> = {
  '/': true,
  '/tarifs': true,
  '/installation': true,
  '/abonnement-iptv': true,
  '/meilleur-iptv': true,
  '/iptv-france': true,
  '/revendeur': true,
  '/avis': true,
  '/faq': true,
  '/blog': true,
  '/assistance': true,
  '/a-propos': true,
  '/conditions': false,
  '/confidentialite': false,
  '/remboursement': false,
  '/dmca': false,
};

// Une URL = un canonical auto-référent et une seule entrée hreflang (tout public francophone)
export const selfAlternates = (url: string) => ({
  canonical: url,
  languages: { fr: url },
});

// Titre limité à `max` caractères, coupé entre deux mots
export const clampTitle = (s: string, max = 60): string => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s|,:;&–-]+$/, '') + '…';
};

// Reprend la garantie publiée sur /remboursement ; le lien fait foi
export const MERCHANT_RETURN_POLICY = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: ADDRESS_COUNTRY,
  merchantReturnLink: `${SITE_URL}/remboursement`,
  description:
    'Garantie qualité de 7 jours : remboursement intégral uniquement pour un problème technique vérifié de notre infrastructure serveur, signalé par écrit dans les 7 jours calendaires suivant l’achat et non résolu par le support sous 24 heures. Aucun remboursement en cas de changement d’avis.',
};

// ---------------------------------------------------------------------------
// SEO METADATA GENERATOR
// ---------------------------------------------------------------------------
export const generateSEOMetadata = (
  pageName: string,
  description?: string,
  path: string = '/'
): Metadata => {
  // Enforces strict 150-160 character count for Google snippet optimisation
  const defaultDescription =
    description ||
    `Vous cherchez le meilleur abonnement IPTV en France ? Profitez de plus de 20 000 chaînes en direct, de formules IPTV premium et d’un streaming 4K. Essayez dès aujourd’hui !`;

  // Enforces strict 50-60 character count for meta titles
  const brandTitle = `${pageName} | ${BRAND_NAME}`;
  const formattedTitle = brandTitle.length <= 60 ? brandTitle : clampTitle(pageName);

  const fullCanonicalUrl =
    path === '/'
      ? SITE_URL
      : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

  const indexable = STATIC_ROUTES[path] !== false;

  return {
    title: { absolute: formattedTitle },
    description: defaultDescription,
    keywords: [
      ...CONSTANTS.PRIMARY_KEYWORDS,
      ...CONSTANTS.SECONDARY_KEYWORDS,
    ].join(', '),
    metadataBase: new URL(SITE_URL),
    // Une page « noindex » garde son canonical mais n’annonce pas de version linguistique
    alternates: indexable ? selfAlternates(fullCanonicalUrl) : { canonical: fullCanonicalUrl },
    openGraph: {
      title: formattedTitle,
      description: defaultDescription,
      url: fullCanonicalUrl,
      siteName: BRAND_NAME,
      locale: LOCALE,
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/img/structer.webp`,
          width: 1254,
          height: 1254,
          alt: BRAND_NAME,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: formattedTitle,
      description: defaultDescription,
      images: [`${SITE_URL}/img/structer.webp`],
    },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        }
      : { index: false, follow: true },
    authors: [{ name: BRAND_NAME, url: SITE_URL }],
    creator: BRAND_NAME,
    publisher: BRAND_NAME,
    category: 'Divertissement',
    applicationName: BRAND_NAME,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMA GENERATOR — Organization
// ---------------------------------------------------------------------------
export const generateOrganizationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: BRAND_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/img/logo.png`,
    description:
      'Fournisseur IPTV français proposant la diffusion de télévision en direct en haute définition, les chaînes françaises, des formules d’abonnement IPTV premium et le streaming sportif en 4K à travers toute la France.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: ADDRESS_COUNTRY,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      url: CONSTANTS.CONTACT.whatsappUrl,
      telephone: CONSTANTS.CONTACT.phone,
      contactType: 'customer support',
      areaServed: ADDRESS_COUNTRY,
      availableLanguage: ['French'],
    },
    sameAs: [
      CONSTANTS.SOCIALS.twitter,
      CONSTANTS.SOCIALS.instagram,
      CONSTANTS.SOCIALS.facebook,
    ],
  };
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMA GENERATOR — Product / Offer
// NOTE: Reserve strictly for sales or reseller pages. Do NOT use on /installation
// or other informational/guide pages.
// ---------------------------------------------------------------------------
export const generateProductSchema = (
  name: string,
  price: string,
  currency: string = CURRENCY,
  description: string
) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: name,
    description: description,
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    offers: {
      '@type': 'Offer',
      price: price,
      priceCurrency: currency,
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/tarifs`,
      seller: {
        '@id': ORGANIZATION_ID,
      },
      areaServed: {
        '@type': 'Country',
        name: 'France',
      },
    },
  };
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMA GENERATOR — LocalBusiness (French Cities)
// ---------------------------------------------------------------------------
export const generateLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: BRAND_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/img/structer.webp`,
    description:
      'Service d’abonnement IPTV français offrant la télévision en direct en 4K, le sport et le streaming VOD aux foyers de Paris, Marseille, Lyon, Toulouse et Bordeaux.',
    priceRange: '€€',
    telephone: CONSTANTS.CONTACT.phone,
    address: {
      '@type': 'PostalAddress',
      addressCountry: ADDRESS_COUNTRY,
    },
    areaServed: CONSTANTS.TARGET_REGIONS.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    parentOrganization: {
      '@id': ORGANIZATION_ID,
    },
  };
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMA GENERATOR — FAQPage
// ---------------------------------------------------------------------------
export const generateFAQSchema = (faqs: { q: string; a: string }[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMA GENERATOR — BreadcrumbList
// ---------------------------------------------------------------------------
export const generateBreadcrumbSchema = (
  items: { name: string; url: string }[]
) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
};
