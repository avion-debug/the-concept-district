# The Concept District

Independent editorial website for The Concept District (TCD), founded by Avion Bryant.

**Where perspectives meet.**

## What this site includes

- Editorial homepage with the original four-block District mark
- Interactive explorer for the five districts
- Upcoming / concept programming for *Concept District Tonight*
- Founding philosophy and founder introduction
- Working waitlist and topic-suggestion form

Programming on this site is labeled as concept work. Nothing here claims published episodes, audience metrics, or sponsorships.

## Local development

```bash
npm install
npm run dev
```

The join form stores submissions in a local PGlite database at `.pglite/` when `DATABASE_URL` is unset.

## Production

```bash
npm run build
npm start
```

On the published host, `cursor-app.json` declares Postgres and the platform supplies `DATABASE_URL`.
