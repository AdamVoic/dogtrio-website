import heroPoodleImg from '../assets/images/hero_poodle_portrait_1798273817047.jpg';
import bichonImg from '../assets/images/bichon_frise_studio_1798273816840.jpg';
import yorkieImg from '../assets/images/yorkshire_terrier_editorial_1798273819011.jpg';
import cockerImg from '../assets/images/cocker_spaniel_editorial_1798273817629.jpg';

export interface BreedGuide {
  id: string;
  name: string;
  coatType: string;
  careNote: string;
  focusAreas: string[];
  homeTip: string;
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  /** True for breeds displayed via custom editorial monograph illustration plate instead of a photo. */
  isEditorialPlate?: boolean;
  plateSymbol?: 'schnauzer' | 'maltese';
}

/**
 * Edukaciniai veislių priežiūros pavyzdžiai.
 * Tai iliustracinė informacija apie tipinius kailio poreikius, ne salono klientų sąrašas.
 */
export const BREED_GUIDES: BreedGuide[] = [
  {
    id: 'pudelis',
    name: 'Pudelis',
    coatType: 'Garbanotas, tankus kailis',
    careNote:
      'Pudelio kailis nuolat auga ir natūraliai nesiformuoja, todėl jam svarbus reguliarus iššukavimas, kruopštus išdžiovinimas ir formos palaikymas žirklėmis.',
    focusAreas: ['Galvos ir ausų proporcijos', 'Pilnas pavilnės iššukavimas', 'Tvarkinga letenų forma'],
    homeTip: 'Tarp vizitų šukuokite švelniu šepečiu ir metalinėmis šukomis sluoksnis po sluoksnio.',
    image: heroPoodleImg,
    imageAlt: 'Iliustracinis pavyzdys: abrikosų spalvos pudelis studijoje',
    objectPosition: 'center 18%',
  },
  {
    id: 'bisonas',
    name: 'Bišonas',
    coatType: 'Purus, minkštas dvigubas kailis',
    careNote:
      'Bišono baltam kailiui būdingas purumas ir minkštumas, kuris greitai susivelia ties pažastimis, ausimis bei apykaklės zona. Svarbi drėkinanti priežiūra.',
    focusAreas: ['Apvalus galvos siluetas', 'Sąvėlų prevencija', 'Švelni akių zonos priežiūra'],
    homeTip: 'Po pasivaikščiojimų drėgnu oru išdžiovinkite letenas ir lengvai peršukuokite.',
    image: bichonImg,
    imageAlt: 'Iliustracinis pavyzdys: baltas bišonas studijoje',
    objectPosition: 'center 16%',
  },
  {
    id: 'jorksyro-terjeras',
    name: 'Jorkšyro terjeras',
    coatType: 'Šilkinis, plonas vienasluoksnis kailis',
    careNote:
      'Plonas šilkinis kailis jautriai reaguoja į netinkamas priemones ir šiurkštų šukavimą. Priežiūros tikslas – išlaikyti blizgesį, švarą ir patogų ilgį aplink akis.',
    focusAreas: ['Snukio ir akių zonos tvarkymas', 'Šilkinio kailio maitinimas', 'Tvarkingos letenos ir ausų galiukai'],
    homeTip: 'Prieš šukuojant lengvai sudrėkinkite kailį specialiu purškikliu, kad plaukas nelūžinėtų.',
    image: yorkieImg,
    imageAlt: 'Iliustracinis pavyzdys: Jorkšyro terjeras studijoje',
    objectPosition: 'center 22%',
  },
  {
    id: 'snauceris',
    name: 'Šnauceris',
    coatType: 'Šiurkštus apsauginis kailis ir pavilnė',
    careNote:
      'Šnaucerio kailiui svarbu išsaugoti charakteringą struktūrą – išskirtinius antakius, barzdą ir tankius kojų plaukus. Priežiūros būdas parenkamas pagal kailio būklę.',
    focusAreas: ['Barzdos ir antakių linija', 'Nugaros kailio priežiūra', 'Kojų ir letenų siluetas'],
    homeTip: 'Reguliariai išvalykite ir peršukuokite barzdą po maitinimo bei pasivaikščiojimų.',
    isEditorialPlate: true,
    plateSymbol: 'schnauzer',
  },
  {
    id: 'koker-spanielis',
    name: 'Koker spanielis',
    coatType: 'Banguotas, šilkinis, su ilgesniais papuošimais',
    careNote:
      'Ausų, krūtinės ir letenų plaukai lengvai susivelia bei renka smulkias šiukšles. Kruopštus ausų ir kailio vėdinimas svarbus kasdieniam komfortui.',
    focusAreas: ['Ausų zonos higiena ir iššukavimas', 'Krūtinės bei kojų plaukų formavimas', 'Natūralaus kailio kritimo išlaikymas'],
    homeTip: 'Dažniau patikrinkite kailį už ausų ir tarp pirštų – ten sąvėlos formuojasi greičiausiai.',
    image: cockerImg,
    imageAlt: 'Iliustracinis pavyzdys: auksinis koker spanielis studijoje',
    objectPosition: 'center 22%',
  },
  {
    id: 'maltos-bisonas',
    name: 'Maltos bišonas',
    coatType: 'Ilgesnis, lygus ir švelnus baltas kailis',
    careNote:
      'Maltos bišono kailis neturi tankios pavilnės, tačiau greitai praranda švarą ties snukiu ir letenomis. Jam tinka švelni, drėkinanti priežiūra ir individualus ilgis.',
    focusAreas: ['Švara ir lengvumas aplink akis', 'Patogus kasdienis ilgis', 'Švelnus iššukavimas be tempimo'],
    homeTip: 'Kasdien trumpai peršukuokite zonas prie ausų, kaklo ir užpakalinių kojų.',
    isEditorialPlate: true,
    plateSymbol: 'maltese',
  },
];
