# Webapp Template

Starting point for small, offline-capable static webapps that install to the
iOS Home Screen: React, TypeScript, Vite, a service worker, and an update
banner. Hosted on surge.sh.

## New app checklist

1. Copy this repo (`npx degit <you>/webapp-template my-app`, or "Use this
   template" on GitHub), then `npm install`.
2. Rename it:
    - `name` in `package.json`
    - `name` and `short_name` in the manifest in `vite.config.ts`
    - `<title>` and `apple-mobile-web-app-title` in `index.html`
    - the title in `CLAUDE.md` and this README
3. Replace the placeholder icons in `public/` (`node scripts/generate-icons.mjs`
   regenerates the defaults).
4. Pick a surge domain and put it in `public/CNAME` (empty in the template).
   `npm run deploy` refuses
   to run without it, so a new app can't overwrite another site. Check the
   domain is free first, and run `npx surge login` once.

## Commands

- `npm run dev`: dev server (localhost only).
- `npm run dev:lan`: dev server bound only to the Wi-Fi (`en0`) address, for
  testing on a phone. Service workers don't register over plain http.
- `npm run build`: typecheck and build to `dist/`.
- `npm run preview`: serve the built app locally.
- `npm run deploy`: build and publish to the domain in `public/CNAME`.
- `npm run lint`, `npm run format`.

## Install on iOS

1. Open the site in Safari while online.
2. Tap **Share**, then **Add to Home Screen** (it may be under **More**).
3. Leave **Open as Web App** on and tap **Add**.

After the first load the app works offline. New versions download in the
background and an update banner offers to reload.
