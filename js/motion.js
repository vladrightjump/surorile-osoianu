import { $, $$, calm, clamp, damp } from './util.js';

const seen = (els, fn, opts) => {
  const io = new IntersectionObserver((es) => es.forEach((e) => fn(e, io)), opts);
  els.forEach((el) => io.observe(el));
};

export function motion() {
  // Things that loop only run while they are on screen.
  seen([$('#stage'), $('#emb')], (e) => e.target.classList.toggle('live', e.isIntersecting));
  if (calm()) return;

  const mark = (sel, kind, step = 0, cols = 1) => $$(sel).forEach((el, i) => {
    el.dataset.r = kind;
    el.style.setProperty('--d', `${(i % cols) * step}ms`);
  });
  mark('section h2, .hr p, .hr .act, .ab-p, .sh p, .alb > div:last-child, .vl, .cl, .bi', 'sus');
  mark('.stage, .main, .acc, .cmp', 'sus');
  mark('.gal button', 'foto', 90, 2);
  mark('.pr a', 'sus', 80, 3);
  $$('.strip li').forEach((li, i) => $('.fr', li).style.setProperty('--n', i));
  $$('.sp').forEach((b, i) => b.style.setProperty('--d', `${i * 60}ms`));

  const once = (e, io) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } };
  seen($$('[data-r]'), once, { rootMargin: '0px 0px -10% 0px' });
  seen([$('#emb')], once, { threshold: 0.4 });
  seen([$('#shelf'), $('.strip')], (e, io) => {
    if (!e.isIntersecting) return;
    once(e, io);
    setTimeout(() => e.target.classList.add('gata'), 2200); // entrance over, hover rules take over
  }, { threshold: 0.3 });
  // The footer logo is sewn again each time you come back to it.
  seen([$('#wm')], (e) => {
    if (e.intersectionRatio >= 0.5) e.target.classList.add('in');
    else if (!e.isIntersecting) e.target.classList.remove('in');
  }, { threshold: [0, 0.5] });

  scrub();
}

// Values that follow the scroll position, eased so wheel steps don't show.
function scrub() {
  const narrow = matchMedia('(max-width: 700px)');
  const vh = () => innerHeight;
  const sewn = (el, from, to) => ({
    el, tau: 260, cur: 0, once: true,
    goal: (r) => (vh() * from - r.top) / (vh() * (from - to)),
    paint: (p) => el.style.setProperty('--p', p.toFixed(4)),
  });
  const hero = $('#erou'), reel = $('#reel'), edge = $('.edge');
  const items = [
    ...$$('.bro').map((el) => sewn(el, 1, 0.45)),
    { ...sewn(edge, 1, 0.45), goal: (r) => (vh() * 0.9 - r.top) / Math.max(r.height, vh() * 0.45) },
    { el: $('.hc'), tau: 90, cur: 0, goal: (r) => -r.top / r.height, paint: (p) => { hero.style.translate = narrow.matches ? '' : `0 ${(p * 90).toFixed(1)}px`; } },
    { el: reel, tau: 200, cur: 0, goal: (r) => (vh() - r.top) / (vh() + r.height), paint: (p) => { reel.style.transform = narrow.matches ? '' : `translateX(${((0.5 - p) * 14).toFixed(3)}%)`; } },
  ];
  let raf = 0, last = 0;
  const tick = (t) => {
    const dt = Math.min(50, t - last);
    last = t;
    const goals = items.map((it) => clamp(it.goal(it.el.getBoundingClientRect()), 0, 1));
    let moving = false;
    items.forEach((it, i) => {
      const goal = it.once ? Math.max(goals[i], it.cur) : goals[i];
      if (it.painted && it.cur === goal) return;
      it.cur = Math.abs(goal - it.cur) < 0.0005 ? goal : damp(it.cur, goal, it.tau, dt);
      it.paint(it.cur);
      it.painted = true;
      if (it.cur !== goal) moving = true;
    });
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  wake();
}
