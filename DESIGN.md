# Design system

The site looks like a clean page with folk embroidery sewn onto it. White and warm paper carry the photos. Terracotta and saffron thread mark what you can touch and where you are.

All values are in `src/styles/global.css`. Use a token before you write a number. If no token fits, change the design first and the scale second.

## Colour

| Token | Use |
|---|---|
| `--alb`, `--cald`, `--nisip` | Backgrounds. A section is `--alb` or `--cald`. `--nisip` is the bottom bar and the calm button. |
| `--nisip-inchis` | The calm button on a `--cald` background. |
| `--ink`, `--ink-2` | Text and dark surfaces. |
| `--soft` | Secondary text. |
| `--sters` | Text that is not active yet, such as unread chapters. White background only (contrast 4.68). Also darkens the calm button on hover. |
| `--teracota`, `--teracota-inchis` | Things you can touch, and their hover. |
| `--sofran` | The second thread. Stitch on a terracotta button, text selection. Not a hover background, because dark text on it is too loud. |

## Scale

| What | Tokens | Rule |
|---|---|---|
| Corners | `--raza-mica` 8, `--raza` 12, `--raza-mare` 20 | Details, controls, photos and cards. |
| Text | `--text-1` 17 to `--text-5` 40 | 17px is the smallest text. `h1` and `h2` have their own fluid size. |
| Line height | `--rand-1` 1.05, `--rand-2` 1.2, `--rand-3` 1.45 | Titles, labels, running text. The long story uses 1.6. |
| Space | `--spatiu-1` 8 to `--spatiu-6` 72 | `--sectiune` goes above and below a section, `--margine` at the page sides. |
| Time | `--rapid` 160, `--mediu` 260, `--lent` 520, `--aparitie` 900 ms | Answer to a hand, change of state, photos and panels, entrances. |

Things that enter or answer use `--ease-out`. Things that move across the screen use `--ease-in-out`.

## Shared pieces

- `.btn` with `.plin` (main action) or `.calm` (everything else). One `.plin` in a group. On hover a button keeps its colour and gets one step darker.
- `.patrat` is a square button with only an icon. Set its size with `--latura` and its colour with `--fond`.
- `.poza` is a photo in a frame. The frame stays still and the photo zooms to 1.05.
- `.cusut` is text that gets a stitched row below it. Put it on the text, not on the whole link.

## States

Each control has all three. A selected control may skip hover.

- **Hover** starts at once, with no delay. Put it inside `@media (hover: hover) and (pointer: fine)` so it does not stick on a phone.
- **Focus** is the 3px terracotta outline from `:focus-visible`. Do not remove it.
- **Press** scales the control to 0.97. Large cards set `--apasat: 0.985`. Set `--apasat: 1` when a part inside the control moves instead.

A control is at least 44px high on a phone.

## Movement

The stitched row is the signature. Use it under titles, under the current menu item or chapter, and on hover. Do not use it as decoration.

Content enters once. There are three entrances:

| Markup | What happens |
|---|---|
| `h2` | The title is written, then its zigzag is sewn. Automatic. |
| `data-apare` | The item rises 28px. In a list, add `style="--i:0"`, `--i:1` and so on. Stop at 7. After that the delay gets shorter again. |
| `data-apare="dezveleste"` | The photo uncovers from bottom to top. |

- A new entrance goes through `data-apare`, so content stays visible without JavaScript.
- Animate only `transform`, `scale`, `translate`, `rotate`, `opacity` and `clip-path`. The open sister card is the one exception.
- With reduced motion, an entrance becomes a 260ms fade. Each new animation needs its own version in a `prefers-reduced-motion` block.
- The wipe between the two pages is a view transition. Between the two languages the page fades instead, because only the text changes. Its `@view-transition` rule must stay in the page head in `Pagina.astro`. From the stylesheet it ran only 5 times out of 12.
