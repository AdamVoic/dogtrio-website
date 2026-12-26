import aboutGroomerImg from '../assets/images/about_groomer_styling_1798273818881.jpg';
import { EditorialImage } from './EditorialImage';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Individualus požiūris',
    description: 'Kailio priežiūra parenkama pagal konkretaus šuns tipą, gyvenimo būdą ir savijautą.',
  },
  {
    number: '02',
    title: 'Kruopštus darbas',
    description: 'Dėmesys kiekvienai linijai, ausų, letenų ir higieninių zonų švarai bei proporcijoms.',
  },
  {
    number: '03',
    title: 'Dėmesys augintinio savijautai',
    description: 'Rami atmosfera, kantrus elgesys ir aiškus bendravimas su šeimininku.',
  },
  {
    number: '04',
    title: 'Veislei pritaikytas kirpimas',
    description: 'Skirtingų kailio tekstūrų supratimas ir šuns natūralių bruožų išryškinimas.',
  },
];

export function AboutSection() {
  return (
    <section
      id="apie"
      className="w-full border-b border-[#182631]/8 bg-[#F8F5EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left editorial photograph */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7DCCB]">
            <EditorialImage
              src={aboutGroomerImg}
              alt="Iliustracinė nuotrauka: kirpėja ramioje studijoje kruopščiai kerpa balto šuns kailį"
              objectPosition="center 22%"
            />
          </div>
          <p className="mt-3 text-[0.75rem] italic text-[#5A534A]">
            Iliustracinė nuotrauka, atspindinti ramų salono darbo ritmą.
          </p>
        </div>

        {/* Right editorial text & principles */}
        <div className="lg:col-span-6">
          <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#8C6F3F] uppercase">
            Salono filosofija
          </p>
          <h2 className="mb-6 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] text-[#182631]">
            Apie Dog Trio
          </h2>

          <p className="mb-5 text-[0.9375rem] leading-[1.78] text-[#5A534A] sm:text-[1rem]">
            „Dog Trio“ – tai šunų kirpykla Vilniaus centre, kurioje kailio priežiūra grindžiama
            ramybe, atidumu detalėms ir pagarba kiekvienam augintiniui. Mums svarbus ne tik
            tvarkingas rezultatas, bet ir tai, kaip šuo jaučiasi viso vizito metu.
          </p>

          <p className="mb-10 text-[0.9375rem] leading-[1.78] text-[#5A534A] sm:text-[1rem]">
            Kiekviena veislė ir kailio tipas reikalauja skirtingų priemonių bei technikų, todėl
            prieš pradėdami darbą visada išklausome šeimininko lūkesčius ir įvertiname kailio
            būklę.
          </p>

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#182631]/12 pt-8 sm:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <div key={item.number} className="space-y-1.5">
                <span className="block text-[0.75rem] tracking-[0.14em] text-[#8C6F3F] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-serif text-[1.35rem] font-medium leading-tight text-[#182631]">
                  {item.title}
                </h3>
                <p className="text-[0.875rem] leading-[1.6] text-[#5A534A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
