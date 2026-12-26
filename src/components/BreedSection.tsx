import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BREED_GUIDES, BreedGuide } from '../data/breeds';
import { EditorialImage } from './EditorialImage';

interface BreedSectionProps {
  onDiscussBreed: (breedName: string) => void;
}

function EditorialBreedPlate({ breed }: { breed: BreedGuide }) {
  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between bg-[#182631] p-7 text-[#F8F5EF] sm:p-10">
      <div className="flex items-center justify-between border-b border-[#E7DCCB]/18 pb-4 text-[0.75rem] tracking-[0.14em] text-[#B99B69] uppercase">
        <span>Kailio priežiūros gidas</span>
        <span>{breed.plateSymbol === 'schnauzer' ? 'Šiurkštus kailis' : 'Šilkinis baltas'}</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
        {/* Refined minimalist inline SVG silhouette representing typical grooming profile */}
        {breed.plateSymbol === 'schnauzer' ? (
          <svg
            viewBox="0 0 180 120"
            fill="none"
            className="mb-5 h-28 w-44 text-[#E7DCCB]"
            aria-hidden="true"
          >
            <path
              d="M42 96V64C42 54 48 48 56 48H92L106 32L112 20L119 32H132L144 40C147 42 146 47 142 48H132L135 58C136 62 133 65 129 65H118L114 96M64 96V70M98 96V70"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Signature schnauzer brow & beard lines */}
            <path d="M126 36L139 39" stroke="#B99B69" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M132 48L137 61" stroke="#B99B69" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M32 96H150" stroke="#B99B69" strokeOpacity="0.45" strokeWidth="1" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 180 120"
            fill="none"
            className="mb-5 h-28 w-44 text-[#E7DCCB]"
            aria-hidden="true"
          >
            <path
              d="M36 94C36 80 42 66 56 62C64 59 78 58 92 58C101 44 114 38 126 42C136 45 142 54 140 66C139 74 134 80 128 84L126 94M56 62C46 66 36 74 34 88M68 62C66 74 66 84 66 94M96 60C95 72 95 84 95 94"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Silky flowing coat strokes */}
            <path d="M116 48C122 52 124 62 122 74" stroke="#B99B69" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M82 64C81 74 81 84 82 91" stroke="#B99B69" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M30 94H150" stroke="#B99B69" strokeOpacity="0.45" strokeWidth="1" />
          </svg>
        )}

        <p className="font-serif text-[2rem] font-normal tracking-[0.01em] text-[#F8F5EF]">
          {breed.name}
        </p>
      </div>

      <p className="border-t border-[#E7DCCB]/18 pt-4 text-[0.75rem] text-[#E7DCCB]/75">
        Edukacinė iliustracija · nėra tikrosios salono nuotraukos
      </p>
    </div>
  );
}

export function BreedSection({ onDiscussBreed }: BreedSectionProps) {
  const [activeId, setActiveId] = useState<string>(BREED_GUIDES[0].id);
  const activeBreed = BREED_GUIDES.find((b) => b.id === activeId) ?? BREED_GUIDES[0];

  return (
    <section
      id="veisles"
      className="w-full border-b border-[#182631]/8 bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
              Kailio ypatumai
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] text-[#182631]">
              Skirtingos veislės – skirtinga priežiūra
            </h2>
          </div>
          <p className="max-w-sm text-[0.875rem] leading-[1.6] text-[#5A534A]">
            Edukaciniai pavyzdžiai apie tipinius skirtingų kailių poreikius.
          </p>
        </div>

        {/* Clean interactive underline selector tabs */}
        <div
          role="tablist"
          aria-label="Šunų veislių kailio priežiūros pavyzdžiai"
          className="mb-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#182631]/12"
        >
          {BREED_GUIDES.map((breed) => {
            const isActive = breed.id === activeBreed.id;
            return (
              <button
                key={breed.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`breed-panel-${breed.id}`}
                onClick={() => setActiveId(breed.id)}
                className={`relative -mb-[1px] cursor-pointer whitespace-nowrap pb-3.5 text-[0.9375rem] transition-colors duration-200 ${
                  isActive
                    ? 'border-b-2 border-[#B99B69] font-semibold text-[#182631]'
                    : 'border-b-2 border-transparent font-normal text-[#5A534A] hover:text-[#182631]'
                }`}
              >
                {breed.name}
              </button>
            );
          })}
        </div>

        {/* Active breed panel */}
        <div
          key={activeBreed.id}
          id={`breed-panel-${activeBreed.id}`}
          role="tabpanel"
          className="editorial-fade-in grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-6">
            {activeBreed.isEditorialPlate ? (
              <EditorialBreedPlate breed={activeBreed} />
            ) : (
              <div className="overflow-hidden bg-[#F2ECE1]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <EditorialImage
                    src={activeBreed.image || ''}
                    alt={activeBreed.imageAlt || activeBreed.name}
                    objectPosition={activeBreed.objectPosition}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <p className="mb-2 text-[0.75rem] font-semibold tracking-[0.14em] text-[#8C6F3F] uppercase">
              {activeBreed.coatType}
            </p>
            <h3 className="mb-4 font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.12] text-[#182631]">
              {activeBreed.name}
            </h3>
            <p className="mb-7 max-w-xl text-[0.96rem] leading-[1.75] text-[#5A534A]">
              {activeBreed.careNote}
            </p>

            <div className="mb-7 border-t border-[#182631]/10 pt-6">
              <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.14em] text-[#182631] uppercase">
                Pagrindiniai priežiūros akcentai
              </p>
              <ul className="space-y-2 text-[0.9375rem] text-[#182631]/90">
                {activeBreed.focusAreas.map((focus) => (
                  <li key={focus} className="flex items-center gap-3">
                    <span className="h-[1px] w-4 bg-[#B99B69]" aria-hidden="true" />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8 border-t border-[#182631]/10 pt-5">
              <p className="text-[0.875rem] leading-[1.65] text-[#5A534A]">
                <strong className="font-semibold text-[#182631]">Patarimas namuose: </strong>
                {activeBreed.homeTip}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onDiscussBreed(activeBreed.name)}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#182631] px-7 text-[0.875rem] font-medium text-[#F8F5EF] transition-colors duration-200 hover:bg-[#243644]"
            >
              <span>Aptarti augintinio priežiūrą</span>
              <ArrowRight className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
