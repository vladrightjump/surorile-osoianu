import { cuMouse } from './miscare';

/**
 * Un grup în care un singur element este ales. Se alege cu clic sau din tastatură,
 * iar cu mouse-ul și prin simpla trecere pe deasupra (după o scurtă pauză, ca să nu
 * se schimbe totul când doar treci prin zonă).
 */
export function alege(elemente: HTMLElement[], atribut: string, laAlegere?: (i: number) => void, pauza = 130, permiteTrecerea = () => true) {
  let ales = elemente.findIndex((e) => e.getAttribute(atribut) === 'true');
  let asteapta = 0;
  const pune = (i: number) => {
    if (i === ales) return;
    ales = i;
    elemente.forEach((e, j) => e.setAttribute(atribut, String(j === i)));
    laAlegere?.(i);
  };
  elemente.forEach((e, i) => {
    e.addEventListener('click', () => pune(i));
    e.addEventListener('pointerenter', () => {
      if (!cuMouse.matches || !permiteTrecerea()) return;
      clearTimeout(asteapta);
      asteapta = window.setTimeout(() => pune(i), pauza);
    });
    e.addEventListener('pointerleave', () => clearTimeout(asteapta));
  });
  return pune;
}
