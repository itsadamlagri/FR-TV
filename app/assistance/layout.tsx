import type { Metadata } from 'next';
import { CONSTANTS, selfAlternates } from '@/lib/seo';

const SITE_URL = CONSTANTS.SITE_URL;
const PAGE_URL = `${SITE_URL}/assistance`;

const PAGE_TITLE = `Assistance abonnement IPTV 24/7 | Aide et installation`;
const PAGE_DESCRIPTION = `Contactez notre équipe d’assistance 24/7 sur WhatsApp pour votre abonnement IPTV : installation, paiement, essai gratuit et dépannage.`;

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: selfAlternates(PAGE_URL),
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: `${SITE_URL}/img/structer.webp`, width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/img/structer.webp`],
  },
};

export default function AssistanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
