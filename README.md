# Tiny Kingdom: Elemental Siege, official website

The website of **Tiny Kingdom: Elemental Siege**, a mixed reality and virtual reality game by **BoraBayVR** for Meta Quest 3 and Meta Quest 3S. The game is in development and not released.

This repository holds only the website. The Unity project lives elsewhere.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev          # development server
npm run build        # checks types, builds and writes the finished pages to dist/
npm run preview      # shows the finished build
npm run check:links  # after a build: checks internal links, images and videos
```

## What to fill in

Everything that is still open is in [`src/data/site.ts`](src/data/site.ts). An empty value shows as "to be announced"; a filled one turns into a working link.

| Value | Where it shows |
|---|---|
| `storeUrl` | Hero, menu, Meta Quest section and contact |
| `followUrl` | "Follow the Development" button. Empty: it leads to the contact section |
| `email`, `discordUrl`, `social` | Contact and footer |
| `privacy` | Gaps in the privacy policy. `reviewed: true` removes the draft notice |

The site's address is a build setting, `VITE_SITE_URL`. See [`.env.example`](.env.example).

## Add pictures and videos to the gallery

1. Put the file in `public/images/gallery/` or `public/videos/`. WebP at 1600 to 2560 pixels wide is a good size for pictures.
2. In [`src/data/gallery.ts`](src/data/gallery.ts), add a `src` to a placeholder or add a new entry.

```ts
{ kind: 'mixed-reality', title: 'The island on a coffee table', src: '/images/gallery/mr-01.webp', alt: 'What can be seen in the picture' }
```

`kind` is `artwork`, `gameplay`, `mixed-reality`, `virtual-reality` or `video`. Cloudflare Pages accepts files up to 25 MB, so longer videos belong on a video service.

## Structure

```
index.html, privacy-policy.html, 404.html   One file for each page, with its title and description
public/                                     Images, videos, icons, response headers
scripts/                                    Prerendering and the link check
src/
  components/                               Header, footer, slingshot toy, small parts
  data/                                     Texts and links that change: site, gallery, elements
  pages/                                    Home, privacy policy, page not found
  sections/                                 The parts of the home page, from top to bottom
  styles/                                   CSS for each area; colors and fonts are at the top of base.css
```

React, Vite, TypeScript and plain CSS. The build writes the full text of every page into its HTML, so it can be read without JavaScript. Fonts come with the site: no request goes to another company.

## Cloudflare Pages

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Variable `VITE_SITE_URL` | The public address, such as `https://example.com`, without a slash at the end |

No Workers or Functions are needed. `privacy-policy.html` is served at `/privacy-policy`.

## Images

- `images/art`, `images/brand`: official artwork from the studio. `banners` was enlarged from a frame of the intro film.
- `images/hero`, `images/enemies`, `images/levels`, `images/elements`: cut out of, or enlarged from, official artwork.
- `images/ingame`: pictures from development builds. Replace them with captures from the headset.

Lettering: Lilita One and Rubik, both under the SIL Open Font License.

© BoraBayVR. All rights reserved.
