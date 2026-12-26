import { ArrowUpRight, ShieldCheck, Scissors } from 'lucide-react';
import { SERVICES, GroomingService } from '../data/services';
import { EditorialImage } from './EditorialImage';

interface ServicesSectionProps {
  onSelectService: (service: GroomingService) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const featuredServices = SERVICES.filter((service) => service.featured);
  const careServices = SERVICES.filter((service) => !service.featured);

  return (
    <section
      id="paslaugos"
      className="w-full border-b border-[#182631]/8 bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#182631]/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
              Paslaugos
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] text-[#182631]">
              Profesionali priežiūra jūsų augintiniui
            </h2>
          </div>
          <p className="max-w-md text-[0.9375rem] leading-[1.68] text-[#5A534A]">
            Pasirinkite paslaugą pagal augintinio kailį, veislę ir individualius poreikius. Kaina
            ir trukmė visuomet aptariamos individualiai.
          </p>
        </div>

        {/* 6 Featured photography service cards */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border-b border-[#182631]/12 pb-6"
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="relative mb-5 aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F2ECE1] text-left"
                aria-label={`Plačiau apie paslaugą ${service.title}`}
              >
                {service.image && (
                  <EditorialImage
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    objectPosition={service.objectPosition}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </button>

              <div className="mb-2 flex items-center justify-between gap-2 text-[0.75rem] tracking-[0.12em] text-[#8C6F3F]">
                <span className="tabular-nums">{service.number}</span>
                {service.requiresConfirmation && (
                  <span className="text-[#5A534A]">Reikia patvirtinimo</span>
                )}
              </div>

              <h3 className="mb-2.5 font-serif text-[1.65rem] font-medium leading-[1.2] text-[#182631]">
                {service.title}
              </h3>

              <p className="mb-5 flex-1 text-[0.9375rem] leading-[1.65] text-[#5A534A]">
                {service.shortDescription}
              </p>

              <div className="mt-auto">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[0.875rem] font-medium text-[#182631] transition-colors duration-200 hover:text-[#8C6F3F]"
                >
                  <span className="border-b border-[#182631]/30 pb-0.5 transition-colors group-hover:border-[#B99B69]">
                    Plačiau
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* 2 Secondary maintenance services styled as architectural hairline blocks */}
        <div className="mt-14 border-t border-[#182631]/10 pt-10">
          <p className="mb-6 text-[0.75rem] font-semibold tracking-[0.14em] text-[#5A534A] uppercase">
            Papildoma kasdienė priežiūra
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {careServices.map((service) => {
              const Icon = service.id === 'higieninis-kirpimas' ? ShieldCheck : Scissors;
              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between border border-[#182631]/12 bg-[#F8F5EF] p-7 transition-colors duration-200 hover:border-[#B99B69]/70 sm:p-8"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 text-[0.75rem] tracking-[0.12em] text-[#8C6F3F]">
                        <span className="tabular-nums">{service.number}</span>
                        <span aria-hidden="true" className="text-[#A99B8C]">
                          ·
                        </span>
                        <span className="text-[#5A534A]">Reikia patvirtinimo</span>
                      </span>
                      <Icon className="h-5 w-5 text-[#B99B69]" strokeWidth={1.4} aria-hidden="true" />
                    </div>

                    <h3 className="mb-2.5 font-serif text-[1.7rem] font-medium leading-tight text-[#182631]">
                      {service.title}
                    </h3>
                    <p className="max-w-lg text-[0.9375rem] leading-[1.65] text-[#5A534A]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[0.875rem] font-medium text-[#182631] transition-colors duration-200 hover:text-[#8C6F3F]"
                    >
                      <span className="border-b border-[#182631]/30 pb-0.5 group-hover:border-[#B99B69]">
                        Plačiau
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
