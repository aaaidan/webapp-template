# Webapp Template

Template for small offline-capable PWAs (React + TypeScript + Vite), hosted on
surge.sh. Replace this paragraph with a description of the app.

## Conventions

- Prettier (4 spaces, double quotes, semicolons, 80 cols) and ESLint; run
  `npm run format` and `npm run lint`.
- Keep it minimal: no features beyond what is asked. Comments only where the
  code can't speak for itself; terse JSDoc on important functions.
- No test framework yet. Add one (probably jest) only when tests become
  sensible.

## Commands

See README.md. `npm run deploy` needs a domain in `public/CNAME` (empty in the template) and refuses to run
without it; never create or change it without being asked.

## PWA

`vite-plugin-pwa` generates `sw.js` and `manifest.json` (config in
`vite.config.ts`) and precaches everything in the build. It runs in `prompt`
mode: `src/UpdateBanner.tsx` floats a dismissible banner when a new version is
ready; dismissing it applies the update on the next launch. Service workers
need HTTPS or localhost, so offline behaviour can't be tested over `dev:lan`.

In a browser that has the service worker installed, any URL (including
`/sw.js`) shows the app; use `curl` or a shift-reload to see the real file.

Files over 2 MiB are not precached by default. Compress large assets, or raise
`workbox.maximumFileSizeToCacheInBytes` deliberately.
