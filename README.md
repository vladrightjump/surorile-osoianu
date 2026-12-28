# Surorile Osoianu

Landing page for the folk group Surorile Osoianu. Live at https://surorile-osoianu.vercel.app

Plain HTML, CSS and JavaScript modules. No build step and no dependencies.

```
index.html          markup, in page order
css/base.css        type, colour, layout
css/sections.css    about, story pop-up, albums, video, films, contact, footer
css/motion.css      all animation, off when the visitor prefers reduced motion
js/data.js          albums, videos, gallery photos and books: edit content here
js/main.js          starts everything; each feature has its own file next to it
assets/             photos, fonts, icon sprite (icoane.svg)
vercel.json         headers (the site is currently hidden from search engines: X-Robots-Tag noindex)
```

## Run locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173. Opening `index.html` directly from disk will not work, because browsers block JavaScript modules there.

## Publish

```bash
vercel deploy --prod
```
