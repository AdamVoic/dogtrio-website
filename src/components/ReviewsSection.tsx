import { ExternalLink } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function ReviewsSection() {
  return (
    <section
      id="atsiliepimai"
      className="w-full border-b border-[#182631]/8 bg-[#FFFFFF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
          Atsiliepimai
        </p>
        <h2 className="mb-5 font-serif text-[clamp(1.95rem,3.4vw,2.9rem)] font-medium leading-[1.1] text-[#182631]">
          Klientų atsiliepimai
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-[0.95rem] leading-[1.72] text-[#5A534A]">
          Šioje svetainėje skelbiame tik patikrintus atsiliepimus. Tikras klientų patirtis apie
          Dog Trio saloną galite peržiūrėti tiesiogiai „Google“ žemėlapiuose.
        </p>

        <a
          href={BUSINESS.maps.reviewsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap border border-[#182631]/28 px-7 text-[0.875rem] font-medium text-[#182631] transition-colors duration-200 hover:border-[#182631] hover:bg-[#F8F5EF]"
        >
          <span>Peržiūrėti Google atsiliepimus</span>
          <ExternalLink className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
