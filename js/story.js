import { $, $$, calm } from './util.js';

// "Despre noi" pop-up: the photo follows the chapter being read.
export function story() {
  const dlg = $('#pov'), scroller = $('#pov-s'), nav = $('.pov-n', dlg);
  const chapters = $$('article', dlg), photos = $$('.pov-img img', dlg), tabs = $$('button', nav);
  let active = -1;

  const set = (i) => {
    if (i === active) return;
    active = i;
    photos.forEach((p, j) => p.classList.toggle('on', j === i));
    tabs.forEach((t, j) => (j === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
    const t = tabs[i];
    nav.scrollTo({ left: t.offsetLeft - (nav.clientWidth - t.offsetWidth) / 2, behavior: calm() ? 'auto' : 'smooth' });
  };
  const sync = () => {
    const box = scroller.getBoundingClientRect();
    const end = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
    const mark = box.top + box.height * 0.45;
    set(end ? chapters.length - 1 : Math.max(0, chapters.findLastIndex((c) => c.getBoundingClientRect().top < mark)));
  };

  $('#pov-open').addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    photos.forEach((p) => { p.loading = 'eager'; });
    dlg.showModal();
    scroller.scrollTop = 0;
    sync();
  });
  scroller.addEventListener('scroll', sync, { passive: true });
  tabs.forEach((t, i) => t.addEventListener('click', () => chapters[i].scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' })));
  $('#pov-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}
