# Elias Labs — Pipeline Test

A static, responsive one-page site built as stage 3 of the Elias Labs test pipeline.
It has a header, hero intro, three capability cards, a contact close, and a footer.
There is no backend, build step, or external dependency.

## Files

- `index.html` — semantic page markup
- `styles.css` — design tokens, mobile-first layout, states
- `script.js` — sets the footer year (with a static `2026` fallback)
- `check.mjs` — minimal local content/structure check

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```sh
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Check

```sh
npm run check
# or
node check.mjs
```

The check verifies required files, landmarks, headings, exact copy, the mailto CTAs,
the footer-year fallback, key CSS tokens, and that no external resources are loaded.

## Deploy

Netlify hosts this site with no build step. Publish the repository root
(`index.html`, `styles.css`, `script.js`). No environment variables are required.

## Spec

Built to the stage 2 design spec in `ELIA-4` (design tokens, exact copy, mobile-first
layout at `768px` / `1120px`, accessibility requirements).
