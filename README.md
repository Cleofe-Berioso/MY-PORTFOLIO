# Cleofe T. Berioso — Portfolio

Personal portfolio built with React, TypeScript and Vite, deployed on Vercel.

## Run it

```bash
npm install
npm run dev      # local dev server
npm test         # vitest
npm run build    # production build in dist/
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/data.ts` | All site content: profile, projects, skills, interests. Edit this to update the site. |
| `src/sections/` | Home page sections: Hero, Work, About, Skills, Contact |
| `src/pages/` | Home, project case study, and 404 pages |
| `src/components/` | Shared pieces: header, footer, links, icons, starfield, contact form |
| `src/router.ts` | Small client-side router; old page URLs (`/about`, `/skills`…) redirect to home sections |
| `src/styles.css` | All styles and design tokens |
| `vercel.json` | Sends every route to `index.html` so direct links and refreshes work |

## Adding a project

Add an entry to `PROJECTS` in `src/data.ts`. It appears in the work list and gets a
case study at `/projects/<slug>`. The optional `role`, `process` and `lessons` fields
show up as extra case-study sections once you fill them in.
