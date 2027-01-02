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
npm test             # checks the contact form's function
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

## Languages

The site is in the languages of the game: English at `/`, and `/es`, `/de`, `/pt` and `/pl`, with the privacy policy at `/es/privacy-policy` and so on.

- A new visitor to an English address is sent to the language of their browser. Other languages stay in English.
- A language chosen in the menu or the footer is remembered in that browser. An address with a language in it is never changed.
- The texts are in [`src/i18n`](src/i18n), one file for each language. `en.ts` is the original. If a text is missing in another file, the build stops and says which.
- To add a language, copy `en.ts`, add it to `languages` and `texts` in `src/i18n/index.tsx`, and to the list in the short script at the top of the three HTML files.
- Lilita One has no Polish letters with accents, so Polish titles use Rubik.

## Add pictures and videos to the gallery

1. Put the file in `public/images/gallery/` or `public/videos/`. WebP at 1600 to 2560 pixels wide is a good size for pictures.
2. In [`src/data/gallery.ts`](src/data/gallery.ts), add a `src` to a placeholder or add a new entry.

```ts
{ kind: 'mixed-reality', src: '/images/gallery/mr-01.webp', title: { en: 'On a coffee table', es: 'Sobre una mesa' }, alt: 'What can be seen in the picture' }
```

`title` and `alt` can be one text, or one for each language. A missing language shows the English one. `kind` is `artwork`, `gameplay`, `mixed-reality`, `virtual-reality` or `video`. Cloudflare Pages accepts files up to 25 MB, so longer videos belong on a video service.

## The story

Each scene is a picture in `public/images/story`, a name in [`src/data/story.ts`](src/data/story.ts) and a text in the five language files. `story.ts` says how to add one.

## Structure

```
index.html, privacy-policy.html, 404.html   One file for each page, with its title and description
functions/                                  Cloudflare Pages Functions: the contact form
public/                                     Images, videos, icons, response headers
scripts/                                    Prerendering and the link check
src/
  components/                               Header, footer, slingshot toy, small parts
  data/                                     Links and content that change: site, gallery, elements
  i18n/                                     The texts in every language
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
| Variable `VITE_SITE_URL` | Only with an own domain: the address, such as `https://example.com`, without a slash at the end |
| Secret `BREVO_API_KEY` | Brevo API key for the contact form. Needed only in Production |
| Variable `CONTACT_SENDER_EMAIL` | Optional sender of the form's mails. Empty: `contact@borabayvr.com` |

`privacy-policy.html` is served at `/privacy-policy`.

## Contact form

The form in the contact section sends to `POST /api/contact`, which is [`functions/api/contact.js`](functions/api/contact.js). It sends the message to `contact@borabayvr.com` with [Brevo](https://developers.brevo.com/reference/send-transac-email); "Reply" answers the visitor.

- In Brevo, authenticate `borabayvr.com` under *Senders, domains, IPs* (DNS records in Cloudflare), or at least verify the sender.
- In Brevo, under *Security > Authorized IPs*, blocking of unknown addresses for API keys must be off. Cloudflare has no fixed outgoing address.
- It accepts messages only from `https://borabayvr.com` and `https://www.borabayvr.com` (`ALLOWED_ORIGINS`). Previews on `*.pages.dev` and local servers show the form, but sending answers 403.
- Against spam: same-site check, hidden trap field, minimum time, link limit, and 5 messages in 10 minutes for each IP address. That last count is approximate. A rate limiting rule in Cloudflare > Security stops bursts.
- `npm test` checks the function without sending mail. `npm run dev` has no functions.
- Failures are in the function's log in Cloudflare, as lines that start with `contact:`.

## Images

- `images/art`, `images/brand`: official artwork from the studio. `banners` was enlarged from a frame of the intro film.
- `images/hero`, `images/enemies`, `images/levels`, `images/elements`: cut out of, or enlarged from, official artwork.
- The dragons and golems in `images/enemies` are cut out of the three `battle-` artworks.
- `images/ingame`: pictures from development builds. Replace them with captures from the headset.

Lettering: Lilita One and Rubik, both under the SIL Open Font License.

© BoraBayVR. All rights reserved.
