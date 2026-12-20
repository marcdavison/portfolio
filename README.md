# Portfolio

A React single-page portfolio built with Vite, deployed to GitHub Pages.

## Editing the content
All text lives in `src/data.js`. Edit it on github.com (pencil icon → Commit changes)
and the site rebuilds and redeploys automatically (Actions tab shows progress).

- Photo: upload an image to `public/` (e.g. `me.jpg`) and set `photo: 'me.jpg'`.
- CV: upload a PDF to `public/` (e.g. `cv.pdf`) and set `cv: 'cv.pdf'`.

## Deployment
`.github/workflows/deploy.yml` builds and publishes on every push to `main`.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Running locally (optional)
```bash
npm install
npm run dev
```
