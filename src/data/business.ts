export interface BusinessHoursRow {
  days: string;
  hours: string;
  closed?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export const BUSINESS = {
  brand: 'Dog Trio',
  fullName: 'Dog Trio salonas – šunų kirpykla',
  tagline: 'Profesionali šunų grožio studija · Vilnius',
  address: {
    street: 'Aušros Vartų g. 27',
    postalCode: '02100',
    city: 'Vilnius',
    country: 'Lietuva',
    full: 'Aušros Vartų g. 27, 02100 Vilnius',
    short: 'Aušros Vartų g. 27, Vilnius',
  },
  phone: {
    display: '+370 606 36271',
    href: 'tel:+37060636271',
  },
  hours: [
    { days: 'I–V', hours: '10:00–19:00', closed: false },
    { days: 'VI–VII', hours: 'Nedirbame', closed: true },
  ] satisfies BusinessHoursRow[],
  hoursFullText: 'Pirmadienis–Penktadienis 10:00–19:00 · Šeštadienis–Sekmadienis nedirbame',
  social: {
    facebook: 'https://www.facebook.com/DogTrioSalonas/',
    instagram: 'https://www.instagram.com/dogtriosalonas/',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Au%C5%A1ros+Vart%C5%B3+g.+27%2C+02100+Vilnius%2C+Lithuania',
    reviewsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Dog+Trio+salonas+%C5%A1un%C5%B3+kirpykla+Vilnius',
    openStreetMapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=25.2845%2C54.6710%2C25.2945%2C54.6775&layer=mapnik&marker=54.6742%2C25.2896',
    openStreetMapViewUrl:
      'https://www.openstreetmap.org/?mlat=54.6742&mlon=25.2896#map=17/54.6742/25.2896',
  },
  navigation: [
    { label: 'Pradžia', href: '#pradzia' },
    { label: 'Paslaugos', href: '#paslaugos' },
    { label: 'Apie saloną', href: '#apie' },
    { label: 'Galerija', href: '#galerija' },
    { label: 'DUK', href: '#duk' },
    { label: 'Kontaktai', href: '#kontaktai' },
  ] satisfies NavItem[],
} as const;
