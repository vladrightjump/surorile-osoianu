export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];
export const icon = (name) => `<svg class="i" aria-hidden="true"><use href="assets/icoane.svg#${name}"/></svg>`;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
export const calm = () => reduce.matches;

// Frame-rate independent smoothing: moves `from` towards `to`, tau in ms.
export const damp = (from, to, tau, dt) => to + (from - to) * Math.exp(-dt / tau);

// Runs `fn` once the mouse has rested on `el`, so passing over it does nothing.
export function onHover(el, delay, enter, leave = () => {}) {
  let t;
  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(t);
    t = setTimeout(enter, delay);
  });
  el.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(t);
    leave();
  });
}

// A list of buttons with one active item.
export function picker(host, items, html, cls, start, onPick) {
  const buttons = items.map((item, i) => {
    const b = document.createElement('button');
    b.className = cls;
    b.innerHTML = html(item);
    b.addEventListener('click', () => go(i, true));
    host.append(b);
    return b;
  });
  const go = (i, clicked = false) => {
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    onPick(items[i], clicked);
  };
  go(start);
  return { buttons, go };
}
