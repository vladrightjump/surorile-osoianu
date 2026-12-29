# Surorile Osoianu

A small showcase site for a folk group: two static pages, each in Romanian (default, at `/`) and English (at `/en/`), built with Astro. Keep solutions as small as the site.

- `README.md` has the commands, the file map and the way from a branch to the live site.
- `DESIGN.md` has the design system. Read it before you change how something looks or moves.

## Rules

- `main` is the live site: a merge into it publishes. Make each change on its own branch, from the latest `main`, and open a pull request.
- `npm run build` must pass before you call something done. There are no tests, so look at each visual change at phone and desktop width.
- Most text is in `src/data/`. The short intros are in `Intro.astro`, `Despre.astro` and `Surori.astro`.
- Each text exists in Romanian and English, so change both. Romanian uses diacritics and „ ” quotation marks. English uses British spelling and “ ” quotation marks. Titles of albums, songs, films and books stay in Romanian. Don't invent facts, dates or quotes about the group. Ask.
- Each new animation needs a `prefers-reduced-motion` version.

## Ask first

- merging into `main`. Vlad does it, with a merge commit. A squash or a rebase does not update the site
- removing the `noindex` header in `vercel.json`. The site is a work in progress and stays hidden from search engines until launch
- adding a dependency
- deleting photos or content

Never run `vercel deploy --prod`. It can put code online that is not in `main`.
