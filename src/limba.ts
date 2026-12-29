// Româna este limba de bază, la „/”. Engleza are aceleași pagini, la „/en/”.
export const limbi = { ro: 'Română', en: 'English' };
export type Limba = keyof typeof limbi;

/** Un text scris în ambele limbi. */
export type Text = Record<Limba, string>;

/** Limba paginii, citită din adresă. */
export const limbaDin = (url: URL): Limba => (/^\/en(\/|$)/.test(url.pathname) ? 'en' : 'ro');

/** Adresa fără limbă: „/en/poveste/” devine „/poveste/”. */
export const paginaDin = (url: URL) => url.pathname.replace(/^\/en(?=\/|$)/, '') || '/';

/** Adresa unei pagini într-o limbă: cale('en', '/poveste') este „/en/poveste”. */
export const cale = (limba: Limba, pagina: string) => (limba === 'ro' ? pagina : `/${limba}${pagina}`);
