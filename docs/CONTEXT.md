# Project context

Last updated: 20 December 2026

## Stack

React 18, TypeScript, Vite 8, Tailwind CSS 3, Radix/shadcn components and lucide icons.
Fonts come from Google Fonts in `index.html`.

## Run it

```bash
npm install
npm run dev
npm run build
```

There are no automated tests. Type-check, lint and build before pushing, then look at the
page. `npm run lint` covers every file, including the generated shadcn components; the
pages and data are checked with `npx eslint src/pages src/data`.

## Where things are

| Path | What it holds |
|---|---|
| `src/data/site.ts` | Contact links, navigation, scrolling tech names, services and prices, skills |
| `src/data/projects.ts` | Projects, their order, links and gallery labels |
| `src/pages/Index.tsx` | The whole page: header, hero, sections and the screens dialog |
| `src/pages/NotFound.tsx` | The 404 page |
| `src/index.css` | Colour tokens, the fluid desktop size, tree lines and motion |
| `tailwind.config.ts` | Fonts, named colours and minimum text sizes |
| `public/projects/<id>/` | Gallery images `01.webp`, `02.webp`… and `cover.webp` |
| `index.html` | Page title, fonts, and the link preview shown when the site is shared |
| `public/og-image.jpg` | Link preview image, 1200 × 630 px |
| `public/Resume.pdf` | The resume linked from the hero |

## Design values

| Name | Value | Use |
|---|---|---|
| `ink` | `#0B0B0F` | Page background, text on bright colours |
| `surface` | `#16161D` | Cards |
| `line` | `#26262F` | Borders |
| `paper` | `#F4F1EA` | Main text, Quick help branch |
| `lime` | `#C6FF3D` | Main accent, Apps branch |
| `marigold` | `#FF9F1C` | Second accent, Websites branch |
| `kanji` | `#FF3D8B` | Pink sticker |
| WhatsApp green | `#25D366` | WhatsApp buttons only |

Light theme: `ink`, `surface`, `line`, `paper` and the helpers `soft`, `edge`, `dim`, `well` are
CSS variables (dark values in `:root`, light values under `[data-theme="light"]` in
`src/index.css`). `onbright` and `cream` never change.

Fonts: Space Grotesk for headings, Inter for text, Fraunces italic for accent words,
JetBrains Mono for small labels and prices, Noto Sans Tamil for Tamil.

### How the desktop size works

From 1024 px wide with a mouse, the root font size is `clamp(75%, 0.95vw, 100%)`. Sizes
are in rem, so the whole page shrinks on laptops and keeps space on both sides. It is back
to full size from about 1680 px. Phones and tablets always use the normal size.
Minimum text sizes are set in `tailwind.config.ts`.

## Security

Follow `docs/SECURITY-CHECKLIST.md` in the Thari Labs repo. Security headers are in
`vercel.json`. The Content-Security-Policy allows the inline theme script in `index.html`
by its SHA-256 hash: if that script changes, recalculate the hash or the theme stops loading.

## Deployment

Vercel deploys every push to `main` to https://danies.vercel.app. The result shows as a
commit status on GitHub. The address saved in the GitHub repo's About box
(`personal-website-jade-ten-44.vercel.app`) is out of date and returns a 404.

## Contact details on the site

- Work email: daniesm.work@gmail.com
- Phone and WhatsApp: +91 82483 65737
- Instagram: [danies_sdm](https://www.instagram.com/danies_sdm/)
- GitHub: [Danies24](https://github.com/Danies24)
- LinkedIn: [danies-sdm](https://www.linkedin.com/in/danies-sdm/)

## Projects shown

| Project | Type | Link on the site | Full-size screenshots, in the parent `Projects` folder |
|---|---|---|---|
| Herb Aurora | Client | https://www.herbaurora.in/ | `herb-aurora/screenshots` |
| Kolagalam | Client | https://kolagalam.vercel.app | `dancrackers/screenshots` (light and dark) |
| Piab Connect | Full-time job | Google Play | `Piab Connect/play-store` |
| ABFRL Super App | Full-time job | https://allensolly.abfrl.in/ | `ABFRL Super App/mobile-web` |
| ABFRL Brand Apps | Full-time job | None | `ABFRL Super App/play-store` |

The full-size screenshots are on Danies's computer and are not part of this repo.

### Kolagalam's open and closed switch

Kolagalam's code is in the `dancrackers` repo. The site is open by default so that
portfolio visitors can browse it. Setting `SITE_CLOSED=true` in its Vercel project and
redeploying shows a closed page instead. If it is closed, remove the "Visit site" link
here, because visitors would only see the closed page. Its enquiry form is real, so never
submit a test order.

## Known gaps

- None.
