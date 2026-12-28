// Mișcarea legată de derulare: apariții o singură dată și broderia care se coase lin.
export const putinaMiscare = matchMedia('(prefers-reduced-motion: reduce)');
export const cuMouse = matchMedia('(hover: hover) and (pointer: fine)');

const vazut = new IntersectionObserver(
  (intrari) => {
    for (const { isIntersecting, target } of intrari) {
      if (!isIntersecting) continue;
      target.classList.add('vazut');
      vazut.unobserve(target);
    }
  },
  { rootMargin: '0px 0px -14% 0px' },
);
document.querySelectorAll('[data-apare], [data-vazut]').forEach((el) => vazut.observe(el));

// Broderia urmărește derularea cu o mică întârziere, așa că nu sare odată cu rotița.
const cusaturi = [...document.querySelectorAll<HTMLElement>('[data-cusut]')].map((el) => ({ el, tinta: 0, acum: 0 }));
let cadru = 0;

function masoara() {
  for (const c of cusaturi) {
    const r = c.el.getBoundingClientRect();
    const parcurs = c.el.dataset.cusut === 'jos' ? r.height : innerHeight * 0.55;
    c.tinta = Math.max(c.tinta, Math.min(1, Math.max(0, (innerHeight * 0.96 - r.top) / parcurs)));
  }
  cadru ||= requestAnimationFrame(coase);
}

function coase() {
  cadru = 0;
  let inca = false;
  for (const c of cusaturi) {
    const rest = c.tinta - c.acum;
    if (rest < 0.0005) continue;
    c.acum += Math.max(rest * 0.07, 0.0004);
    c.el.style.setProperty('--p', String(Math.min(c.acum, 1)));
    inca = true;
  }
  if (inca) cadru = requestAnimationFrame(coase);
}

if (putinaMiscare.matches) {
  cusaturi.forEach((c) => c.el.style.setProperty('--p', '1'));
} else {
  addEventListener('scroll', masoara, { passive: true });
  addEventListener('resize', masoara);
  masoara();
}
