const STEPS = [
  {
    number: '01',
    title: 'Registracija',
    description: 'Susisiekite ir aptarkite norimą paslaugą.',
  },
  {
    number: '02',
    title: 'Kailio įvertinimas',
    description: 'Aptarkite augintinio kailio būklę ir pageidaujamą kirpimą.',
  },
  {
    number: '03',
    title: 'Grožio procedūra',
    description: 'Atliekama sutarta kailio priežiūra.',
  },
  {
    number: '04',
    title: 'Rezultatas',
    description: 'Atsiimkite augintinį ir aptarkite tolesnę priežiūrą.',
  },
];

export function ProcessSection() {
  return (
    <section
      id="procesas"
      className="w-full border-b border-[#182631]/8 bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
            Vizito eiga
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] text-[#182631]">
            Kaip vyksta vizitas?
          </h2>
        </div>

        <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Subtle connecting horizontal hairline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[2.35rem] right-12 left-12 hidden h-[1px] bg-[#B99B69]/45 lg:block"
          />

          {STEPS.map((step) => (
            <div key={step.number} className="relative flex flex-col">
              <div className="mb-5 inline-flex w-fit items-center bg-[#FFFFFF] pr-4">
                <span className="font-serif text-[3.1rem] font-normal leading-none tracking-[-0.02em] text-[#B99B69] tabular-nums">
                  {step.number}
                </span>
              </div>
              <h3 className="mb-2.5 font-serif text-[1.6rem] font-medium leading-tight text-[#182631]">
                {step.title}
              </h3>
              <p className="max-w-[26ch] text-[0.9375rem] leading-[1.65] text-[#5A534A]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
