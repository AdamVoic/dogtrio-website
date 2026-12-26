import heroPoodleImg from '../assets/images/hero_poodle_portrait_1798273817047.jpg';
import aboutGroomerImg from '../assets/images/about_groomer_styling_1798273818881.jpg';
import bichonImg from '../assets/images/bichon_frise_studio_1798273816840.jpg';
import yorkieImg from '../assets/images/yorkshire_terrier_editorial_1798273819011.jpg';
import cockerImg from '../assets/images/cocker_spaniel_editorial_1798273817629.jpg';
import toolsImg from '../assets/images/grooming_tools_studio_1798273817625.jpg';

export interface GroomingService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  suitableCoats: string;
  procedureSteps: string[];
  /** Mark true when availability or method must be confirmed with the owner prior to booking. */
  requiresConfirmation: boolean;
  confirmationNote?: string;
  /** Featured cards display full studio photography; secondary care items use clean typographic framing. */
  featured: boolean;
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  iconKey: 'scissors' | 'droplets' | 'award' | 'sparkles' | 'wind' | 'shield' | 'slice' | 'layers';
}

/**
 * Redaguojamas paslaugų sąrašas.
 * Nuotraukos šiuo metu yra iliustracinės – jas galima lengvai pakeisti į tikras salono nuotraukas.
 */
