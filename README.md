# Akanksha Kshatriya — Portfolio

Senior Software Engineer portfolio. Client projects are presented as working, interactive recreations (architecture map, auth-flow simulator, multi-tenant model, admin impersonation, accessibility lab) instead of screenshots. All demo data is invented.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · no UI or animation libraries.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server → http://localhost:3000/Portfolio/ |
| `npm run build` | Static export to `out/` |
| `npm start` | Serve `out/` like GitHub Pages → http://localhost:4173/Portfolio/ |
| `npm run check` | Lint + typecheck + tests + build |
| `npm run deploy` | Build and publish `out/` to the `gh-pages` branch |

## Structure

- `src/content/` — all copy and data (site, experience, stack)
- `src/components/` — sections and demos (`onvix/`, `bandel/`, `rolevance/`, `autodap/`, `approach/`)
- `src/lib/` — pure logic with unit tests (`authFlow`, `contrast`)

Demos are client-only and mount when scrolled near (`LazyDemo`, `Deferred`); off-screen sections use `content-visibility: auto`.
