// Tot conținutul paginii stă aici: schimbi un text sau un link într-un singur loc.
// Textele care se traduc au două variante, { ro, en }. Titlurile de albume, cântece, filme și cărți rămân în română.
import filmFantana from '../assets/filme/cantece-fantana.jpg';
import filmPalarii from '../assets/filme/talancute-codru.jpg';
import filmSurori from '../assets/filme/cantece-surori.jpg';
import filmPodet from '../assets/filme/cantece-podet.jpg';
import type { ImageMetadata } from 'astro';
import type { Text } from '../limba';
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
  { id: 'ileana', nume: 'Ileana', instrument: { ro: 'baian', en: 'bayan' }, zi: { ro: '7 mai', en: '7 May' }, citat: { ro: '„Folclorul este oglinda sufletului unui popor, în care se reflectă cele mai profunde trăiri și tradiții.”', en: '“Folklore is the mirror of a people’s soul, reflecting its deepest feelings and traditions.”' }, foto: ileana, x: 52 },
  { id: 'iulia', nume: 'Iulia', instrument: { ro: 'acordeon', en: 'accordion' }, zi: { ro: '7 octombrie', en: '7 October' }, citat: { ro: '„Muzica populară nu este doar un gen muzical, ci o călătorie în timp și spațiu, prin care ne reconectăm cu rădăcinile noastre.”', en: '“Folk music is not just a genre of music, but a journey through time and space that reconnects us with our roots.”' }, foto: iulia, x: 56 },
  { id: 'valentina', nume: 'Valentina', instrument: { ro: 'acordeon', en: 'accordion' }, zi: { ro: '4 octombrie', en: '4 October' }, citat: { ro: '„Prin fiecare notă de muzică populară, se aud ecourile istoriei și ale vieților celor care au trăit-o cu pasiune.”', en: '“In every note of folk music you can hear the echoes of history and of the lives of those who lived it with passion.”' }, foto: valentina, x: 54 },
  { id: 'romela', nume: 'Romela', instrument: { ro: 'baian', en: 'bayan' }, zi: { ro: '15 martie', en: '15 March' }, citat: { ro: '„Folclorul este păstrătorul amintirilor comunității, un fir invizibil care leagă generațiile.”', en: '“Folklore is the keeper of a community’s memories, an invisible thread that ties the generations together.”' }, foto: romela, x: 55 },
  { id: 'maria', nume: 'Maria', instrument: { ro: 'vioară', en: 'violin' }, zi: { ro: '20 septembrie', en: '20 September' }, citat: { ro: '„A cânta muzică populară este a păstra vie flacăra tradițiilor, care altfel ar risca să se stingă în uitare.”', en: '“To sing folk music is to keep alive the flame of traditions that might otherwise go out and be forgotten.”' }, foto: maria, x: 48 },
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
  { foto: capita, alt: { ro: 'Surorile lângă căpița de fân', en: 'The sisters beside the haystack' } },
  { foto: muchia, alt: { ro: 'Surorile pe deal, toamna', en: 'The sisters on the hill in autumn' } },
  { foto: casaMare, alt: { ro: 'Surorile în fața scoarței din casă', en: 'The sisters in front of the woven rug in the house' } },
  { foto: poarta, alt: { ro: 'Surorile în fața casei cu obloane albastre', en: 'The sisters in front of the house with blue shutters' } },
  { foto: cerdac, alt: { ro: 'Surorile pe treptele cerdacului', en: 'The sisters on the porch steps' } },
  { foto: deal, alt: { ro: 'Surorile pe deal, vara', en: 'The sisters on the hill in summer' } },
];

export type FelAparitie = 'podcast' | 'tv' | 'radio' | 'articol';

export const aparitii: { sursa: string; titlu: Text; fel: FelAparitie; link: string; foto: ImageMetadata }[] = [
  { sursa: 'Fain & Simplu cu Mihai Morar', titlu: { ro: 'Drama Surorilor Osoianu. Cinci îngeri păzitori pentru fratele mai mic.', en: 'The drama of the Osoianu Sisters. Five guardian angels for their younger brother.' }, fel: 'podcast', link: 'https://www.youtube.com/watch?v=B2mOy3z2mJg', foto: presaFainSimplu },
  { sursa: 'Observator News', titlu: { ro: 'Surorile Osoianu, „cinci voci gemene” care duc mai departe autenticitatea folclorului', en: 'The Osoianu Sisters, “five twin voices” carrying authentic folklore forward' }, fel: 'tv', link: 'https://observatornews.ro/invitatii-observator-1214/surorile-osoianu-cinci-voci-gemene-care-duc-mai-departe-autenticitatea-folclorului-442880.html', foto: presaObservator },
  { sursa: 'Radio Chișinău', titlu: { ro: 'Dor de izvor. Surorile Osoianu: „Noi cântăm folclorul în stare pură”', en: 'Dor de izvor. The Osoianu Sisters: “We sing folklore in its pure form”' }, fel: 'radio', link: 'https://radiochisinau.md/dor-de-izvor-surorile-osoianu--noi-cantam-folclorul-in-stare-pura---105041.html', foto: presaRadioChisinau },
  { sursa: 'O Seară Perfectă', titlu: { ro: 'Surorile Osoianu, mereu împreună: „Noi locuim toate la o scară, ne întâlnim în toată ziua.”', en: 'The Osoianu Sisters, always together: “We all live on the same stairwell and see each other every day.”' }, fel: 'tv', link: 'https://osearaperfecta.protv.md/video/surorile-osoianu-mereu-impreuna-noi-locuim-toate-la-o-scara-ne---2487690.html', foto: presaSearaPerfecta },
  { sursa: 'Perfecte.md', titlu: { ro: 'Toate drumurile duc la Horești. Vezi cum arată muzeul interpretelor din satul lor natal', en: 'All roads lead to Horești. See what the singers’ museum in their home village looks like' }, fel: 'articol', link: 'https://perfecte.md/lifestyle/surorile-osoianu-toate-drumurile-duc-la-horesti-vezi-cum-arata-muzeul-interpretelor-din-satul-lor-natal-noi-suntem-tare-mandre-si-bucuroase-ca-avem-cu-ce-ne-lauda-video---2657485.html', foto: presaPerfecte },
  { sursa: 'VIP Magazin', titlu: { ro: '„Mama cocea pe vatră colăcei și Crăciunei”. Generații în povești de Crăciun', en: '“Mother baked little braided loaves and Christmas breads on the hearth.” Generations in Christmas stories' }, fel: 'articol', link: 'https://vipmagazin.md/surorile-osoianumama-cocea-pe-vatra-colacei-si-craciunei-generatii-in-povesti-de-craciun/', foto: presaVipMagazin },
];