export const SERVICES: GroomingService[] = [
  {
    id: 'sunu-kirpimas',
    number: '01',
    title: 'Šunų kirpimas',
    shortDescription:
      'Profesionalus kirpimas, pritaikytas augintinio veislei, kailio struktūrai ir kasdienei priežiūrai.',
    fullDescription:
      'Kiekvienas kirpimas prasideda nuo ramios konsultacijos ir kailio būklės įvertinimo. Formuojame siluetą taip, kad šuo jaustųsi patogiai, o kailis išlaikytų tvarkingą formą augdamas.',
    suitableCoats: 'Ilgo, garbanoto, banguoto ir šilkinio kailio šunims bei mišrūnams.',
    procedureSteps: [
      'Pokalbis su šeimininku ir kailio būklės įvertinimas',
      'Švelnus maudymas ir paruošimas kirpimui',
      'Džiovinimas ir tikslus kailio iššukavimas',
      'Silueto formavimas žirklėmis ir, jei reikia, mašinėle',
      'Higieninis zonų sutvarkymas ir galutinė peržiūra',
    ],
    requiresConfirmation: false,
    featured: true,
    image: aboutGroomerImg,
    imageAlt: 'Iliustracinė nuotrauka: kirpėja žirklėmis kruopščiai formuoja šuns kailį',
    objectPosition: 'center 25%',
    iconKey: 'scissors',
  },
  {
    id: 'maudymas-ir-dziovinimas',
    number: '02',
    title: 'Maudymas ir džiovinimas',
    shortDescription:
      'Švelnus maudymas, kailio kondicionavimas ir kruopštus išdžiovinimas atsižvelgiant į odos poreikius.',
    fullDescription:
      'Reguliarus maudymas ir tinkamas išdžiovinimas padeda palaikyti odos švarą, sumažinti sąvėlų susidarymą ir suteikti kailiui lengvumo. Priemonės parenkamos pagal kailio tipą.',
    suitableCoats: 'Visų tipų kailiui – tiek trumpaplaukiams, tiek ilgaplaukiams šunims.',
    procedureSteps: [
      'Šampūno ir kondicionieriaus parinkimas pagal kailio tipą',
      'Kruopštus išplovimas šiltu vandeniu',
      'Švelnus nusausinimas rankšluosčiu',
      'Džiovinimas ir lyginimas šukomis pagal kailio tekstūrą',
    ],
    requiresConfirmation: false,
    featured: true,
    image: toolsImg,
    imageAlt: 'Iliustracinė nuotrauka: šunų kirpimo įrankiai, šepetys, rankšluostis ir priežiūros buteliukas',
    objectPosition: 'center center',
    iconKey: 'droplets',
  },
  {
    id: 'veislinis-kirpimas',
    number: '03',
    title: 'Veislinis kirpimas',
    shortDescription:
      'Klasikinis ir modernus kailio modeliavimas atsižvelgiant į konkrečios veislės ypatumus.',
    fullDescription:
      'Skirtingos veislės turi savitą kailio augimo kryptį, proporcijas ir tekstūrą. Veislinis kirpimas pabrėžia natūralią augintinio laikyseną ir išryškina jam būdingus bruožus.',
    suitableCoats: 'Pudeliams, bišonams, Jorkšyro terjerams, koker spanieliams, šnauceriams ir kitoms veislėms.',
    procedureSteps: [
      'Veislei būdingo silueto ir pageidavimų aptarimas',
      'Maudymas ir paruošimas formos laikymui',
      'Tikslus galvos, ausų, korpuso ir letenų modeliavimas',
      'Rekomendacijos dėl kailio priežiūros namuose',
    ],
    requiresConfirmation: false,
    featured: true,
    image: heroPoodleImg,
    imageAlt: 'Iliustracinė nuotrauka: tvarkingai apkirptas abrikosų spalvos pudelis studijoje',
    objectPosition: 'center 18%',
    iconKey: 'award',
  },
  {
    id: 'paruosimas-parodoms',
    number: '04',
    title: 'Paruošimas parodoms',
    shortDescription:
      'Individuali konsultacija ir detalus kailio paruošimas šunų parodoms.',
    fullDescription:
      'Parodinis ruošimas reikalauja laiko, kruopštumo ir tikslaus išankstinio plano. Prieš registruojantis aptariame veislę, artėjančios parodos datą ir dabartinę kailio būklę.',
    suitableCoats: 'Parodose dalyvaujantiems veisliniams šunims.',
    procedureSteps: [
      'Išankstinė konsultacija dėl grafiko ir parodos reikalavimų',
      'Kailio paruošimas ir tinkamų priemonių derinimas',
      'Preciziškas linijų ir proporcijų išbaigimas',
      'Patarimai dėl kailio išlaikymo iki renginio',
    ],
    requiresConfirmation: true,
    confirmationNote:
      'Dėl paruošimo parodoms ir tinkamo laiko grafiko būtina išankstinė konsultacija su salonu.',
    featured: true,
    image: cockerImg,
    imageAlt: 'Iliustracinė nuotrauka: auksinės spalvos koker spanielis tamsiame studijos fone',
    objectPosition: 'center 20%',
    iconKey: 'sparkles',
  },
  {
    id: 'kailio-issukavimas',
    number: '05',
    title: 'Kailio iššukavimas',
    shortDescription:
      'Laisvų plaukų pašalinimas ir sąvėlų tvarkymas tausojant odą bei kailio ilgį.',
    fullDescription:
      'Kruopštus iššukavimas padeda išlaikyti kailį laidų orui ir patogų kasdieniam judėjimui. Sąvėlas tvarkome tik tiek, kiek tai saugu ir nesukelia šuniui nereikalingo diskomforto.',
    suitableCoats: 'Storo, ilgo, dvigubo arba į vėlimąsi linkusio kailio šunims.',
    procedureSteps: [
      'Sąvėlų ir pavilnės gausos įvertinimas',
      'Švelnus kailio paruošimas šukavimui',
      'Sluoksnių iššukavimas ir pavilnės sumažinimas',
      'Šeimininko supažindinimas su rekomenduojamu šukavimo ritmu',
    ],
    requiresConfirmation: true,
    confirmationNote:
      'Esant stipriai susivėlusiam kailiui, tinkamiausias sprendimas aptariamas apžiūros metu.',
    featured: true,
    image: bichonImg,
    imageAlt: 'Iliustracinė nuotrauka: puraus balto kailio bišonas ant šviesaus pagrindo',
    objectPosition: 'center 15%',
    iconKey: 'wind',
  },
  {
    id: 'nukailinimas-ir-pesimas',
    number: '06',
    title: 'Nukailinimas ir pešimas',
    shortDescription:
      'Speciali kailio priežiūra šunims, turintiems šiurkštų ar tankų sezoniškai besišeriantį kailį.',
    fullDescription:
      'Skirtingai nei įprastas kirpimas, šiurkščiaplaukių veislių kailio pešimas ir dvigubo kailio nukailinimas padeda palaikyti natūralią kailio struktūrą ir spalvą.',
    suitableCoats: 'Šiurkščiaplaukiams terjerams, šnauceriams ir gausiai šeriamų veislių šunims.',
    procedureSteps: [
      'Kailio brandos ir tipo patikra',
      'Švelnus negyvų plaukų arba pavilnės šalinimas',
      'Maudymas ir raminanti kailio priežiūra',
      'Galutinis silueto suvienodinimas',
    ],
    requiresConfirmation: true,
    confirmationNote:
      'Galimybė atlikti pešimą ir jo tinkamumas konkrečiam kailiui patvirtinami su salonu.',
    featured: true,
    image: yorkieImg,
    imageAlt: 'Iliustracinė nuotrauka: šilkinio kailio Jorkšyro terjeras studijoje',
    objectPosition: 'center 20%',
    iconKey: 'layers',
  },
  {
    id: 'higieninis-kirpimas',
    number: '07',
    title: 'Higieninis kirpimas',
    shortDescription:
      'Jautrių higieninių zonų, letenų ir srities aplink akis tvarkymas tarp pilnų vizitų.',
    fullDescription:
      'Greita ir atsargi procedūra padeda palaikyti švarą bei aiškų matomumą aplink akis, sutvarko kailį tarp letenų pagalvėlių ir higieninėse vietose.',
    suitableCoats: 'Ilgaplaukiams, garbanotiems ir gausų kailį ant letenų turintiems šunims.',
    procedureSteps: [
      'Srities aplink akis švelnus sutvarkymas',
      'Letenų pagalvėlių ir kraštų aplyginimas',
      'Higieninių zonų priežiūra',
    ],
    requiresConfirmation: true,
    confirmationNote: 'Dėl atskiros higieninės procedūros laiko susitariama individualiai.',
    featured: false,
    iconKey: 'shield',
  },
  {
    id: 'nagu-kirpimas',
    number: '08',
    title: 'Nagų kirpimas',
    shortDescription:
      'Atsargus ir tikslus nagų patrumpinimas atsižvelgiant į augintinio ramybę ir pėdučių anatomiją.',
    fullDescription:
      'Tinkamas nagų ilgis svarbus patogiai šuns eisenai ir laikysenai. Procedūra atliekama ramiai, be skubėjimo, pritaikant tempą prie augintinio.',
    suitableCoats: 'Visų dydžių ir veislių šunims.',
    procedureSteps: [
      'Nagų ilgio ir formos apžiūra',
      'Atsargus patrumpinimas tinkamais įrankiais',
      'Esant poreikiui – trumpas kraštų sušvelninimas',
    ],
    requiresConfirmation: true,
    confirmationNote: 'Dėl trumpo vizito nagų kirpimui rekomenduojame iš anksto pasiskambinti.',
    featured: false,
    iconKey: 'slice',
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  'Konsultacija / kita',
];
