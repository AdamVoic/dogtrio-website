import { useState, FormEvent } from 'react';
import { Phone, Copy, Check, AlertCircle, CalendarDays, PencilLine } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICE_OPTIONS } from '../data/services';
import { DOG_SIZES, DogSize, BookingInquiryData } from '../data/booking';
import { BookingErrors } from '../hooks/useBookingInquiry';

interface BookingSectionProps {
  formData: BookingInquiryData;
  errors: BookingErrors;
  summaryText: string | null;
  isWeekendDate: boolean;
  onUpdateField: <K extends keyof BookingInquiryData>(
    field: K,
    value: BookingInquiryData[K]
  ) => void;
  onSetSize: (size: DogSize) => void;
  onSubmit: () => Promise<boolean>;
  onEdit: () => void;
}

export function BookingSection({
  formData,
  errors,
  summaryText,
  isWeekendDate,
  onUpdateField,
  onSetSize,
  onSubmit,
  onEdit,
}: BookingSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);
    await onSubmit();
  };

  const handleCopySummary = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const inputBaseClass =
    'h-12 w-full border bg-[#FFFFFF] px-4 text-[0.9375rem] text-[#182631] placeholder:text-[#A99B8C] transition-colors focus:border-[#B99B69] focus:outline-none';

  return (
    <section
      id="registracija"
      className="w-full border-b border-[#182631]/8 bg-[#F2ECE1] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left column: editorial context */}
        <div className="lg:col-span-5">
          <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
            Vizito užklausa
          </p>
          <h2 className="mb-5 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] text-[#182631]">
            Registruokite augintinį vizitui
          </h2>
          <p className="mb-8 text-[0.96rem] leading-[1.72] text-[#5A534A]">
            Papasakokite apie savo augintinį ir susisiekite su Dog Trio dėl vizito laiko.
            Užpildžius formą bus sukurta aiški užklausos santrauka, kurią galėsite nusikopijuoti
            arba aptarti paskambinę tiesiogiai.
          </p>

          <div className="space-y-5 border-t border-[#182631]/12 pt-7 text-[0.9375rem]">
            <div>
              <p className="mb-1 text-[0.75rem] font-semibold tracking-[0.12em] text-[#8C6F3F] uppercase">
                Telefonas registracijai
              </p>
              <a
                href={BUSINESS.phone.href}
                className="inline-flex items-center gap-2 font-serif text-[1.65rem] font-medium text-[#182631] tabular-nums transition-colors hover:text-[#8C6F3F]"
              >
                <Phone className="h-4.5 w-4.5 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS.phone.display}</span>
              </a>
            </div>

            <div>
              <p className="mb-1 text-[0.75rem] font-semibold tracking-[0.12em] text-[#8C6F3F] uppercase">
                Darbo laikas
              </p>
              <div className="space-y-0.5 text-[#5A534A] tabular-nums">
                {BUSINESS.hours.map((row) => (
                  <p key={row.days}>
                    <span className="font-medium text-[#182631]">{row.days}</span>{' '}
                    <span>{row.hours}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2.5 border border-[#182631]/10 bg-[#F8F5EF] p-4 text-[0.8125rem] leading-[1.6] text-[#5A534A]">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6F3F]"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <span>
                Formos užpildymas nesukuria automatinės rezervacijos. Galutinį vizito laiką,
                kainą ir trukmę visuomet patvirtina Dog Trio salonas.
              </span>
            </div>
          </div>
        </div>

        {/* Right column: form OR readable inquiry summary */}
        <div className="lg:col-span-7">
          {summaryText ? (
            <div className="editorial-fade-in border border-[#B99B69]/50 bg-[#F8F5EF] p-6 sm:p-9">
              <p className="mb-2 text-[0.75rem] font-semibold tracking-[0.14em] text-[#8C6F3F] uppercase">
                Užklausos santrauka paruošta
              </p>
              <h3 className="mb-3 font-serif text-[2rem] font-medium leading-tight text-[#182631]">
                Susisiekite dėl vizito patvirtinimo
              </h3>
              <p className="mb-6 text-[0.9375rem] leading-[1.65] text-[#5A534A]">
                Vizitas dar <strong className="font-semibold text-[#182631]">nepatvirtintas</strong>.
                Nusikopijuokite šią informaciją ir nusiųskite mums žinute arba paskambinkite
                telefonu, kad suderintume laiką.
              </p>

              <pre className="mb-6 overflow-x-auto whitespace-pre-wrap border border-[#182631]/12 bg-[#FFFFFF] p-5 font-sans text-[0.875rem] leading-[1.7] text-[#182631]">
                {summaryText}
              </pre>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#182631] px-6 text-[0.875rem] font-medium text-[#F8F5EF] transition-colors hover:bg-[#243644]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#B99B69]" strokeWidth={2} aria-hidden="true" />
                      <span>Nukopijuota</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#B99B69]" strokeWidth={1.6} aria-hidden="true" />
                      <span>Kopijuoti užklausą</span>
                    </>
                  )}
                </button>

                <a
                  href={BUSINESS.phone.href}
                  className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap border border-[#182631] px-6 text-[0.875rem] font-medium text-[#182631] transition-colors hover:bg-[#E7DCCB]/50 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#8C6F3F]" strokeWidth={1.6} aria-hidden="true" />
                  <span>{BUSINESS.phone.display}</span>
                </a>

                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-4 text-[0.875rem] font-medium text-[#5A534A] transition-colors hover:text-[#182631]"
                >
                  <PencilLine className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>Redaguoti</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="border border-[#182631]/12 bg-[#F8F5EF] p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Owner Name */}
                <div>
                  <label
                    htmlFor="booking-owner-name"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Jūsų vardas <span className="text-[#8C6F3F]">*</span>
                  </label>
                  <input
                    id="booking-owner-name"
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(event) => onUpdateField('ownerName', event.target.value)}
                    placeholder="Pvz., Rūta"
                    aria-invalid={Boolean(errors.ownerName)}
                    className={`${inputBaseClass} ${
                      errors.ownerName ? 'border-[#9A3412]' : 'border-[#182631]/18'
                    }`}
                  />
                  {errors.ownerName && (
                    <p className="mt-1.5 text-[0.8125rem] text-[#9A3412]" role="alert">
                      {errors.ownerName}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Telefono numeris <span className="text-[#8C6F3F]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(event) => onUpdateField('phone', event.target.value)}
                    placeholder="+370 600 00000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputBaseClass} tabular-nums ${
                      errors.phone ? 'border-[#9A3412]' : 'border-[#182631]/18'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[0.8125rem] text-[#9A3412]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Dog Name */}
                <div>
                  <label
                    htmlFor="booking-dog-name"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Šuns vardas
                  </label>
                  <input
                    id="booking-dog-name"
                    type="text"
                    value={formData.dogName}
                    onChange={(event) => onUpdateField('dogName', event.target.value)}
                    placeholder="Pvz., Maksas"
                    className={`${inputBaseClass} border-[#182631]/18`}
                  />
                </div>

                {/* Breed */}
                <div>
                  <label
                    htmlFor="booking-breed"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Šuns veislė <span className="text-[#8C6F3F]">*</span>
                  </label>
                  <input
                    id="booking-breed"
                    type="text"
                    required
                    value={formData.breed}
                    onChange={(event) => onUpdateField('breed', event.target.value)}
                    placeholder="Pvz., Pudelis arba mišrūnas"
                    aria-invalid={Boolean(errors.breed)}
                    className={`${inputBaseClass} ${
                      errors.breed ? 'border-[#9A3412]' : 'border-[#182631]/18'
                    }`}
                  />
                  {errors.breed && (
                    <p className="mt-1.5 text-[0.8125rem] text-[#9A3412]" role="alert">
                      {errors.breed}
                    </p>
                  )}
                </div>

                {/* Dog Size segmented selector */}
                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 block text-[0.8125rem] font-medium text-[#182631]">
                    Šuns dydis <span className="text-[#8C6F3F]">*</span>
                  </legend>
                  <div className="grid grid-cols-3 gap-2.5">
                    {DOG_SIZES.map((size) => {
                      const active = formData.size === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => onSetSize(size)}
                          aria-pressed={active}
                          className={`h-11 cursor-pointer border text-[0.875rem] font-medium transition-colors ${
                            active
                              ? 'border-[#182631] bg-[#182631] text-[#F8F5EF]'
                              : 'border-[#182631]/18 bg-[#FFFFFF] text-[#182631] hover:border-[#B99B69]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Norima paslauga <span className="text-[#8C6F3F]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    value={formData.service}
                    onChange={(event) => onUpdateField('service', event.target.value)}
                    className={`${inputBaseClass} border-[#182631]/18`}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Pageidaujama vizito data
                  </label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      value={formData.preferredDate}
                      onChange={(event) => onUpdateField('preferredDate', event.target.value)}
                      className={`${inputBaseClass} border-[#182631]/18 pr-4 tabular-nums`}
                    />
                  </div>
                  {isWeekendDate && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] text-[#8C6F3F]">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Savaitgaliais nedirbame – pasiūlysime artimiausią darbo dieną.</span>
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="mb-1.5 block text-[0.8125rem] font-medium text-[#182631]"
                  >
                    Papildoma informacija
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={4}
                    value={formData.notes}
                    onChange={(event) => onUpdateField('notes', event.target.value)}
                    placeholder="Kailio būklė, sąvėlos, pirmas šuniuko vizitas, elgesio ar odos ypatumai..."
                    className="w-full resize-y border border-[#182631]/18 bg-[#FFFFFF] px-4 py-3 text-[0.9375rem] leading-[1.6] text-[#182631] placeholder:text-[#A99B8C] transition-colors focus:border-[#B99B69] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex h-12 cursor-pointer items-center justify-center whitespace-nowrap bg-[#182631] px-8 text-[0.875rem] font-medium tracking-[0.02em] text-[#F8F5EF] transition-colors hover:bg-[#243644]"
                >
                  Paruošti užklausos santrauką
                </button>
                <span className="text-[0.75rem] text-[#5A534A]">
                  Pažymėti laukai (<span className="text-[#8C6F3F]">*</span>) yra privalomi.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
