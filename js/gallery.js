import { $, calm, icon } from './util.js';
import { galerie } from './data.js';

export function gallery() {
  const dlg = $('#dlg'), img = $('#di');
  const ease = 'cubic-bezier(.23,1,.32,1)';
  let at = 0;

  const show = (i, dir = 0) => {
    at = (i + galerie.length) % galerie.length;
    img.src = galerie[at].img;
    img.alt = galerie[at].t;
    $('#dn').textContent = `${at + 1} din ${galerie.length}`;
    if (dir && !calm()) img.animate([{ opacity: 0, transform: `translateX(${dir * 60}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: ease });
  };

  galerie.forEach((p, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Mărește: ${p.t}`);
    b.innerHTML = `<img loading="lazy" src="${p.img}" alt="${p.t}"><span class="z">${icon('zoom')}</span>`;
    b.addEventListener('click', () => {
      show(i);
      dlg.showModal();
      if (calm()) return;
      // Grow from the photo that was clicked.
      const r = b.getBoundingClientRect();
      const x = r.left + r.width / 2 - innerWidth / 2, y = r.top + r.height / 2 - innerHeight / 2;
      img.animate([{ opacity: 0.4, transform: `translate(${x}px,${y}px) scale(${Math.min(0.9, r.width / innerWidth)})` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: ease });
    });
    $('#gal').append(b);
  });

  $('#dx').addEventListener('click', () => dlg.close());
  $('#dp').addEventListener('click', () => show(at - 1, -1));
  $('#dd').addEventListener('click', () => show(at + 1, 1));
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  let x0 = 0, y0 = 0;
  const area = $('.lb', dlg);
  area.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  area.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(at - Math.sign(dx), -Math.sign(dx));
  });
}
