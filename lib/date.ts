// Formatage de date identique sur le serveur et dans le navigateur : sans fuseau fixe,
// un visiteur à l’ouest de l’UTC verrait la veille et React signalerait une erreur d’hydratation.
export function formatDateFr(date: string | Date, options: Intl.DateTimeFormatOptions): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return String(date);
  return d.toLocaleDateString('fr-FR', { ...options, timeZone: 'UTC' });
}
