# Klaro Inbox, the website

The public website of Klaro Inbox: a static site built with [Astro](https://astro.build). No server runs it: `dist/` can be served by anything.

```sh
cp .env.example .env    # then fill it in; the values there are enough to work with
npm install
npm run dev             # http://localhost:4321, rebuilt as you save
npm run check           # types, in .astro files too
npm test                # the rules below that a machine can hold
npm run build           # dist/
```

It needs the version of Node.js that `package.json` names.

## What depends on where it is built

Every such value is an environment variable, read at build time. [`.env.example`](.env.example) describes them, [`env.schema.ts`](env.schema.ts) types them, and only [`src/config.ts`](src/config.ts) reads them. They end up in public pages, so none is a secret.

Three matter in production: `SITE_URL` (the public address), `SITE_INDEXABLE=true` (until then every page says `noindex`), and `SHOW_DRAFTS=false`. An empty price or sign-up address never breaks the build: the page says it is still to come.

## Where things are

```
src/pages/[...locale]/  one file per page; the name in brackets is the key of its address
src/layouts/            what pages share: Base, and ArticlePage for articles
src/components/ui/      the design system: buttons, titles, tags, carousel…
src/components/<page>/  the components of one page; scenes/ holds the drawings of the first page
src/components/drawings/ the characters and objects the drawings share
src/styles/             tokens.css, then base, motion, drawing and utilities
src/scripts/            what moves or remembers, one file per behaviour
src/data/               the problems, the habits, the mail clients, the screens: keys, no words
src/i18n/               the words and the addresses, one folder per language
src/content/            the long texts, in Markdown: articles/ and legal/, one folder per language
src/assets/shots/       the screens of the product, one folder per language
                        and close/, the one detail that shows each habit on a phone: `src/data/closeUps.ts` says
                        where it is cut and what is ringed; `npm run close-ups` cuts it
```

## The design system

`/style-guide/` shows it, wherever drafts are shown.

- Colours, fonts, sizes of text, corners and room are tokens, in [`src/styles/tokens.css`](src/styles/tokens.css) and nowhere else.
- A component is an `.astro` file with its `.css` beside it, inside `@layer components`. Classes are named after the component: `.plan`, `.plan__amount`, `.plan--own`.
- The layers are `tokens`, `base`, `components`, `utilities`, in that order, so that no rule has to shout over another.
- A page works without a script, on a phone, with the keyboard, and with less motion asked for.

## Words, and another language

No sentence is written in a component: they are in `src/i18n/<language>/`, and addresses are words like the others (`slugs.ts`). The site speaks English and French. To add a language, Dutch for example:

1. Add `nl` to [`src/i18n/locales.ts`](src/i18n/locales.ts), with the name it gives itself.
2. Copy `src/i18n/en/` to `src/i18n/nl/`, translate it, and add it to `src/i18n/index.ts`. TypeScript says what is missing.
3. Copy `src/content/legal/en/` to `nl/` and translate it.
4. Translate the articles you want, under the same file names. Those that are missing are not listed in that language.
5. Take the screens again, in `src/assets/shots/nl/`. Until then the English ones are shown.

The language then stands under `/nl/`, with `hreflang` links, a sitemap for all, and the choice of language in the footer. The style guide stays in English, and there is one 404 page, in the language at the root.

In French, three things are still in English: the legal pages, the articles and the screens of the product.

## Articles

An article is a file of `src/content/articles/<language>/`. Its frontmatter says what it is:

| Frontmatter | It is | Its address |
| --- | --- | --- |
| `habit` | the article of a habit | `/habits/work-or-aside/` |
| `habit` and `client` | a how-to, in one mail client | `/habits/work-or-aside/gmail/` |
| neither | a post | `/blog/<file name>/` |

The article of a habit also lists its `ways`: how Klaro Inbox can be set up for it, each with a title, a text and, where one shows it, the name of a screen (`src/data/shots.ts`).

It starts with `status: draft`, and is then built only where `SHOW_DRAFTS` is true. To publish it, set `status: published` and `publishedOn`. A how-to also needs `testedOn`, the day somebody followed its steps in the mail client: the build refuses it otherwise. A link to an article nobody can read yet is shown as plain words.

In the Markdown, link to a page with `page:pricing`, to a habit with `habit:aside`, and to a how-to with `how-to:aside/gmail`. The addresses follow the language.

## Legal pages

`src/content/legal/<language>/`, adapted from the legal pages of Klaro Cards. What is still to be written or confirmed is in `<mark>`. While a page has `status: draft` it is shown, with a note that says so and `noindex`: review them before the site is public.

## The picture shared with a link

`public/og.png`, 1200 by 630: the top of the first page, without its bar. Take it again if that page changes.

## The review site

Each push to `main` is checked, built with the values of `.env.example`, drafts included, and put on GitHub Pages ([`review.yml`](.github/workflows/review.yml)). Anybody who has its address can read it; no page of it is to be indexed by a search engine.

## Not decided yet

Where the public site is hosted, and what builds it. Any static host does: it runs `npm ci && npm run build` with the variables above and serves `dist/`.
