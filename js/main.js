import { $, $$, icon, onHover } from './util.js';
import { carti } from './data.js';
import { compare } from './compare.js';
import { albums } from './albums.js';
import { videos } from './video.js';
import { gallery } from './gallery.js';
import { story } from './story.js';
import { motion } from './motion.js';

function menu() {
  const btn = $('.mb'), nav = $('#nav');
  const toggle = (open) => {
    nav.classList.toggle('on', open);
    btn.setAttribute('aria-expanded', open);
    btn.firstElementChild.textContent = open ? 'Închide' : 'Meniu';
  };
  btn.addEventListener('click', () => toggle(!nav.classList.contains('on')));
  nav.addEventListener('click', () => toggle(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false));

  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    $$('a', nav).forEach((a) => (a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }), { rootMargin: '-45% 0px -50%' });
  $$('section[id]').forEach((s) => io.observe(s));
}

function sisters() {
  const all = $$('.sis');
  const open = (s) => all.forEach((x) => x.setAttribute('aria-expanded', x === s));
  all.forEach((s) => {
    s.addEventListener('click', () => open(s));
    onHover(s, 140, () => open(s));
  });
}

function books() {
  const spines = $$('.sp');
  const pick = (i) => {
    spines.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    $('#bt').textContent = carti[i][1];
    $('#bd').textContent = carti[i][2];
  };
  spines.forEach((b, i) => b.addEventListener('click', () => pick(i)));
  pick(0);
}

function copyEmail() {
  const b = $('#cp'), email = 'simplikesound@gmail.com';
  b.addEventListener('click', async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const t = document.createElement('textarea');
      t.value = email;
      document.body.append(t);
      t.select();
      ok = document.execCommand('copy');
      t.remove();
      b.focus();
    }
    b.innerHTML = `${icon(ok ? 'check' : 'copy')}<span>${ok ? 'Copiat' : 'Nu s-a copiat'}</span>`;
    setTimeout(() => { b.innerHTML = `${icon('copy')}<span>Copiază</span>`; }, 1800);
  });
}

[menu, sisters, books, copyEmail, compare, albums, videos, gallery, story, motion].forEach((start) => start());
