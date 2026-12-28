import { $, calm, clamp, damp } from './util.js';

// "Atunci / Acum": the divider eases after the finger and keeps a little momentum.
export function compare() {
  const box = $('#cmp');
  const range = $('input', box);
  const now = $('.now', box);
  const line = $('.h', box);
  const [then, today] = [$('.tag.a', box), $('.tag.b', box)];
  let cur = 50, target = 50, tau = 60, raf = 0, last = 0, vel = 0, lastMove = 0, touched = false;

  const paint = () => {
    now.style.clipPath = `inset(0 0 0 ${cur}%)`;
    line.style.left = `${cur}%`;
    then.style.opacity = cur < 16 ? 0 : 1;
    today.style.opacity = cur > 84 ? 0 : 1;
  };
  const tick = (t) => {
    cur = damp(cur, target, tau, Math.min(40, t - last));
    last = t;
    if (Math.abs(cur - target) < 0.05) cur = target;
    paint();
    raf = cur === target ? 0 : requestAnimationFrame(tick);
  };
  const to = (v, smooth) => {
    target = clamp(v, 2, 98);
    tau = smooth;
    range.value = target;
    if (calm()) { cur = target; paint(); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const at = (e) => { const b = box.getBoundingClientRect(); return ((e.clientX - b.left) / b.width) * 100; };

  box.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    touched = true;
    vel = 0;
    lastMove = e.timeStamp;
    box.setPointerCapture(e.pointerId);
    box.classList.add('drag');
    to(at(e), 110);
  });
  box.addEventListener('pointermove', (e) => {
    if (!box.hasPointerCapture(e.pointerId)) return;
    const next = at(e), dt = Math.max(1, e.timeStamp - lastMove);
    vel = 0.6 * vel + 0.4 * ((next - target) / dt);
    lastMove = e.timeStamp;
    to(next, 45);
  });
  const end = (e) => {
    if (!box.classList.contains('drag')) return;
    box.classList.remove('drag');
    if (e.type === 'pointerup' && e.timeStamp - lastMove < 60) to(target + clamp(vel * 90, -9, 9), 150);
  };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);
  box.addEventListener('lostpointercapture', end);
  range.addEventListener('input', () => { touched = true; to(+range.value, 60); });

  // First time in view: start on the old photo and slide to the middle.
  if (calm()) return;
  cur = target = 98;
  paint();
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    if (!touched) to(50, 380);
  }, { threshold: 0.55 }).observe(box);
}
