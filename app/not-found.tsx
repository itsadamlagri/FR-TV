import type { Metadata } from 'next';
import NotFoundContent from './components/NotFoundContent';

// Next ajoute déjà « noindex » aux 404 : on retire le « index, follow » hérité du layout racine.
export const metadata: Metadata = {
  robots: null,
  alternates: null,
};

export default function NotFound() {
  return <NotFoundContent />;
}
