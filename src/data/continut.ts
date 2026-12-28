// Tot conținutul paginii stă aici: schimbi un text sau un link într-un singur loc.
import filmFantana from '../assets/filme/cantece-fantana.jpg';
import filmPalarii from '../assets/filme/talancute-codru.jpg';
import filmSurori from '../assets/filme/cantece-surori.jpg';
import filmPodet from '../assets/filme/cantece-podet.jpg';
import type { ImageMetadata } from 'astro';
import ileana from '../assets/surori/ileana.jpg';
import iulia from '../assets/surori/iulia.jpg';
import valentina from '../assets/surori/valentina.jpg';
import romela from '../assets/surori/romela.jpg';
import maria from '../assets/surori/maria.jpg';
import colinde from '../assets/albume/album-colinde-din-transnistria.jpg';
import cineva from '../assets/albume/album-de-s-ar-gasi.jpg';
import busuioc from '../assets/albume/album-busuioc.jpg';
import lupii from '../assets/albume/album-lupii.jpg';
import doamne from '../assets/albume/album-doamne-strigat-am.jpg';
import videoLupii from '../assets/video/video-lupii.jpg';
import videoPortita from '../assets/video/video-portita.jpg';
import videoNouras from '../assets/video/video-nouras.jpg';
import videoPaparuda from '../assets/video/video-paparuda.jpg';
import capita from '../assets/foto/capita-de-fan.jpg';
import muchia from '../assets/foto/muchia.jpg';
import casaMare from '../assets/foto/casa-mare.jpg';
import poarta from '../assets/foto/poarta.jpg';
import cerdac from '../assets/foto/cerdac.jpg';
import deal from '../assets/foto/deal.jpg';
import presaFainSimplu from '../assets/presa/presa-fain-simplu.jpg';
import presaObservator from '../assets/presa/presa-observator.jpg';
import presaRadioChisinau from '../assets/presa/presa-radio-chisinau.jpg';
import presaSearaPerfecta from '../assets/presa/presa-seara-perfecta.jpg';
import presaPerfecte from '../assets/presa/presa-perfecte.jpg';
import presaVipMagazin from '../assets/foto/familia-alb-negru.jpg';

export const surori = [
  { id: 'ileana', nume: 'Ileana', instrument: 'baian', zi: '7 mai', citat: '„Folclorul este oglinda sufletului unui popor, în care se reflectă cele mai profunde trăiri și tradiții.”', foto: ileana, x: 52 },
  { id: 'iulia', nume: 'Iulia', instrument: 'acordeon', zi: '7 octombrie', citat: '„Muzica populară nu este doar un gen muzical, ci o călătorie în timp și spațiu, prin care ne reconectăm cu rădăcinile noastre.”', foto: iulia, x: 56 },
  { id: 'valentina', nume: 'Valentina', instrument: 'acordeon', zi: '4 octombrie', citat: '„Prin fiecare notă de muzică populară, se aud ecourile istoriei și ale vieților celor care au trăit-o cu pasiune.”', foto: valentina, x: 54 },
  { id: 'romela', nume: 'Romela', instrument: 'baian', zi: '15 martie', citat: '„Folclorul este păstrătorul amintirilor comunității, un fir invizibil care leagă generațiile.”', foto: romela, x: 55 },
  { id: 'maria', nume: 'Maria', instrument: 'vioară', zi: '20 septembrie', citat: '„A cânta muzică populară este a păstra vie flacăra tradițiilor, care altfel ar risca să se stingă în uitare.”', foto: maria, x: 48 },
];

export const albume = [
  { titlu: 'Colinde din Transnistria', coperta: colinde, spotify: 'https://open.spotify.com/album/2ZFwJeRVWVpZABDBGMJXpP', apple: 'https://music.apple.com/us/album/colinde-din-transnistria/1709167094' },
  { titlu: 'De s-ar găsi cineva', coperta: cineva, spotify: 'https://open.spotify.com/album/0g7mNDWwfs9ysA48TL21nq', apple: 'https://music.apple.com/us/album/de-s-ar-gasi-cineva/1560081877' },
  { titlu: 'Busuioc, floare catata', coperta: busuioc, spotify: 'https://open.spotify.com/album/5tWDZVZ4bSYVjX9SpII0uM', apple: 'https://music.apple.com/us/album/busuioc-floare-catata/1594262572' },
  { titlu: 'Lupii lui Calancea & Surorile Osoianu', coperta: lupii, spotify: 'https://open.spotify.com/album/0mH4kuUHjbc3c8gS4jQf8w', apple: 'https://music.apple.com/us/album/lupii-lui-calancea-surorile-osoianu/1654477000' },
  { titlu: 'Doamne, strigat-am către Tine', coperta: doamne, spotify: 'https://open.spotify.com/album/4jCDCh7C4SdSjLoYRXzwIX', apple: 'https://music.apple.com/us/album/doamne-strigat-am-catre-tine/1726964457' },
];

// `start` este secunda de la care pornește previzualizarea.
export const clipuri = [
  { titlu: 'La portiță, la Gheorghița, cu Lupii lui Calancea', id: 'W24dxzhkjO8', poster: videoLupii, start: 40 },
  { titlu: 'La portiță, la Gheorghiță', id: 'O2M8Zlvf5VA', poster: videoPortita, start: 40 },
  { titlu: 'Trece-un nouraș pe sus', id: 'S9NUtr8aOvU', poster: videoNouras, start: 40 },
  { titlu: 'Paparuda', id: 'M7USfMuDwZI', poster: videoPaparuda, start: 40 },
];

