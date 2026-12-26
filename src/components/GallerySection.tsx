import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { EditorialImage } from './EditorialImage';

interface GallerySectionProps {
  onOpenImage: (index: number) => void;
}

export function GallerySection({ onOpenImage }: GallerySectionProps) {
  const hasAnyIllustrative = GALLERY_ITEMS.some((item) => item.isIllustrative);

  return (
    <section
      id="galerija"
      className="w-full border-b border-[#182631]/8 bg-[#F8F5EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-[#182631]/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
              Estetika ir atmosfera
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] text-[#182631]">
              Dog Trio galerija
            </h2>
          </div>

          {hasAnyIllustrative && (
            <p className="max-w-sm text-[0.8125rem] leading-[1.6] text-[#5A534A]">
              Žemiau pateiktos nuotraukos yra iliustracinės. Jos paruoštos lengvai pakeisti tikrais
              salono darbais per centrinį galerijos failą.
            </p>
          )}
        </div>

        {/* Sophisticated editorial masonry layout */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <figure key={item.id} className="mb-5 break-inside-avoid lg:mb-6">
              <button
                type="button"
                onClick={() => onOpenImage(index)}
                aria-label={`Atidaryti nuotrauką ${index + 1} iš ${GALLERY_ITEMS.length}`}
                className={`group relative block w-full cursor-pointer overflow-hidden bg-[#E7DCCB] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99B69] ${item.aspectClass}`}
              >
                <EditorialImage
                  src={item.src}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  className={
                    item.imageClassName
                      ? `transition-transform duration-500 ease-out ${item.imageClassName}`
                      : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                  }
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#182631]/45 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/50 bg-[#182631]/70 text-[#F8F5EF]">
                    <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </span>
              </button>

              {/* Real-work captions stay strictly hidden until genuine salon photos are added */}
              {!item.isIllustrative && item.realWorkCaption && (
                <figcaption className="mt-2.5 text-[0.8125rem] italic text-[#5A534A]">
                  {item.realWorkCaption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
