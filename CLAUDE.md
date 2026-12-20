# Danies SDM portfolio

Personal portfolio and freelance landing page, live at https://danies.vercel.app.
React 18, TypeScript, Vite and Tailwind CSS. It is one page with no backend.

Read these before making changes:

- @docs/PRD.md: what the site is for and what each section must do
- @docs/CONTEXT.md: code structure, design values, deployment and related projects
- @docs/MEMORY.md: decisions already made, so they are not reopened by accident

To change content, projects, screenshots or prices, follow the
`update-portfolio` skill in `.claude/skills/update-portfolio/SKILL.md`.

## Rules

- Every push to `main` goes live. Get Danies's OK before pushing.
- This repo is public. Keep out personal email addresses, secrets, client-internal
  material and anything a client should not read.
- Only claim what is true. Do not add reviews, ratings, badges or client names that
  Danies has not supplied.
- Edit text, prices and links in `src/data/`, not inside components.
- Use rem for sizes, not px. The desktop layout scales from the root font size.

## Checks before a push

```bash
npx tsc -p tsconfig.app.json --noEmit
npx eslint src/pages src/data
npm run build
```

Then look at the page at about 390, 820, 1263, 1440 and 1920 px wide.
