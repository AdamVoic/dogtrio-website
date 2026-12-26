import { Phone, MapPin, Navigation, Clock, ExternalLink, Facebook, Instagram } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function ContactsSection() {
  return (
    <section id="kontaktai" className="w-full bg-[#182631] py-20 text-[#F8F5EF] sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left info block */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#B99B69] uppercase">
            Kontaktai
          </p>
          <h2 className="mb-8 font-serif text-[clamp(2.2rem,4vw,3.3rem)] font-medium leading-[1.06] text-[#F8F5EF]">
            {BUSINESS.brand}
          </h2>

          <dl className="space-y-6 border-t border-[#E7DCCB]/15 pt-7 text-[0.9375rem]">
            <div className="flex items-start gap-3.5">
              <MapPin
                className="mt-1 h-4.5 w-4.5 shrink-0 text-[#B99B69]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <dt className="mb-0.5 text-[0.75rem] tracking-[0.12em] text-[#E7DCCB]/70 uppercase">
                  Adresas
                </dt>
                <dd className="leading-[1.6] text-[#F8F5EF]">
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.postalCode} {BUSINESS.address.city}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone
                className="mt-1 h-4.5 w-4.5 shrink-0 text-[#B99B69]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <dt className="mb-0.5 text-[0.75rem] tracking-[0.12em] text-[#E7DCCB]/70 uppercase">
                  Telefonas
                </dt>
                <dd>
                  <a
                    href={BUSINESS.phone.href}
                    className="font-serif text-[1.65rem] font-normal leading-tight text-[#F8F5EF] tabular-nums transition-colors hover:text-[#B99B69]"
                  >
                    {BUSINESS.phone.display}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock
                className="mt-1 h-4.5 w-4.5 shrink-0 text-[#B99B69]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <dt className="mb-1 text-[0.75rem] tracking-[0.12em] text-[#E7DCCB]/70 uppercase">
                  Darbo laikas
                </dt>
                <dd className="space-y-1 text-[#E7DCCB]/90 tabular-nums">
                  {BUSINESS.hours.map((row) => (
                    <div key={row.days} className="flex items-center gap-4">
                      <span className="w-12 font-medium text-[#F8F5EF]">{row.days}</span>
                      <span>{row.hours}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={BUSINESS.phone.href}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap bg-[#B99B69] px-7 text-[0.875rem] font-semibold text-[#182631] transition-colors hover:bg-[#c8ac7d]"
            >
              <Phone className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Skambinti</span>
            </a>

            <a
              href={BUSINESS.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap border border-[#E7DCCB]/35 px-7 text-[0.875rem] font-medium text-[#F8F5EF] transition-colors hover:border-[#B99B69] hover:text-[#B99B69]"
            >
              <Navigation className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
              <span>Gauti maršrutą</span>
            </a>
          </div>

          <div className="mt-7 flex items-center gap-5 border-t border-[#E7DCCB]/15 pt-6">
            <a
              href={BUSINESS.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.875rem] text-[#E7DCCB]/85 transition-colors hover:text-[#B99B69]"
            >
              <Facebook className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              <span>Facebook</span>
            </a>
            <a
              href={BUSINESS.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.875rem] text-[#E7DCCB]/85 transition-colors hover:text-[#B99B69]"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Right lightweight map preview */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="relative overflow-hidden border border-[#E7DCCB]/20 bg-[#111B23]">
            <div className="aspect-[16/11] w-full">
              <iframe
                title="Dog Trio salono vieta žemėlapyje – Aušros Vartų g. 27, Vilnius"
                src={BUSINESS.maps.openStreetMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[30%] contrast-[0.95]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7DCCB]/15 bg-[#111B23] px-5 py-3.5 text-[0.8125rem] text-[#E7DCCB]/85">
              <span>{BUSINESS.address.full}</span>
              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#B99B69] transition-colors hover:text-[#F8F5EF]"
              >
                <span>Atidaryti Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