export const galerie = [
  { foto: capita, alt: 'Surorile lângă căpița de fân' },
  { foto: muchia, alt: 'Surorile pe deal, toamna' },
  { foto: casaMare, alt: 'Surorile în fața scoarței din casă' },
  { foto: poarta, alt: 'Surorile în fața casei cu obloane albastre' },
  { foto: cerdac, alt: 'Surorile pe treptele cerdacului' },
  { foto: deal, alt: 'Surorile pe deal, vara' },
];

export type FelAparitie = 'podcast' | 'tv' | 'radio' | 'articol';

export const aparitii: { sursa: string; titlu: string; fel: FelAparitie; link: string; foto: ImageMetadata }[] = [
  { sursa: 'Fain & Simplu cu Mihai Morar', titlu: 'Drama Surorilor Osoianu. Cinci îngeri păzitori pentru fratele mai mic.', fel: 'podcast', link: 'https://www.youtube.com/watch?v=B2mOy3z2mJg', foto: presaFainSimplu },
  { sursa: 'Observator News', titlu: 'Surorile Osoianu, „cinci voci gemene” care duc mai departe autenticitatea folclorului', fel: 'tv', link: 'https://observatornews.ro/invitatii-observator-1214/surorile-osoianu-cinci-voci-gemene-care-duc-mai-departe-autenticitatea-folclorului-442880.html', foto: presaObservator },
  { sursa: 'Radio Chișinău', titlu: 'Dor de izvor. Surorile Osoianu: „Noi cântăm folclorul în stare pură”', fel: 'radio', link: 'https://radiochisinau.md/dor-de-izvor-surorile-osoianu--noi-cantam-folclorul-in-stare-pura---105041.html', foto: presaRadioChisinau },
  { sursa: 'O Seară Perfectă', titlu: 'Surorile Osoianu, mereu împreună: „Noi locuim toate la o scară, ne întâlnim în toată ziua.”', fel: 'tv', link: 'https://osearaperfecta.protv.md/video/surorile-osoianu-mereu-impreuna-noi-locuim-toate-la-o-scara-ne---2487690.html', foto: presaSearaPerfecta },
  { sursa: 'Perfecte.md', titlu: 'Toate drumurile duc la Horești. Vezi cum arată muzeul interpretelor din satul lor natal', fel: 'articol', link: 'https://perfecte.md/lifestyle/surorile-osoianu-toate-drumurile-duc-la-horesti-vezi-cum-arata-muzeul-interpretelor-din-satul-lor-natal-noi-suntem-tare-mandre-si-bucuroase-ca-avem-cu-ce-ne-lauda-video---2657485.html', foto: presaPerfecte },
  { sursa: 'VIP Magazin', titlu: '„Mama cocea pe vatră colăcei și Crăciunei”. Generații în povești de Crăciun', fel: 'articol', link: 'https://vipmagazin.md/surorile-osoianumama-cocea-pe-vatra-colacei-si-craciunei-generatii-in-povesti-de-craciun/', foto: presaVipMagazin },
];

// „imagine” spune de unde vine cadrul. Doar pentru filmul lui Anatol Codru s-au găsit imagini chiar din film
// (Agenția Națională a Arhivelor); celelalte sunt din „Cântece folclorice”, Telefilm-Chișinău, 1983.
const din1983 = 'Imagine: „Cântece folclorice”, 1983';
export const filme: { an: string; titlu: string; detaliu: string; foto: ImageMetadata; alt: string; imagine: string }[] = [
  { an: '1984', titlu: 'Tălăncuța', detaliu: 'regia Constantin Croitoru', foto: filmFantana, alt: 'Cântărețe din „Tălăncuța” la fântână, în ii', imagine: din1983 },
  { an: '1986', titlu: 'Tălăncuțe', detaliu: 'film muzical, regia Anatol Codru', foto: filmPalarii, alt: 'Două dintre surori cântând, cu pălării de paie', imagine: 'Imagine din film' },
  { an: '1986', titlu: 'Salbe, salbe', detaliu: 'film muzical, regia Vladimir Plămădeală', foto: filmSurori, alt: 'Cântărețe din „Tălăncuța” la un cântec de leagăn', imagine: din1983 },
  { an: '1990', titlu: 'Lerui ler, pânzele dalbe', detaliu: 'regia Tudor Tătar', foto: filmPodet, alt: 'Cântărețe din „Tălăncuța” pe un podeț de lemn, lângă o mamă cu copilul în brațe', imagine: din1983 },
];

export const carti = [
  { titlu: 'Rămurele – nemurele', detaliu: 'editura Lumina, Chișinău, 1991 și 1994' },
  { titlu: 'Spicuța', detaliu: 'editura Prut Internațional, 1998' },
  { titlu: 'Streașina cu rândunici', detaliu: 'editura Lumina, 1999' },
  { titlu: 'La strunguța bradului', detaliu: 'Tipografia Centrală, 2000' },
  { titlu: 'Floarea de pe grui', detaliu: 'tipografia Reclama, 2004' },
  { titlu: 'Popasuri instrumentale', detaliu: 'Anul și editura urmează să fie completate' },
];

export const retele = [
  { nume: 'Facebook', icon: 'facebook-logo', link: 'https://www.facebook.com/SurorileOsoianu/' },
  { nume: 'Instagram', icon: 'instagram-logo', link: 'https://www.instagram.com/surorileosoianu/' },
  { nume: 'YouTube', icon: 'youtube-logo', link: 'https://www.youtube.com/@SurorileOsoianuOfficial' },
] as const;

export const contact = {
  email: 'simplikesound@gmail.com',
  telefoane: [
    { tara: 'Moldova', numar: '+373 693 54 635', tel: '+37369354635' },
    { tara: 'România', numar: '+40 748 972 440', tel: '+40748972440' },
  ],
};
