import { useEffect, useRef } from 'react';
import { X, ArrowRight, Check, Info } from 'lucide-react';
import { GroomingService } from '../data/services';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { EditorialImage } from './EditorialImage';

interface ServiceModalProps {
  service: GroomingService | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onInquire }: ServiceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(Boolean(service));

  useEffect(() => {
    if (!service) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#182631]/65 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="editorial-fade-in relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden bg-[#F8F5EF] shadow-[0_28px_70px_-20px_rgba(17,27,35,0.45)]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti paslaugos aprašymą"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#182631]/15 bg-[#F8F5EF]/95 text-[#182631] transition-colors hover:bg-[#E7DCCB]"
        >
          <X className="h-4.5 w-4.5" strokeWidth={1.7} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto">
          {service.image && (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#E7DCCB]">
              <EditorialImage
                src={service.image}
                alt={service.imageAlt || service.title}
                objectPosition={service.objectPosition}
              />
            </div>
          )}

          <div className="p-6 sm:p-9">
            <p className="mb-2 text-[0.75rem] font-semibold tracking-[0.14em] text-[#8C6F3F]">
              <span className="tabular-nums">{service.number}</span>
              <span aria-hidden="true" className="mx-2 text-[#A99B8C]">
                ·
              </span>
              <span className="uppercase">Paslaugos aprašymas</span>
            </p>

            <h3
              id="service-modal-title"
              className="mb-4 font-serif text-[2rem] font-medium leading-[1.15] text-[#182631] sm:text-[2.3rem]"
            >
              {service.title}
            </h3>

            <p className="mb-6 text-[0.9375rem] leading-[1.72] text-[#5A534A]">
              {service.fullDescription}
            </p>

            <div className="mb-6 border-t border-[#182631]/10 pt-5">
              <h4 className="mb-2 font-sans text-[0.75rem] font-semibold tracking-[0.14em] text-[#182631] uppercase">
                Tinkami kailio tipai
              </h4>
              <p className="text-[0.9375rem] leading-[1.6] text-[#5A534A]">
                {service.suitableCoats}
              </p>
            </div>

            <div className="mb-6 border-t border-[#182631]/10 pt-5">
              <h4 className="mb-3 font-sans text-[0.75rem] font-semibold tracking-[0.14em] text-[#182631] uppercase">
                Ką apima procedūra
              </h4>
              <ul className="space-y-2.5">
                {service.procedureSteps.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[0.9375rem] leading-[1.55] text-[#182631]/90"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#B99B69]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.requiresConfirmation && service.confirmationNote && (
              <div className="mb-7 flex items-start gap-3 border border-[#B99B69]/40 bg-[#E7DCCB]/35 p-4 text-[0.875rem] leading-[1.55] text-[#182631]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6F3F]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>{service.confirmationNote}</span>
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-[#182631]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.8125rem] text-[#5A534A]">
                Kaina ir trukmė aptariamos individualiai.
              </p>
              <button
                type="button"
                onClick={() => onInquire(service.title)}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#182631] px-6 text-[0.875rem] font-medium text-[#F8F5EF] transition-colors hover:bg-[#243644]"
              >
                <span>Teirautis dėl vizito</span>
                <ArrowRight className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
