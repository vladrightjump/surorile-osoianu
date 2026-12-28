import { $, calm, icon, onHover, picker } from './util.js';
import { video } from './data.js';

const YT = 'https://www.youtube-nocookie.com';

// Hover plays a silent preview, click plays the video in place with sound.
export function videos() {
  const main = $('#main'), host = $('#yt'), link = $('#mv');
  let current, frame, stopTimer;

  const clear = () => {
    clearTimeout(stopTimer);
    main.classList.remove('play', 'sound');
    host.replaceChildren();
    frame = null;
  };
  const play = (sound) => {
    clear();
    const q = new URLSearchParams({ autoplay: 1, mute: sound ? 0 : 1, controls: sound ? 1 : 0, start: sound ? 0 : 25, playsinline: 1, rel: 0, enablejsapi: 1, origin: location.origin });
    frame = document.createElement('iframe');
    frame.title = current.t;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `${YT}/embed/${current.id}?${q}`;
    if (!sound) frame.tabIndex = -1;
    const f = frame;
    f.addEventListener('load', () => f.contentWindow?.postMessage('{"event":"listening"}', YT));
    host.append(frame);
    if (sound) main.classList.add('sound');
  };
  // The poster stays until YouTube says the preview is really playing.
  addEventListener('message', (e) => {
    if (e.origin !== YT || !frame || e.source !== frame.contentWindow) return;
    try { if (JSON.parse(e.data).info?.playerState === 1) main.classList.add('play'); } catch { /* not ours */ }
  });

  const preview = () => { if (!main.classList.contains('sound') && !calm() && !navigator.connection?.saveData) { clearTimeout(stopTimer); if (!frame) play(false); } };
  const stop = () => {
    if (main.classList.contains('sound')) return;
    main.classList.remove('play');
    clearTimeout(stopTimer);
    stopTimer = setTimeout(clear, 400);
  };

  const { buttons, go } = picker($('#vl'), video, (v) => `<img src="${v.img}" alt=""><span>${v.t}</span>`, 'vb', 0, (v, clicked) => {
    const changed = v !== current;
    current = v;
    if (changed) {
      clear();
      $('#mi').src = v.img;
      $('#mt').textContent = v.t;
      link.href = `https://www.youtube.com/watch?v=${v.id}`;
      link.setAttribute('aria-label', `Redă: ${v.t}`);
    }
    if (clicked) play(true);
  });

  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    play(true);
    frame.focus();
  });
  onHover(main, 150, preview, stop);
  buttons.forEach((b, i) => onHover(b, 220, () => {
    if (main.classList.contains('sound')) return;
    go(i);
    preview();
  }, stop));

  $('#vl').insertAdjacentHTML('beforeend', `<a class="btn s" href="https://www.youtube.com/@SurorileOsoianuOfficial" target="_blank" rel="noopener">${icon('youtube')}Canalul de YouTube</a>`);
}
