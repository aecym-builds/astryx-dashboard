# Handoff — Shipyard (astryx-dashboard)

## Done
- One-page Astryx admin dashboard: `AppShell` + `SideNav` sidebar, four stat cards, deployments `Table` inside a `Card` (`src/App.jsx`)
- Neutral `Theme` wrapper used for the standalone export (`src/Page.jsx`)
- Astryx base styles imported in `src/main.jsx`
- `astryx-themes.js` — CLI-generated neutral theme module, maintained by hand
- Vite build + GitHub Pages workflow (`.github/workflows/pages.yml`); live at https://aecym-builds.github.io/astryx-dashboard/
- README documents run, build and standalone export

## Next
- Nothing in progress. Pick one milestone, e.g. wire real deployment data into the table, or add row actions / a deployment detail view.

## How to run
```bash
npm install        # node_modules was removed on 2026-12-01 during storage cleanup
npm run dev        # http://localhost:5173
npm run build      # static build in dist/
npm run preview    # http://localhost:4173
```
Standalone export:
```bash
npx astryx experimental export src/Page.jsx --out dashboard.html
```

## Blockers
- `node_modules/` was deleted on 2026-12-01 to free disk space — run `npm install` before anything else.
- This Android environment has no `/usr/bin/env`, so the npm scripts call Vite as `node ./node_modules/vite/bin/vite.js`.
- `astryx theme add` fails here because the filesystem refuses hardlinks; `astryx-themes.js` is edited by hand instead.

## Decisions
- Stack: Astryx `@astryxdesign/core` 0.7.17, React 19, Vite 8, neutral theme.
- Single page, no router: `App.jsx` is the whole page; `Page.jsx` only wraps it in the theme for the standalone export.
- Vite scripts avoid shebangs so they work on Android and on a normal machine.
- `dist/`, `dashboard.html`, `dist-page.html` and `node_modules/` are gitignored; the Pages workflow builds `dist/` in CI.
