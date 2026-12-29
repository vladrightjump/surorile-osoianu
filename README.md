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

## Make a change

`main` is the live site. Every change goes through its own branch and a pull request.

```bash
git switch main && git pull
git switch -c my-feature
# edit, then check it
npm run build
git push -u origin my-feature
```

1. Open a pull request into `main`. GitHub checks that the site builds, and Vercel adds a preview link.
2. When the preview looks right, press **Merge pull request**.
3. Vercel publishes `main` to https://surorile-osoianu.vercel.app within a few minutes.

Keep this repository public. The Vercel account is on the free plan, which only builds the account owner's commits when a repository is private. Because anyone can read it, never commit passwords, keys or private details.

Do not run `vercel deploy --prod` by hand: it can put code online that is not in `main`.

`vercel.json` currently hides the page from search engines (`X-Robots-Tag: noindex`). Remove that header when this becomes the main site.
