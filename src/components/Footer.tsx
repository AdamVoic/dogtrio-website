import { Facebook, Instagram } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { DogTrioLogo } from './DogTrioLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#E7DCCB]/14 bg-[#111B23] pb-20 text-[#E7DCCB]/80 md:pb-0">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <a href="#pradzia" aria-label="Dog Trio – į pradžią" className="mb-4 inline-flex">
              <DogTrioLogo variant="horizontal" theme="light" />
            </a>
            <p className="max-w-xs text-[0.875rem] leading-[1.68] text-[#E7DCCB]/72">
              {BUSINESS.fullName}. Individuali kailio priežiūra, veislinis kirpimas ir paruošimas
              parodoms Vilniaus centre.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="mb-4 text-[0.75rem] font-semibold tracking-[0.14em] text-[#B99B69] uppercase">
              Navigacija
            </p>
            <ul className="space-y-2.5 text-[0.875rem]">
              {BUSINESS.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#F8F5EF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="mb-4 text-[0.75rem] font-semibold tracking-[0.14em] text-[#B99B69] uppercase">
              Kontaktai
            </p>
            <div className="space-y-2 text-[0.875rem] leading-[1.6]">
              <p>{BUSINESS.address.full}</p>
              <p>
                <a
                  href={BUSINESS.phone.href}
                  className="tabular-nums transition-colors hover:text-[#F8F5EF]"
                >
                  {BUSINESS.phone.display}
                </a>
              </p>
              <div className="pt-1 text-[#E7DCCB]/72 tabular-nums">
                {BUSINESS.hours.map((row) => (
                  <p key={row.days}>
                    {row.days} {row.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <p className="mb-4 text-[0.75rem] font-semibold tracking-[0.14em] text-[#B99B69] uppercase">
              Sekite mus
            </p>
            <div className="flex flex-col gap-2.5 text-[0.875rem]">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F8F5EF]"
              >
                <Facebook className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F8F5EF]"
              >
                <Instagram className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E7DCCB]/12 pt-6 text-[0.8125rem] text-[#E7DCCB]/60 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} {BUSINESS.brand}. Visos teisės saugomos.
          </p>
          <p>{BUSINESS.address.short}</p>
        </div>
      </div>
    </footer>
  );
}
