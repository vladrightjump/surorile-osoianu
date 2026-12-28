// Modelele cusute pentru filme, punct cu punct, ca pe o pânză.
// R teracotă, G șofran, K contur, N nisip, punct = pânză goală.
export type Parte = { nume: string; x: number; y: number; puncte: string[] };
export type Model = { lat: number; inalt: number; parti: Parte[] };

/** Desenul se scrie pe jumătate; ultima coloană este axa. */
const oglinda = (jumatate: string[]) => jumatate.map((r) => r + [...r.slice(0, -1)].reverse().join(''));

const talanca: Model = {
  lat: 27, inalt: 28,
  parti: [
    { nume: 'limba', x: 0, y: 23, puncte: oglinda([
      '............KG',
      '...........KGG',
      '...........KGG',
      '............KK',
    ]) },
    { nume: 'clopot', x: 0, y: 0, puncte: oglinda([
      '...........KKK',
      '..........KK..',
      '..........K...',
      '..........KK..',
      '.........KKKKK',
      '.......KKRRRRR',
      '......KRRRRRRR',
      '.....KRRRRRRRG',
      '.....KRRRRRRGG',
      '.....KRRGRRGGR',
      '.....KRGGRGGRR',
      '.....KRRGRRGGR',
      '....KRRRRRRRGG',
      '....KRRRRRRRRG',
      '....KRRRRRRRRR',
      '....KGGGGGGGGG',
      '...KRKRKRKRKRK',
      '...KGGGGGGGGGG',
      '..KRRRRRRRRRRR',
      '.KRRGRRRGRRRGR',
      '.KRGGGRGGGRGGG',
      'KRRRGRRRGRRRGR',
      'KKKKKKKKKKKKKK',
    ]) },
  ],
};

const clopotel = oglinda([
  '...KK',
  '...K.',
  '..KKK',
  '.KRRR',
  '.KRRG',
  '.KRGG',
  '.KRRG',
  '.KRRR',
  'KGGGG',
  'KRRRR',
  'KKKKK',
  '...KG',
  '...KK',
]);
const talancute: Model = {
  lat: 31, inalt: 26,
  parti: [
    { nume: 'stanga', x: 0, y: 7, puncte: clopotel },
    { nume: 'dreapta', x: 22, y: 7, puncte: clopotel },
    { nume: 'mijloc', x: 11, y: 11, puncte: clopotel },
    { nume: 'curea', x: 0, y: 2, puncte: oglinda([
      'KKKK............',
      'KRRKKKK.........',
      'KGRRRRKKKK......',
      'KRRGGRRRRKKKKKKK',
      '.KKRRRGGRRRRRRRR',
      '...KKKRRRGGRRGGR',
      '......KKKRRRRRRR',
      '.........KKKKKKK',
    ]) },
  ],
};

const banut = oglinda([
  '..KK',
  '.KGG',
  'KGGG',
  'KGGR',
  'KGGG',
  '.KGG',
  '..KK',
]);
const salba: Model = {
  lat: 31, inalt: 27,
  parti: [
    { nume: 'sirag', x: 0, y: 0, puncte: oglinda([
      '.RR.............',
      '.RR.............',
      '..KK............',
      '..RR............',
      '..RR............',
      '...KK...........',
      '...RR...........',
      '....RRK.........',
      '......RRK.......',
      '.......RRRK.....',
      '.........RRKRRKR',
      '...........KRRKR',
    ]) },
    { nume: 'banut b1', x: 0, y: 8, puncte: banut },
    { nume: 'banut b5', x: 24, y: 8, puncte: banut },
    { nume: 'banut b2', x: 6, y: 13, puncte: banut },
    { nume: 'banut b4', x: 18, y: 13, puncte: banut },
    { nume: 'banut b3', x: 12, y: 15, puncte: banut },
  ],
};

// Steaua cu opt colțuri, motiv vechi de pe ii și steaua colindătorilor.
const stea = Array.from({ length: 21 }, (_, y) => Array.from({ length: 21 }, (_, x) => {
  const a = Math.abs(x - 10), b = Math.abs(y - 10);
  const mare = Math.max(a, b), mic = Math.min(a, b), d = mare - mic;
  if (mare === 0) return 'G';
  if (mic === 0 || d === 0) return mare < 2 ? 'G' : '.';
  if (mic > 5 || d > 5) return '.';
  if (mic === 5 || d === 5) return 'K';
  return mic >= 2 && mic <= 3 && d >= 2 && d <= 3 ? 'G' : 'R';
}).join(''));
const panza = ['KNNNK', 'KNNNK', 'KNNNK', 'KNNNK', 'KRNRK', 'KNRNK', 'KRNRK', 'KNNNK', 'KRRRK', 'KGRGK', 'G.G.G'];
const steaua: Model = {
  lat: 21, inalt: 30,
  parti: [
    { nume: 'panza p1', x: 4, y: 18, puncte: panza },
    { nume: 'panza p2', x: 12, y: 18, puncte: panza },
    { nume: 'raze', x: 0, y: 0, puncte: stea },
  ],
};

export const cusaturi = { talanca, talancute, salba, steaua };
export type Cusatura = keyof typeof cusaturi;
