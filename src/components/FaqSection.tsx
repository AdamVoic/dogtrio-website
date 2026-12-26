import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duk"
      className="w-full border-b border-[#182631]/8 bg-[#F8F5EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-4">
          <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
            Informacija šeimininkams
          </p>
          <h2 className="mb-4 font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-medium leading-[1.1] text-[#182631]">
            Dažniausiai užduodami klausimai
          </h2>
          <p className="max-w-sm text-[0.9375rem] leading-[1.7] text-[#5A534A]">
            Trumpai apie registraciją, pasiruošimą vizitui ir kailio priežiūros planavimą Dog
            Trio salone.
          </p>
        </div>

        <div className="border-t border-[#182631]/14 lg:col-span-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className="border-b border-[#182631]/14">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#8C6F3F] sm:py-6"
                  >
                    <span className="font-serif text-[1.4rem] font-medium leading-[1.25] text-[#182631] sm:text-[1.55rem]">
                      {item.question}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#8C6F3F]">
                      {isOpen ? (
                        <Minus className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
                      ) : (
                        <Plus className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-8 text-[0.9375rem] leading-[1.72] text-[#5A534A]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
