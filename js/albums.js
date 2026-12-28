import { $, calm, icon, picker } from './util.js';
import { albume } from './data.js';

export function albums() {
  const stage = $('#stage'), cover = $('#cov'), label = $('#lab');
  let timer;

  const show = (a) => {
    $('#sp').href = a.s;
    $('#ap').href = a.a;
    clearTimeout(timer);
    const old = cover.getAttribute('src');
    const swap = () => {
      cover.src = label.src = a.img;
      cover.alt = `Coperta albumului ${a.t}`;
      stage.classList.remove('sw');
    };
    if (!old || calm()) return swap();
    if (old === a.img) return stage.classList.remove('sw');

    // The record slips back in, the old sleeve wipes away, the new record comes out.
    stage.classList.add('sw');
    timer = setTimeout(() => {
      const ghost = Object.assign(new Image(), { src: cover.src, alt: '' });
      cover.parentElement.append(ghost);
      ghost.animate([{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 100% 0 0)' }],
        { duration: 520, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'forwards' }).finished.then(() => ghost.remove());
      swap();
    }, 220);
  };

  picker($('#al'), albume, (a) => `<span class="th"><img src="${a.img}" alt=""></span><b>${a.t}</b>${icon('check')}`, 'row', 3, show);
}
