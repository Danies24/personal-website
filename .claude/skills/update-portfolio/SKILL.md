---
name: update-portfolio
description: Update Danies's portfolio site. Use for adding or editing a project, replacing screenshots or the resume, changing prices, services, skills or contact links, or adjusting the layout, and for checking and publishing the result.
---

# Update the portfolio

Read `docs/PRD.md`, `docs/CONTEXT.md` and `docs/MEMORY.md` first if they are not loaded.

## Change prices, services, skills or contact links

Edit `src/data/site.ts`. Give prices in both ₹ and $. If a price or service changes, update
the table in `docs/PRD.md` too. WhatsApp links need the country code: `918248365737`.

## Add or edit a project

1. Add an entry to `src/data/projects.ts`. The order in the file is the order on the page.
2. Set `kind` to `client` for freelance work or `office` for full-time job work.
3. For client work, write `problem` as one sentence about what the customer needed.
4. Add `demo` only if the link works for the public. Use `demoLabel` for anything other
   than "Visit site", such as "Google Play".
5. Give `screens` one label for each gallery image, in order.

## Prepare project images

Save them in `public/projects/<id>/`:

- Gallery: `01.webp`, `02.webp` and so on, 585 px wide, WebP quality around 80.
- Cover: `cover.webp`, 1200 × 750 px, showing three phone screens on a plain dark colour
  that suits the brand.

Use real screens from the public site or store listing. Do not submit real orders to get a
screenshot, and leave out customer names, phone numbers and addresses.

## Replace the resume

Replace `public/Resume.pdf` and keep the file name. Check that it shows the work email.

## Change the layout

- Use rem, not px, so the desktop scaling keeps working.
- Use the named colours and fonts in `tailwind.config.ts`.
- Keep sections calm and centred, with Herb Aurora and Kolagalam as the main work.

## Check it

1. Run the three commands under "Checks before a push" in `CLAUDE.md`.
2. Start `npm run dev` and look at about 390, 820, 1263, 1440 and 1920 px wide.
3. Confirm that nothing scrolls sideways, every image loads, every gallery opens, and the
   menu and contact links work.

## Publish it

1. Show Danies the result and get an OK.
2. Commit and push to `main`. Vercel deploys it.
3. Wait for the commit's Vercel status to succeed, then check https://danies.vercel.app.
4. Record any new decision in `docs/MEMORY.md`, and update the other docs if facts changed.
