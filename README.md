# Last Light Arena — website

The official static site for **Last Light Arena**, a top-down iOS arena-survival game by
Elias Labs, plus the player-first monetization article *The Last Light Rule*.

Built with a compiled **Tailwind CSS v4** stylesheet. No backend, no client-side framework,
no analytics, and no third-party runtime requests.

- Live site: https://elias-labs-pipeline-test.netlify.app/
- Blog: https://elias-labs-pipeline-test.netlify.app/blog/
- Article: https://elias-labs-pipeline-test.netlify.app/blog/the-last-light-rule/

## Routes

| Route | File |
|---|---|
| `/` | `index.html` |
| `/roadmap/` | `roadmap/index.html` |
| `/blog/` | `blog/index.html` |
| `/blog/the-last-light-rule/` | `blog/the-last-light-rule/index.html` |
| `/404.html` | `404.html` |

`robots.txt` and `sitemap.xml` are static files at the repo root.

## Develop

Requires Node.js 20+.

```sh
npm install --include=dev   # NODE_ENV=production skips devDependencies
npm run build               # compile src/css/input.css -> assets/css/site.css
npm run dev                 # serve the repo root at http://localhost:3000
```

`npm run build` is the only build step. Tailwind scans the HTML files listed in
`src/css/input.css` and emits a minified `assets/css/site.css`. The generated CSS is
committed so the site also works when served without a build.

Edit pages directly in their HTML files; edit design tokens, components, and prose styles in
`src/css/input.css`. The topic table of contents on the article is hand-maintained and must
match the article's `<h2 id="…">` anchors.

## Check

```sh
npm run check    # node check.mjs
npm run verify   # build + check
```

`check.mjs` verifies:

- every route and required asset exists;
- one `<h1>` per page, unique title + description, canonical URL, skip link, landmarks;
- the home copy deck and article copy match the design spec;
- the roadmap page's title, metadata, one H1, six feature cards, honest status chips, and nav/footer links;
- the article's seven section IDs, table of contents, nine sources, citation links, and key facts;
- `robots.txt` / `sitemap.xml` contain the four URLs;
- the Tailwind CSS is compiled locally (no CDN) and tokens are present;
- `netlify.toml` builds and publishes the right directory.

Deployed verification (HTTPS 200, HTTP→HTTPS redirect, link/asset status, mobile layout,
console) is recorded on the task that shipped this site.

## Deploy

Netlify builds from the `main` branch of `https://github.com/FreddyAITest/elias-labs-pipeline-test`.

- Build command: `npm run build`
- Publish directory: `.` (repository root)
- Node: 20

`netlify.toml` holds the build settings, the extensionless-article redirects, and security
/ cache headers. Pushing to `main` triggers a production deploy. No environment variables or
secrets are required.

## Content sources

- Design target: `design-spec` document on ELIA-8 (revision `7f8094f6-9a99-444b-bd0d-be6f66119904`).
- Roadmap page: `design-spec` document on ELIA-19 (revision `d58cf1b1-83aa-4ec8-92ae-7ac0061eb1df`);
  feature statuses and "why players want it" come from the `market-brief` on ELIA-18.
- Article source: `blog-article` document on ELIA-7, **revision `f11d0fc9-d7f2-4cd8-bf4e-019a0a3b4371`**
  (6 December 2026). The article body is reproduced with only the structural changes allowed by
  the design spec: template H1/standfirst replace the source title/meta, and the three trap
  lead-ins are promoted to `<h3>`.
- Research: `research-brief` document on ELIA-7.

If the `blog-article` document changes, update
`blog/the-last-light-rule/index.html` from the new revision and record the revision here.

## Assets and placeholders

- Fonts: Space Grotesk Variable and Inter Variable (SIL OFL), self-hosted in `assets/fonts/`.
  Licence texts are in the same directory.
- Art: inline SVG hero vignette and a `favicon.svg` light mark. No gameplay screenshots exist
  yet; nothing pretends to be one.
- Contact: `hello@eliaslabs.example` is the documented placeholder from the previous site and
  must be replaced with a real address before public launch.
- OG images: `assets/img/og-default.png` and `assets/img/og-article.png` (1200×630).
