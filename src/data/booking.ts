export type DogSize = 'Mažas' | 'Vidutinis' | 'Didelis';

export interface BookingInquiryData {
  ownerName: string;
  phone: string;
  dogName: string;
  breed: string;
  size: DogSize;
  service: string;
  preferredDate: string;
  notes: string;
}

export const DOG_SIZES: DogSize[] = ['Mažas', 'Vidutinis', 'Didelis'];

export function formatInquirySummary(data: BookingInquiryData): string {
  const lines = [
    'Dog Trio – vizito užklausa',
    '──────────────────────────',
    `Šeimininko vardas: ${data.ownerName.trim()}`,
    `Telefono numeris: ${data.phone.trim()}`,
    data.dogName.trim() ? `Šuns vardas: ${data.dogName.trim()}` : null,
    `Šuns veislė: ${data.breed.trim()}`,
    `Šuns dydis: ${data.size}`,
    `Norima paslauga: ${data.service}`,
    data.preferredDate ? `Pageidaujama data: ${data.preferredDate}` : null,
    data.notes.trim() ? `Papildoma informacija: ${data.notes.trim()}` : null,
    '',
    'Pastaba: tai yra užklausos santrauka. Vizito laikas patvirtinamas tik susisiekus su Dog Trio salonu.',
  ].filter(Boolean);

  return lines.join('\n');
}

/**
 * Integracijos taškas būsimam backend sprendimui (pvz., Cloudflare Worker API ar el. pašto paslaugai).
 * Šiuo metu svetainė veikia kaip statinis puslapis ir niekur nesiunčia duomenų be serverio.
 */
export async function prepareBookingSubmission(
  data: BookingInquiryData
): Promise<{ mode: 'static-summary'; summary: string }> {
  return {
    mode: 'static-summary',
    summary: formatInquirySummary(data),
  };
}
