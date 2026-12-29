# Surorile Osoianu

Landing page for the folk group Surorile Osoianu. Live at https://surorile-osoianu.vercel.app

Built with [Astro](https://astro.build). The output is a static page; photos are resized and converted at build time.

## Run locally

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type check + production build in dist/
npm run preview   # serve dist/
```

## Where things are

```
src/data/continut.ts     sisters, albums, videos, gallery, press, films, books, contacts
src/data/poveste.ts      the full "Despre noi" story, in five chapters, shown at /poveste
src/components/          one file per section, with its markup, styles and script
src/scripts/miscare.ts   scroll reveals and the embroidery that sews itself in
src/scripts/alege.ts     choosing an item by click, keyboard or hover
src/assets/              original photos, covers, embroidery
src/pages/index.astro    the order of the sections
src/pages/poveste.astro  the story page
src/styles/global.css    colours, sizes, times and shared pieces
DESIGN.md                how to use them, and the rules for hover and movement
```

To change text, dates or links, edit the two files in `src/data`.

All movement is reduced when the visitor asks their device for less motion.

## Publish

```bash
vercel deploy --prod
```

`vercel.json` currently hides the page from search engines (`X-Robots-Tag: noindex`). Remove that header when this becomes the main site.
