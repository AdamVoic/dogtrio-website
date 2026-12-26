import { HeartHandshake, Scissors, Feather, MapPin } from 'lucide-react';

const REASONS = [
  {
    icon: HeartHandshake,
    title: 'Individuali priežiūra',
    description: 'Kiekvienam augintiniui skiriamas ramus laikas, atsižvelgiant į jo charakterį, amžių ir jautrumą.',
  },
  {
    icon: Scissors,
    title: 'Profesionalus kirpimas',
    description: 'Kruopšti žirklių ir modeliavimo technika, pritaikyta tiek kasdieniam patogumui, tiek veislei.',
  },
  {
    icon: Feather,
    title: 'Dėmesys kailio būklei',
    description: 'Priežiūros žingsniai ir priemonės parenkami pagal realią kailio struktūrą, odą ir sąvėlų būklę.',
  },
  {
    icon: MapPin,
    title: 'Patogi vieta Vilniaus centre',
    description: 'Salonas įsikūręs Aušros Vartų g. 27 – patogu atvykti iš Senamiesčio ir kitų miesto rajonų.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="w-full border-b border-[#182631]/8 bg-[#F2ECE1] py-16 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-xl">
          <p className="mb-2.5 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
            Privalumai
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-[1.1] text-[#182631]">
            Kodėl verta rinktis Dog Trio?
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#182631]/12 border-t border-b border-[#182631]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`py-8 sm:px-6 lg:py-9 ${
                  index % 2 === 1 ? 'sm:border-l sm:border-[#182631]/12' : ''
                } ${index >= 2 ? 'sm:border-t sm:border-[#182631]/12 lg:border-t-0' : ''} ${
                  index > 0 ? 'lg:border-l lg:border-[#182631]/12' : 'lg:pl-0'
                }`}
              >
                <Icon
                  className="mb-5 h-5 w-5 text-[#8C6F3F]"
                  strokeWidth={1.45}
                  aria-hidden="true"
                />
                <h3 className="mb-2.5 font-serif text-[1.45rem] font-medium leading-tight text-[#182631]">
                  {reason.title}
                </h3>
                <p className="text-[0.875rem] leading-[1.65] text-[#5A534A]">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
