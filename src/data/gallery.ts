import heroPoodleImg from '../assets/images/hero_poodle_portrait_1798273817047.jpg';
import aboutGroomerImg from '../assets/images/about_groomer_styling_1798273818881.jpg';
import bichonImg from '../assets/images/bichon_frise_studio_1798273816840.jpg';
import yorkieImg from '../assets/images/yorkshire_terrier_editorial_1798273819011.jpg';
import cockerImg from '../assets/images/cocker_spaniel_editorial_1798273817629.jpg';
import toolsImg from '../assets/images/grooming_tools_studio_1798273817625.jpg';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  /** Kai true, nuotrauka yra iliustracinė ir tikrasis atlikto darbo aprašymas nerodomas. */
  isIllustrative: boolean;
  /** Šis laukas bus rodomas tik tada, kai įkelsite tikras Dog Trio nuotraukas ir pakeisite isIllustrative į false. */
  realWorkCaption?: string;
  aspectClass: string;
  objectPosition?: string;
  imageClassName?: string;
}

/**
 * Centrinis galerijos failas.
 * Norėdami pakeisti iliustracines nuotraukas tikrais Dog Trio darbais,
 * pakeiskite importus ir kiekvienam elementui nustatykite `isIllustrative: false`
 * bei užpildykite `realWorkCaption`.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-01',
    src: heroPoodleImg,
    alt: 'Iliustracinė studijos nuotrauka: tvarkingai apkirptas abrikosų spalvos pudelis',
    isIllustrative: true,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 20%',
  },
  {
    id: 'gallery-02',
    src: toolsImg,
    alt: 'Iliustracinė nuotrauka: profesionalios šunų kirpimo žirklės, šukos ir rankšluostis',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'gallery-03',
    src: cockerImg,
    alt: 'Iliustracinė studijos nuotrauka: auksinis koker spanielis tamsiame fone',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center 18%',
  },
  {
    id: 'gallery-04',
    src: aboutGroomerImg,
    alt: 'Iliustracinė nuotrauka: šuns kailio kirpimo ir modeliavimo procesas žirklėmis',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center 22%',
  },
  {
    id: 'gallery-05',
    src: bichonImg,
    alt: 'Iliustracinė studijos nuotrauka: baltas bišonas šviesioje aplinkoje',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center 16%',
  },
  {
    id: 'gallery-06',
    src: yorkieImg,
    alt: 'Iliustracinė studijos nuotrauka: šilkinio kailio Jorkšyro terjeras',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center 20%',
  },
  {
    id: 'gallery-07',
    src: heroPoodleImg,
    alt: 'Iliustracinė detalė: iš arti matoma garbanoto kailio tekstūra ir šukuosenos forma',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: '50% 34%',
    imageClassName: 'scale-125 group-hover:scale-[1.31]',
  },
  {
    id: 'gallery-08',
    src: toolsImg,
    alt: 'Iliustracinė detalė: šepetys, žalvarinės šukos ir žirklės ant akmens paviršiaus',
    isIllustrative: true,
    aspectClass: 'aspect-[4/3]',
    objectPosition: '28% 78%',
    imageClassName: 'scale-125 group-hover:scale-[1.31]',
  },
];
