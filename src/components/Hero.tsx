import { MapPin, ArrowRight } from 'lucide-react';
import heroPoodleImg from '../assets/images/hero_poodle_portrait_1798273817047.jpg';
import { BUSINESS } from '../data/business';
import { EditorialImage } from './EditorialImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      id="pradzia"
      className="relative w-full border-b border-[#182631]/8 bg-[#F8F5EF]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-16 lg:min-h-[calc(100svh-74px)] lg:max-h-[880px] lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-12">
        {/* Left editorial column */}
        <div className="editorial-fade-in flex flex-col justify-center lg:col-span-6 lg:pr-4">
          <p className="mb-5 text-[0.75rem] font-semibold tracking-[0.18em] text-[#8C6F3F] uppercase">
            {BUSINESS.tagline}
          </p>

          <h1 className="max-w-[16ch] font-serif text-[clamp(2.55rem,5vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#182631]">
            Dog Trio – grožis kiekvienoje kailio detalėje
          </h1>

          <div className="my-6 h-[1px] w-16 bg-[#B99B69]" aria-hidden="true" />

          <p className="max-w-[46ch] text-[1rem] leading-[1.72] text-[#5A534A] sm:text-[1.0625rem]">
            Profesionalus šunų kirpimas, individuali kailio priežiūra ir paruošimas parodoms
            Vilniaus centre. Kiekvienam augintiniui skiriame dėmesį ir parenkame jo poreikius
            atitinkančią priežiūrą.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#182631] px-7 text-[0.875rem] font-medium tracking-[0.02em] text-[#F8F5EF] transition-colors duration-200 hover:bg-[#243644]"
            >
              <span>Registruotis vizitui</span>
              <ArrowRight className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <a
              href="#paslaugos"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap border border-[#182631]/25 px-7 text-[0.875rem] font-medium tracking-[0.02em] text-[#182631] transition-colors duration-200 hover:border-[#182631] hover:bg-[#E7DCCB]/35"
            >
              Peržiūrėti paslaugas
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#182631]/10 pt-5 text-[0.8125rem] text-[#5A534A]">
            <a
              href={BUSINESS.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#182631]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#B99B69]" strokeWidth={1.8} aria-hidden="true" />
              <span>{BUSINESS.address.short}</span>
            </a>
            <span aria-hidden="true" className="text-[#A99B8C]">
              ·
            </span>
            <span className="tabular-nums">I–V 10:00–19:00</span>
          </div>
        </div>

        {/* Right framed studio portrait */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div className="relative w-full max-w-[520px] lg:h-full lg:max-w-none">
            {/* Subtle architectural champagne offset frame */}
            <div
              className="pointer-events-none absolute -right-2.5 -bottom-2.5 left-4 top-4 border border-[#B99B69]/45 sm:-right-4 sm:-bottom-4 sm:left-5 sm:top-5"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E7DCCB] shadow-[0_24px_60px_-28px_rgba(24,38,49,0.28)] lg:aspect-auto lg:h-full lg:max-h-[700px]">
              <EditorialImage
                src={heroPoodleImg}
                alt="Iliustracinė studijos nuotrauka: tvarkingai apkirptas abrikosų spalvos miniatiūrinis pudelis šviesioje salono aplinkoje"
                objectPosition="center 22%"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
