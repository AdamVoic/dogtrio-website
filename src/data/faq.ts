export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'registracija',
    question: 'Kaip užregistruoti šunį vizitui?',
    answer:
      'Patogiausia paskambinti telefonu +370 606 36271 darbo valandomis (I–V 10:00–19:00) arba paruošti užklausos santrauką mūsų puslapio registracijos formoje. Galutinį vizito laiką visuomet patvirtina salonas.',
  },
  {
    id: 'trukme',
    question: 'Kiek laiko trunka šuns kirpimas?',
    answer:
      'Vizito trukmė priklauso nuo augintinio dydžio, veislės, pasirinktos procedūros, kailio būklės ir šuns elgesio procedūros metu. Orientacinį laiką aptariame iš anksto, registruojantis vizitui.',
  },
  {
    id: 'kaina',
    question: 'Kaip nustatoma paslaugos kaina?',
    answer:
      'Kaina visuomet nustatoma individualiai pagal šuns veislę, dydį, pasirinktą paslaugą, kailio ilgį ir būklę (pavyzdžiui, sąvėlų kiekį). Tikslią informaciją pateikiame konsultacijos ar kailio apžiūros metu.',
  },
  {
    id: 'daznumas',
    question: 'Kaip dažnai reikia kirpti šunį?',
    answer:
      'Tai priklauso nuo kailio tipo, augimo greičio ir namuose skiriamos priežiūros. Ilgo ar garbanoto kailio augintiniams paprastai reikalingi reguliarūs vizitai, kad kailis nesiveltų ir išlaikytų patogią formą.',
  },
  {
    id: 'suniukas',
    question: 'Ar galima atvykti su šuniuku pirmam kirpimui?',
    answer:
      'Taip, pirmasis vizitas skirtas ramiai pažinčiai su salono aplinka, garsais ir švelnia higiena. Prieš atvykstant susisiekite telefonu, kad aptartume šuniuko amžių ir pasiruošimą.',
  },
  {
    id: 'parodos',
    question: 'Ar ruošiate šunis parodoms?',
    answer:
      'Taip, Dog Trio teikia paruošimo parodoms paslaugą ir individualias konsultacijas. Kadangi parodinis ruošimas reikalauja tikslaus planavimo, prašome susisiekti iš anksto prieš renginio datą.',
  },
  {
    id: 'pasiruosimas',
    question: 'Kaip paruošti augintinį vizitui?',
    answer:
      'Prieš atvykstant verta trumpai pasivaikščioti, kad augintinis būtų ramus. Jei šuo turi jautrią odą, sveikatos ypatumų ar baimių, būtinai apie tai informuokite užklausos metu arba atvykę.',
  },
];
