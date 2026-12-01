# Shipyard — deployments dashboard

A one-page admin dashboard built with [Astryx](https://astryx.dev) (`@astryxdesign/core` 0.7.17), React 19 and Vite.

**Live:** https://aecym-builds.github.io/astryx-dashboard/

- `src/App.jsx` — the page: `AppShell` + `SideNav` sidebar, a row of four stat cards, and a deployments `Table` inside a `Card`.
- `src/Page.jsx` — the page wrapped in the neutral `Theme` (used for the standalone export).
- `src/main.jsx` — app entry, imports Astryx base styles.
- `astryx-themes.js` — CLI-generated theme module (neutral), written by hand because this Android filesystem refuses hardlinks, which `astryx theme add` needs for its atomic write.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

Scripts call Vite through `node ./node_modules/vite/bin/vite.js` because this Android environment has no `/usr/bin/env` for the shebang; the same scripts work on a normal machine.

## Standalone preview

```bash
npx astryx experimental export src/Page.jsx --out dashboard.html
```

`dashboard.html` is a single self-contained file (markup, styles, script, fonts) that runs offline.