// „imagine” spune de unde vine cadrul. Doar pentru filmul lui Anatol Codru s-au găsit imagini chiar din film
// (Agenția Națională a Arhivelor); celelalte sunt din „Cântece folclorice”, Telefilm-Chișinău, 1983.
const din1983 = { ro: 'Imagine: „Cântece folclorice”, 1983', en: 'Image: “Cântece folclorice”, 1983' };
export const filme: { an: string; titlu: string; detaliu: Text; foto: ImageMetadata; alt: Text; imagine: Text }[] = [
  { an: '1984', titlu: 'Tălăncuța', detaliu: { ro: 'regia Constantin Croitoru', en: 'directed by Constantin Croitoru' }, foto: filmFantana, alt: { ro: 'Cântărețe din „Tălăncuța” la fântână, în ii', en: 'Singers from “Tălăncuța” at a well, in embroidered blouses' }, imagine: din1983 },
  { an: '1986', titlu: 'Tălăncuțe', detaliu: { ro: 'film muzical, regia Anatol Codru', en: 'musical film, directed by Anatol Codru' }, foto: filmPalarii, alt: { ro: 'Două dintre surori cântând, cu pălării de paie', en: 'Two of the sisters singing, in straw hats' }, imagine: { ro: 'Imagine din film', en: 'Still from the film' } },
  { an: '1986', titlu: 'Salbe, salbe', detaliu: { ro: 'film muzical, regia Vladimir Plămădeală', en: 'musical film, directed by Vladimir Plămădeală' }, foto: filmSurori, alt: { ro: 'Cântărețe din „Tălăncuța” la un cântec de leagăn', en: 'Singers from “Tălăncuța” performing a lullaby' }, imagine: din1983 },
  { an: '1990', titlu: 'Lerui ler, pânzele dalbe', detaliu: { ro: 'regia Tudor Tătar', en: 'directed by Tudor Tătar' }, foto: filmPodet, alt: { ro: 'Cântărețe din „Tălăncuța” pe un podeț de lemn, lângă o mamă cu copilul în brațe', en: 'Singers from “Tălăncuța” on a small wooden footbridge, beside a mother with a child in her arms' }, imagine: din1983 },
];

export const carti = [
  { titlu: 'Rămurele – nemurele', detaliu: { ro: 'editura Lumina, Chișinău, 1991 și 1994', en: 'published by Lumina, Chișinău, 1991 and 1994' } },
  { titlu: 'Spicuța', detaliu: { ro: 'editura Prut Internațional, 1998', en: 'published by Prut Internațional, 1998' } },
  { titlu: 'Streașina cu rândunici', detaliu: { ro: 'editura Lumina, 1999', en: 'published by Lumina, 1999' } },
  { titlu: 'La strunguța bradului', detaliu: { ro: 'Tipografia Centrală, 2000', en: 'printed by Tipografia Centrală, 2000' } },
  { titlu: 'Floarea de pe grui', detaliu: { ro: 'tipografia Reclama, 2004', en: 'printed by Reclama, 2004' } },
  { titlu: 'Popasuri instrumentale', detaliu: { ro: 'Anul și editura urmează să fie completate', en: 'Year and publisher to be added' } },
];

export const retele = [
  { nume: 'Facebook', icon: 'facebook-logo', link: 'https://www.facebook.com/SurorileOsoianu/' },
  { nume: 'Instagram', icon: 'instagram-logo', link: 'https://www.instagram.com/surorileosoianu/' },
  { nume: 'YouTube', icon: 'youtube-logo', link: 'https://www.youtube.com/@SurorileOsoianuOfficial' },
] as const;

export const contact = {
  email: 'simplikesound@gmail.com',
  telefoane: [
    { tara: { ro: 'Moldova', en: 'Moldova' }, numar: '+373 693 54 635', tel: '+37369354635' },
    { tara: { ro: 'România', en: 'Romania' }, numar: '+40 748 972 440', tel: '+40748972440' },
  ],
};
