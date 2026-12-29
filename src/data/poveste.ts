// Textul complet de pe pagina „Despre surori”, împărțit în capitole.
import type { ImageMetadata } from 'astro';
import copii from '../assets/foto/copile-1.jpg';
import instrumente from '../assets/foto/familia-instrumente.jpg';
import copiiGard from '../assets/foto/copile-2.jpg';
import eleve from '../assets/foto/eleve.jpg';
import familia from '../assets/foto/familia-alb-negru.jpg';
import casaMare from '../assets/foto/casa-mare.jpg';
import fantana from '../assets/filme/cantece-fantana.jpg';
import alexCalancea from '../assets/foto/alex-calancea.jpg';

export interface Poza { foto: ImageMetadata; alt: string; explicatie?: string }

export interface Capitol {
  id: string;
  nume: string;
  titlu: string;
  /** Fotografiile se arată întregi. „lat” stă deasupra textului, „lateral” îl însoțește la derulare. */
  asezare: 'lat' | 'lateral';
  poze: Poza[];
  text: string[];
  citat?: { text: string; autor: string; foto?: ImageMetadata };
}

export const capitole: Capitol[] = [
  {
    id: 'satul',
    nume: 'Satul',
    titlu: 'Aripile satului',
    asezare: 'lateral',
    poze: [{ foto: copii, alt: 'Patru dintre surori în copilărie, fotografie veche' }, { foto: copiiGard, alt: 'Surorile mici, lângă gardul casei, fotografie veche' }],
    text: [
      'Surorile Osoianu își amintesc și astăzi cu drag clipele când mama le tăia din aceeași pâinică rotundă și mâncau toate la o masă. În special momentul când scotea pâinea din cuptor și o savurau împreună cu o mână de agude. Sunt momente care le emoționează până la lacrimi, ori de câte ori pășesc pragul casei părintești. Atunci când vin acasă, înainte de a intra pe poartă, le întâmpină răstignirea făcută de mama lor și gândul le zboară la părinți, acei îngeri păzitori care le dau aripi să meargă mai departe.',
      'Cele cinci fiice ale neamului s-au ținut mereu împreună și această impresie au lăsat-o inclusiv în rândul admiratorilor. Primele trei fete, Ileana, Iulia și Valentina, sunt născute la distanță de doi ani și patru luni. Romela și Maria au venit pe lume la distanță de trei ani. Toate au făcut școala de muzică din satul Horești, Fălești. Era o filială a școlii de muzică din raion. Ileana și Romela au studiat baianul, Iulia și Valentina acordeonul, Maria a studiat vioara. După ce au început să cânte la instrumente, ascultau programele muzicale de la Radio Iași și se acompaniau singure. Ieșeau la muchie și cântau, creându-le tuturor vecinilor o adevărată feerie.',
      'În 2010 artistele inaugurează în satul de baștină muzeul surorilor Osoianu, care este extrem de bogat și unde se păstrează obiectele familiei, instrumentele lor de altădată, un război de țesut, ținutele de mireasă și de mire ale părinților și multe alte unelte dobândite de la săteni. Le-a fost greu să se despartă de toată această zestre a copilăriei lor și s-au gândit că ar fi bine să nu se risipească.',
      'Surorile Osoianu au dus faima satului Horești în toată țara și în toată lumea, dar le place mereu să revină la acea muchie de unde au pornit în viață, unde auzeau clopotele de peste Prut. Acolo s-au bucurat de mici de tradiții, iar oaspeții care veneau în raionul Fălești erau aduși în vizită la Horești. În copilăria lor satul a fost plin cu lume. Oamenii erau prietenoși, gardurile erau împletite din nuiele, erau mici, încât săreai cu lejeritate peste pârleaz. Fetele, cum e obiceiul străbun, știau că înainte de sărbătorile mari de peste an gardurile trebuiau văruite, brâiele trase și în curte totul să fie aranjat, ca și în casă.',
      'În satul lor, localnicii au respectat dintotdeauna cu strictețe toate sărbătorile importante de peste an, evenimente care au mobilizat comunitatea. Toți gospodarii își primeneau curțile și acest spirit îi aduna împreună. De hramul satului, familia Osoianu își aștepta rudele în vizită și, chiar dacă erau mulți, toți aveau loc, astfel încât sărbătoarea dura până a doua zi. Bărbații purtau cămăși albe, de sărbătoare, iar copiii încălțau săndăluțe noi, ciorăpiori albi. Chiar dacă posibilități erau foarte puține, mama se străduia să le facă fiecăreia rochițe noi în fiecare an.',
      'Casa lor era cu fața spre România. Pe scaunul de la poartă se adunau în fiecare seară foarte mulți copii. O mahala era cât o clasă. Fiecare familie avea câte șase copii. Erau mulți și gălăgioși. Atunci, în acei ani ai copilăriei, surorile nu se gândeau că vor cânta vreodată folclor. Cântau cântece rusești, ucrainești, tot ce auzeau la radio. Visul lor a fost să cânte muzică de estradă, în pantaloni evazați, așa cum erau tendințele. Iată că astăzi surorile Osoianu cântă și cu trupe rock și putem spune că acel vis s-a materializat. Nu în zadar se spune: „Ai grijă ce-ți dorești, căci s-ar putea împlini”.',
    ],
  },
  {
    id: 'familia',
    nume: 'Familia',
    titlu: 'Note de familie',
    asezare: 'lat',
    poze: [{ foto: instrumente, alt: 'Fotografie înrămată cu surorile cântând la acordeon' }],
    text: [
      'Cuvântul care ar caracteriza cel mai bine relația dintre cele cinci surori este prietenie. Una sau două, de obicei, făceau în casă curat, altele două se duceau după frunze, pentru că mama creștea viermi de mătase. Dar dacă aveau de învățat, mama le scutea de lucru. Pe prim plan erau studiile, ocupația la instrumente. Cu toate acestea, nu erau leneșe. Cel mai interesant era când ele, cântând la instrumente, mai greșeau, iar mama, care n-avea studii muzicale, zicea: „Încă o dată cântă, că n-ai cântat corect”.',
      'Mama lor a avut un mare vis: de a se face dansatoare, balerină. Îi plăcea dansul, dar tata i-a spus că, mai întâi de toate, trebuie să se căsătorească și după asta va merge la balet. N-a fost să fie, pentru că de îndată au apărut grijile, au construit casa, au apărut copiii și și-a luat gândul de la marea ei pasiune. Tatăl fetelor a fost ales să facă școala de teologie la Iași. S-a urcat într-o căruță să meargă la Iași la școală, dar, pe drum, a sărit din căruță și a venit înapoi acasă. Băieții erau aleși după voce, aspect și ținută. El avea o voce foarte sonoră, se auzea de la marginea muchiei.',
      'Ceea ce țin minte surorile Osoianu este că părinții lor s-au împăcat de minune. Au fost un cuplu de admirat, purtându-și unul altuia un respect deosebit. Formula de adresare unul către altul era „mata”. Niciodată nu s-au adresat la persoana a doua. De altfel, și copiii interpretelor au moștenit această adresare față de mamele lor. Puterea exemplului este foarte mare, uneori valorează mai mult decât cuvintele. În anii copilăriei li se părea că părinții lor nu se ceartă niciodată, dar, cu siguranță, aveau și ei momentele lor de gâlceavă, doar că nu le făceau în văzul copiilor.',
      'Părinții le-au asigurat un climat foarte cald, dar și ele erau cuminți. Dacă venea cineva în vizită, fetele se jucau pe cuptor așa încât nu le mai auzea nimeni. Făceau și șotii, dar, când veneau oaspeți, ele nu se implicau în treburile lor. Jucării nu aveau, dar făceau păpușe din bucăți de stofă, pănușe. Le plăcea foarte mult cum le spunea mama poveștile! Vara cosea la mașină și ele o ascultau, dar, desigur, trebuia să facă și treburile prin gospodărie, asta era condiția.',
      'Surorile Osoianu au crescut cu programele Televiziunii Române. Era ceva ce făcea parte din ființa lor. De la ele de acasă se auzeau nunțile de peste Prut. Când erau mici, le povestea tătuca cum își încărca șarabanul cu harbuji și se ducea la Iași să-i vândă. Spun că au avut noroc de părinți, pentru că ei nu le-au făcut zestre, dar au investit în instrumente și în studiile muzicale. Au fost situații când trebuiau să vândă un bou ca să cumpere un acordeon, care costa 800 de ruble. Ileana cânta de mică cu acordeonul la nunți și cumătrii. Prima dată la televizor tot ea a apărut, mai întâi cu orchestra de la Fălești. Avea 14 ani.',
    ],
  },
  {
    id: 'drumul',
    nume: 'Drumul',
    titlu: 'Cântul drumului',
    asezare: 'lateral',
    poze: [{ foto: eleve, alt: 'Trei dintre surori, eleve, fotografie veche' }],
    text: [
      'Prima apariție în formulă de familie a fost la „Festivalul dinastiilor de familie”, organizat la Palatul Național de către Tudor Colac. Mama, tata, fratele cântau cu vocea și fetele cu instrumentele i-au acompaniat. Ileana era în clasa a 8-a și dorea să fie artistă. Se gândea în sinea ei că, dacă tata se va duce cu diplomele ei la Chișinău, va fi primită. Zis și făcut. Tata i-a luat diplomele și a fost la Filarmonică să-l caute pe Nicolae Sulac. Sigur că nu l-a mai găsit, dar cel puțin a încercat.',
      '„Noi cântăm folclorul în stare pură”, spun surorile Osoianu, este secretul care le recomandă în fața publicului. Din dorința de a scoate din anonimat dinastiile din întreaga republică, au inițiat Festivalul Național „La izvorul Osoiencelor”, un eveniment care o dată la doi ani ne scoate din cotidian și ne apropie de tradiții. Este un prilej de a stimula familiile în care se cântă să se pregătească și să vină în fața publicului. În vara anului 2023 s-a desfășurat cea de-a VI-a ediție a festivalului, care a avut loc chiar în fața casei părintești.',
      'Doritorii de a vizita Muzeul Osoiencelor din Horești, Fălești, vor avea ocazia să vadă și bojdeuca lui tătuca, făcută în doar o lună chiar de mâinile bunicului lor. Este o căsuță mică, cu poduri joase, dar de unde nu lipsește icoana din ungher și unde a contat mereu buna înțelegere între semeni. Din fotografiile de pe pereți zâmbesc mama, bunicii și străbunicul lor, rădăcinile care alimentează cu putere creatoare aceste cinci verigi ale neamului. Părinții Profira și Constantin iubeau mult cântecul. Drept dovadă sunt instrumentele care împânzeau, altădată, casa lor și care sunt păstrate cu sfințenie până astăzi. Au dat sfoară prin sat că există un muzeu al Osoiencelor și localnicii aduc și astăzi aici tot ce nu le mai folosește prin curte.',
      'Au plecat pe rând de acasă. Întâi a plecat Ileana, sora mai mare, și ea le-a făcut drum celorlalte. Ileana s-a înscris la studii la Colegiul de Muzică din Bălți, la baian. Valentina se trezea în fiecare dimineață și visa cu ochii deschiși să plece și ea la studii. O vedea pe Ileana că le aducea bomboane, avea fotografii frumoase, și visa și ea la ziua când o va urma. Valentina cu Iulia au venit și ele la Bălți, dar la Institutul Pedagogic, la Facultatea de muzică.',
      'Maria are o poveste interesantă: a studiat un an la Institutul de la Bălți, iar în acel an s-a fondat „Tălăncuța” și ea și-a dorit să activeze în ansamblu. Nu i-au eliberat actele înainte de absolvire, dar ea, oricum, a ales să abandoneze și să plece la Chișinău. A lucrat timp de un an și apoi a revenit la Institut. Tatei nu i-a plăcut decizia Mariei, pentru că nu putea înțelege cum poți lăsa studiile ca să cânți la „Tălăncuța”. Valentina lucra la Lipcani, acolo a avut îndreptare după facultate. A lucrat un an la Școala pedagogică din Lipcani și în al doilea an, când a vrut să se transfere la Chișinău, de asemenea, nu i s-a permis. A fost eliberată din serviciu în baza articolului că nu se prezenta la lucru.',
    ],
  },
  {
    id: 'talancuta',
    nume: 'Tălăncuța',
    titlu: 'Inima „Tălăncuței”',
    asezare: 'lateral',
    poze: [{ foto: familia, alt: 'Surorile Osoianu în ii, cu familia, fotografie alb-negru' }, { foto: fantana, alt: 'Cântărețe din „Tălăncuța” la fântână, în ii', explicatie: '„Tălăncuța” în „Cântece folclorice”, Telefilm-Chișinău, 1983' }],
    text: [
      'Surorile Osoianu din Horești sunt „inima Tălăncuței”, spunea Andrei Tamazlâcaru. Încă din perioada sovietică, ele au fost primele care au îndrăznit să aducă în scenă cântecele pascale și colindele, primele care au adus în fața publicului acest tezaur național.',
      'Au făcut niște sacrificii ca să ajungă la „Tălăncuța”, sacrificii pe care și le-au asumat cu toată responsabilitatea și curajul. La început ele au riscat mult, pentru că la Chișinău nu aveau nimic: nici locuri de muncă, nici locuri de trai. Au trăit la gazdă și le-a fost foarte dificil. Au avut noroc de Tamara Ciobanu, care le-a oferit recomandări și au fost primite la lucru. Au început să activeze la niște studiouri muzicale prin școli, care aparțineau Uniunii Muzicienilor. Altfel, nu le-ar fi primit nimeni la muncă, pentru că nu aveau viză de reședință. Primeau câte 47 de ruble, 25 le dădeau pe chirie, iar cu restul banilor încercau să supraviețuiască. Nu le place să-și amintească de acea perioadă, pentru că a fost foarte grea, dar rămâne amintirea spectacolelor și înregistrărilor.',
      'Întâlnirea Ilenei Osoianu cu Andrei Tamazlâcaru a fost momentul care a declanșat toate aceste mișcări ale tuturor surorilor, dar și formarea „Tălăncuței”, ea fiind una dintre primele soliste. În 1980 Ileana a făcut cunoștință cu domnul Andrei în ograda Institutului de Arte. Ea cânta la orchestra „Mărțișor”, acolo unde l-a întâlnit pe Ion, viitorul ei soț, fratele lui Andrei Tamazlâcaru. Ea cânta la baian și cu vocea și Ion l-a rugat pe domnul Andrei să o asculte. Primul cântec pe care i l-a dat Andrei Tamazlâcaru spre studiere a fost „Doina ciobanului”.',
      'I-a spus s-o asculte, s-o învețe și, între timp, să mai găsească niște fete de la Institutul de Arte. A găsit câteva fete de la dirijat coral, au fost la câteva lecții și aici s-au oprit, pentru că nu au înțeles ce se cere de la ele. După ce Ileana a învățat „Doina ciobanului”, domnul Andrei i-a propus „Miorița”, „Ciobănelul”, niște cântece vechi, și ea i-a spus atunci că are niște surori care cântă. Astfel le-a adunat împreună și le-a reușit să se mențină. Practic, de la surorile Osoianu a pornit acest fenomen numit astăzi „Tălăncuța”.',
      'Mergeau în fiecare seară la Ileana la Institut, erau clasele mari, libere, și le era drag să facă repetiții. Seara coborau pe strada Pușkin, copacii înverziți, erau tinere, fără griji, mergeau la Tamazlâcaru și-i cântau ce au învățat, iar el le dădea sfaturi. Niciodată însă n-a spus că nu fac bine ce fac, le îndemna pe alocuri să mai schimbe, le propunea diferite variante. Sau le dădea un cântec să-l asculte cum cântă informatorul și să-l interpreteze cum consideră ele. La final, după ce le asculta, zicea: „Voi vrăjiți aceste cântece, nu știu ce le faceți”.',
      'Primele concerte cu „Tălăncuța” au fost la Uniunea Scriitorilor. În fiecare zi de joi se făcea cenaclu. Nu era program unde surorile Osoianu să nu fie implicate. Apoi au început a veni și ceilalți membri ai „Tălăncuței”. Repetițiile se făceau separat, asta era tactica de lucru a lui Andrei Tamazlâcaru. Era gata să le asculte la Uniunea Muzicienilor oricând aveau nevoie de un sfat. Dar, după cum spunea el, cele mai bune repetiții erau spectacolele în scenă.',
      'Înregistrările le făceau la Studioul de la Moldova 1. Se imprima live, în regim de spectacol. Cântau un cântec a cappella de 6 minute și trebuia să se mențină în tonalitate. Repetițiile le-au ajutat foarte mult pe cele cinci surori. În fiecare zi repetau. Atâtea costume au cărat. Ele erau nucleul „Tălăncuței”, dar băieții se schimbau și nu știau ce băiat va veni la concert. Astfel, ele luau de la Institutul de Arte costumele în genți mari și le aduceau băieților.',
    ],
    citat: {
      text: 'Ne amintim de unul dintre primele spectacole la Teatrul Verde, acolo unde am cântat niște invocări de primăvară cu textul „Cocostârcul”, care era așa: „Cocostârc stârc, n-ai văzut pe mama-n târg? Am văzut-o la Galați, mânca pâine cu cârnaț”. Dar, fiindcă era încă regimul sovietic, domnul Tamazlâcaru a avut probleme mari din cauza acestor versuri. Ne-au dat afară de pe scenă, pentru că nu înțelegeau ce este cu această promovare a românismului. Am cântat colindul „La poartă la Ștefan Vodă” și, de asemenea, au fost mari probleme. Dar să știți că noi nu ne dădeam seama, am trecut mai ușor peste aceste impedimente.',
      autor: 'Surorile Osoianu',
    },
  },
  {
    id: 'astazi',
    nume: 'Astăzi',
    titlu: 'Folclorul, mai departe',
    asezare: 'lat',
    poze: [{ foto: casaMare, alt: 'Surorile Osoianu astăzi, în fața scoarței din casa mare' }],
    text: [
      'Cu entuziasmul de altădată s-au menținut până astăzi. Dacă ai responsabilitatea aceasta în sânge, nu te mai schimbă nimeni, spun surorile Osoianu. În anul 1984 a fost pus începutul unei mișcări folclorice pentru reevaluarea tradițiilor și a obiceiurilor strămoșești. Studioul folcloric „Iedera” a promovat și continuă să promoveze valoarea și autenticitatea folclorului românesc atât în Republica Moldova, cât și peste hotarele ei.',
      'Surorile Osoianu, cele care și-au pus mari speranțe în crearea acestui studio, și-au dedicat anii copiilor, care învață poezia și cântecul popular cu multă inspirație. Rodul acestei munci neîntrerupte se oglindește în cunoașterea unui amplu repertoriu folcloric, care cuprinde cântece de jucat copilul, colinde, cântece păstorești, plugușoare, cântece pascale, doine și cântece de glumă. Spun că este bine pentru că au avut ocupație cu grupele de copii, dar vocile lor au avut de suferit, le-au exploatat la maxim.',
      'În ultimii ani, surorile Osoianu sunt solicitate tot mai mult în diverse fuziuni muzicale, proiecte cu formații rock, pop, astfel muzica lor ajunge și la un alt gen de public, unul tânăr. Nu și-au putut imagina vreodată că va veni timpul în care folclorul autentic pe care l-au promovat dintotdeauna cu multă sfințenie va fi solicitat de Loredana Groza, „Zdob și Zdub”, „Subcarpații”, „Play Station”, „Alex Calancea Band”, „Ethno Republic”. Prima dată, când le-a sunat Loredana, au crezut că este o farsă și, până în final, au avut trei spectacole la Sala Palatului din București. Vocile lor au colorit diferit, dar, împreună, se potrivesc. În scenă își fac apariția într-o anumită ordine, pe care se străduiesc s-o păstreze.',
      'Surorile Osoianu obișnuiesc să lucreze cu textele din culegerile de folclor, ceea ce tinerii de astăzi nu prea fac. Valentina este cea care găsește frumusețea acestor cântece. Este o carte, „Culegeri de folclor din Basarabia”, pe care toți studenții de la Academia de Arte o cunosc. După ce le cântă însă surorile, toți le întreabă de unde le-au găsit și, când le arată cartea, rămân uimiți. Trebuie să știi să citești printre rânduri și să ai intuiția unui cântec bun.',
      'Aceasta le definește pe cele cinci voci surori ale neamului nostru: Ileana, Iulia, Valentina, Romela și Maria Osoianu, care s-au ținut de cântecul tradițional și, poate, n-au obținut mari câștiguri materiale, dar, spiritual, au rămas într-o aură a frumosului, a duhului neamului.',
    ],
    citat: {
      text: 'Mie îmi place forma folclorică mai arhaică, așa cum o interpretează Surorile Osoianu. Ele au o istorie importantă de fuziuni muzicale în spate și din acest motiv eu mi-am dorit cu ele nu doar o melodie, dar un album care să aibă un fir roșu, să ilustrăm prin muzică o viață de om. Cei din generația tânără care abia le descoperă sunt uimiți și în mod sigur acest nume va fi povestit încă mulți ani înainte.',
      autor: 'Alex Calancea',
      foto: alexCalancea,
    },
  },
];
