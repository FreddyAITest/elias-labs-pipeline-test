import { readFileSync, existsSync } from "node:fs";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
const failures = [];

const requiredFiles = [
  "index.html",
  "roadmap/index.html",
  "blog/index.html",
  "blog/the-last-light-rule/index.html",
  "404.html",
  "assets/css/site.css",
  "assets/js/site.js",
  "assets/img/og-default.png",
  "assets/img/og-article.png",
  "favicon.svg",
  "favicon.ico",
  "apple-touch-icon.png",
  "robots.txt",
  "sitemap.xml",
  "netlify.toml",
  "README.md",
];

for (const file of requiredFiles) {
  if (!existsSync(new URL(file, import.meta.url))) failures.push(`missing file: ${file}`);
}

const pages = {
  home: "index.html",
  roadmap: "roadmap/index.html",
  blog: "blog/index.html",
  article: "blog/the-last-light-rule/index.html",
  notFound: "404.html",
};

const sources = {};
for (const [name, file] of Object.entries(pages)) {
  try {
    sources[name] = read(file);
  } catch {
    failures.push(`cannot read ${file}`);
  }
}

const expect = (name, html, label, value) => {
  if (!html.includes(value)) failures.push(`${name}: missing ${label}: ${JSON.stringify(value)}`);
};

const checkPage = (name, html, meta) => {
  expect(name, html, "lang attribute", '<html lang="en"');
  expect(name, html, "viewport meta", 'name="viewport"');
  expect(name, html, "theme-color", 'name="theme-color" content="#0B0D12"');
  expect(name, html, "skip link", '<a class="skip-link" href="#main">Skip to content</a>');
  expect(name, html, "main landmark", '<main id="main"');
  expect(name, html, "header landmark", "<header");
  expect(name, html, "footer landmark", "<footer");
  expect(name, html, "stylesheet", 'href="/assets/css/site.css"');
  expect(name, html, "favicon svg", 'href="/favicon.svg"');
  expect(name, html, "favicon ico", 'href="/favicon.ico"');
  expect(name, html, "apple touch icon", 'href="/apple-touch-icon.png"');
  expect(name, html, "title", `<title>${meta.title}</title>`);
  expect(name, html, "description", `<meta name="description" content="${meta.description}">`);
  if (meta.canonical) expect(name, html, "canonical", `<link rel="canonical" href="${meta.canonical}">`);
  if (meta.image) expect(name, html, "og image", `content="${meta.image}"`);

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) failures.push(`${name}: must have exactly one <h1> (found ${h1Count})`);

  if (/(?:src|href)="https?:\/\//.test(html)) {
    const externalResources = html.match(/(?:src|href)="https?:\/\/[^"]+\.(?:css|js|woff2?|png|jpe?g|svg)"/g) || [];
    if (externalResources.length) {
      failures.push(`${name}: must not load external resources (found ${externalResources.length})`);
    }
  }

  if (/cdn\.tailwindcss|fonts\.googleapis|fonts\.gstatic|google-analytics|googletagmanager/.test(html)) {
    failures.push(`${name}: must not reference a CDN, Google Fonts, or analytics`);
  }
};

const home = sources.home;
const roadmap = sources.roadmap;
const blog = sources.blog;
const article = sources.article;
const notFound = sources.notFound;

checkPage("home", home, {
  canonical: "https://elias-labs-pipeline-test.netlify.app/",
  title: "Last Light Arena — Hold the last light against the horde",
  description:
    "A top-down iOS arena survival built for short runs, hard choices, and a fair fight. Meet Last Light Arena and read our player-first monetization plan.",
  image: "https://elias-labs-pipeline-test.netlify.app/assets/img/og-default.png",
});

checkPage("roadmap", roadmap, {
  canonical: "https://elias-labs-pipeline-test.netlify.app/roadmap/",
  title: "What's Next — Roadmap — Last Light Arena",
  description:
    "What's next in Last Light Arena: daily challenges, weapon evolutions, seasons, new arenas, cosmetics, and fair opt-in ads. Honest status, no release dates.",
  image: "https://elias-labs-pipeline-test.netlify.app/assets/img/og-default.png",
});

checkPage("blog", blog, {
  canonical: "https://elias-labs-pipeline-test.netlify.app/blog/",
  title: "Blog — Last Light Arena",
  description: "Development notes and research from Elias Labs on building a fair, sustainable survival game.",
  image: "https://elias-labs-pipeline-test.netlify.app/assets/img/og-default.png",
});

checkPage("article", article, {
  canonical: "https://elias-labs-pipeline-test.netlify.app/blog/the-last-light-rule/",
  title:
    "The Last Light Rule: How to Monetize a Survival Game Without Selling Out — Last Light Arena",
  description:
    "Mobile games can make money without selling power. A player-first look at cosmetics, optional ads, and why hardcore fairness is a business asset.",
  image: "https://elias-labs-pipeline-test.netlify.app/assets/img/og-article.png",
});

checkPage("notFound", notFound, {
  title: "Page not found — Last Light Arena",
  description: "The page you were looking for is not here.",
});

// Home copy deck (verbatim)
const homeStrings = [
  "iOS · In development",
  "LAST LIGHT ARENA",
  "Hold the last light against the horde.",
  "A top-down arena survival built for short runs, hard choices, and a fair fight — even after the lantern burns low.",
  "Explore the game",
  "Read the monetization plan",
  "Free to play. No pay-to-win. No loot boxes.",
  "THE GAME",
  "Short runs. Hard choices. One last light.",
  "Two authored arenas",
  "Tells you can learn",
  "One weapon. Four paths.",
  "Builds with real stakes",
  "HARDCORE · IN DEVELOPMENT",
  "The one mode we will not monetize.",
  "PLAYER-FIRST MONETIZATION",
  "We sell identity, not power.",
  "Sell identity, not power.",
  "Optional means optional.",
  "Hardcore stays pure.",
  "No loot boxes. Ever.",
  "THE STUDIO",
  "Built by Elias Labs.",
  "WHAT'S NEXT",
  "The road ahead.",
  "The next features we're building — with honest status, not release dates.",
  "Daily &amp; Weekly Challenges",
  "Weapon Evolutions &amp; Synergies",
  "New Arenas &amp; Bosses",
  "See the full roadmap",
  "© 2026 Elias Labs. Last Light Arena is in development.",
];
for (const value of homeStrings) expect("home", home, "copy", value);

if (!home.includes('href="/blog/the-last-light-rule/"')) failures.push("home: missing article link");
if (!home.includes('href="/blog/the-last-light-rule/#the-hardcore-promise"')) {
  failures.push("home: missing hardcore article anchor link");
}
if (!home.includes('href="/roadmap/"')) failures.push("home: missing roadmap link");
if (!home.includes('id="roadmap"')) failures.push("home: missing roadmap teaser section");
if (!home.includes('id="game"') || !home.includes('id="hardcore"') || !home.includes('id="promise"') || !home.includes('id="studio"')) {
  failures.push("home: missing one of the required section ids (game, hardcore, promise, studio)");
}

// Roadmap page (source: design-spec on ELIA-19, revision d58cf1b1-83aa-4ec8-92ae-7ac0061eb1df)
const roadmapStrings = [
  "WHAT'S NEXT",
  "What we’re building next.",
  "The next features for Last Light Arena, ranked by what players want most",
  "Each feature shows the interest it serves, why players want it, and its real status.",
  "How to read the status",
  "In the build now.",
  "The next thing we plan to build.",
  "Prototyping and deciding whether it fits.",
  "Retention",
  "Daily &amp; Weekly Challenges",
  "A reason to return every day without grinding.",
  "Depth &amp; mastery",
  "Weapon Evolutions &amp; Synergies",
  "Competition &amp; social",
  "Seasons &amp; Leaderboards",
  "Content cadence",
  "New Arenas &amp; Bosses",
  "Identity monetization",
  "Cosmetics &amp; Supporter Pack",
  "Player-friendly monetization",
  "Opt-in Rewarded Ads + Remove Ads",
  "ALSO IN THE WORKS",
  "Quality of life: achievements &amp; cloud save",
  "HOW WE CHOOSE",
  "Retention and depth before monetization.",
  "Read the full player-first plan",
  "See the arena for yourself.",
];
for (const value of roadmapStrings) expect("roadmap", roadmap, "copy", value);

const attrValue = (attrs, name) => {
  const match = attrs.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`));
  return match ? (match[1] ?? match[2]) : "";
};
const classTokens = (attrs) => attrValue(attrs, "class").split(/\s+/).filter(Boolean);
const normalizeText = (text) =>
  text.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

const roadmapCards = [];
for (const match of roadmap.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)) {
  const attrs = match[1];
  const body = match[2];
  if (!classTokens(attrs).includes("card")) continue;

  const headingMatch = body.match(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/);
  const statusMatch = [...body.matchAll(/<span\b([^>]*)>([\s\S]*?)<\/span>/g)].find(([, spanAttrs]) =>
    classTokens(spanAttrs).includes("status-pill"),
  );

  roadmapCards.push({
    heading: headingMatch ? normalizeText(headingMatch[2]) : "",
    status: statusMatch ? normalizeText(statusMatch[2]) : "",
  });
}

const expectedRoadmapCards = [
  { heading: "Daily & Weekly Challenges", status: "Next" },
  { heading: "Weapon Evolutions & Synergies", status: "Exploring" },
  { heading: "Seasons & Leaderboards", status: "In development" },
  { heading: "New Arenas & Bosses", status: "In development" },
  { heading: "Cosmetics & Supporter Pack", status: "Next" },
  { heading: "Opt-in Rewarded Ads + Remove Ads", status: "In development" },
];

if (roadmapCards.length !== expectedRoadmapCards.length) {
  failures.push(
    `roadmap: expected exactly ${expectedRoadmapCards.length} feature cards, found ${roadmapCards.length}`,
  );
}
for (let index = 0; index < expectedRoadmapCards.length; index += 1) {
  const expected = expectedRoadmapCards[index];
  const card = roadmapCards[index];
  if (!card) continue;
  if (card.heading !== expected.heading) {
    failures.push(
      `roadmap: feature card ${index + 1} should be ${JSON.stringify(expected.heading)} (found ${JSON.stringify(card.heading)})`,
    );
  }
  if (card.status !== expected.status) {
    failures.push(
      `roadmap: ${JSON.stringify(expected.heading)} status should be ${JSON.stringify(expected.status)} (found ${JSON.stringify(card.status)})`,
    );
  }
}

if (!roadmap.includes('aria-current="page"')) failures.push("roadmap: missing aria-current on the Roadmap nav/breadcrumb");
if (!roadmap.includes('href="/blog/the-last-light-rule/"')) failures.push("roadmap: missing player-first plan link");
if (!roadmap.includes('href="/roadmap/"')) failures.push("roadmap: missing roadmap nav/footer link");
if (/coming soon|\bQ[1-4]\b|release date:/i.test(roadmap)) {
  failures.push("roadmap: must not contain release dates or 'coming soon' wording");
}

// Blog index
const blogStrings = [
  "FIELD NOTES",
  "Notes from the last light.",
  "The Last Light Rule: How to Monetize a Survival Game Without Selling Out",
  "6 December 2026 · 7 min read",
  "More notes soon.",
];
for (const value of blogStrings) expect("blog", blog, "copy", value);
if (!blog.includes('aria-current="page"')) failures.push("blog: missing aria-current on the Blog nav link");

// Article integrity (source: blog-article revision f11d0fc9-d7f2-4cd8-bf4e-019a0a3b4371)
const articleText = [
  "The ten-minute test",
  "What the industry is actually doing",
  "Three traps",
  "A better model for a game like Last Light Arena",
  "The hardcore promise",
  "How to know it is working",
  "The long game",
  "Sources",
  "Trap one: selling power.",
  "Trap two: ad creep.",
  "Trap three: loot boxes.",
  "By Elias Labs",
  "6 December 2026",
  "7 min read",
];
for (const value of articleText) expect("article", article, "copy", value);

const sectionIds = [
  "the-ten-minute-test",
  "what-the-industry-is-actually-doing",
  "three-traps",
  "a-better-model-for-a-game-like-last-light-arena",
  "the-hardcore-promise",
  "how-to-know-it-is-working",
  "the-long-game",
  "sources",
];
for (const id of sectionIds) {
  if (!article.includes(`id="${id}"`)) failures.push(`article: missing section id ${id}`);
}

const tocIds = sectionIds.slice(0, 7);
const tocMatches = article.match(/href="#([a-z0-9-]+)"/g) || [];
for (const id of tocIds) {
  if (!tocMatches.includes(`href="#${id}"`)) failures.push(`article: table of contents missing #${id}`);
}
if (tocMatches.includes('href="#sources"')) failures.push("article: Sources must not appear in the table of contents");

const sourceUrls = [
  "https://gameanalytics.com/reports/2026-mobile-pc-gaming-benchmarks",
  "https://www.gamesindustry.biz/global-mobile-games-revenue-reaches-818bn-in-2025",
  "https://gamedevreports.substack.com/p/appmagic-mobile-games-monetization",
  "https://www.gamesindustry.biz/45-of-uk-children-spend-money-on-loot-boxes-according-to-government-research-four-point-plan-implemented-to-strengthen-safeguards",
  "https://developer.apple.com/app-store/review/guidelines/",
  "https://mobilegamer.biz/two-months-in-survivor-io-passes-75m-from-37m-downloads/",
  "https://en.wikipedia.org/wiki/Vampire_Survivors",
  "https://store.steampowered.com/app/1942280/Brotato/",
  "https://store.steampowered.com/app/1966900/20_Minutes_Till_Dawn/",
];
for (const url of sourceUrls) {
  if (!article.includes(url)) failures.push(`article: missing source link ${url}`);
}
const sourceLinkCount = (article.match(/rel="noopener noreferrer"/g) || []).length;
if (sourceLinkCount < 9) failures.push(`article: expected external citation links with rel=noopener (found ${sourceLinkCount})`);

const facts = ["22%", "$81.8 billion", "45%", "$75 million", "Vampire Survivors", "Survivor.io"];
for (const fact of facts) {
  if (!article.includes(fact)) failures.push(`article: missing key fact ${JSON.stringify(fact)}`);
}

// SEO files
const robots = read("robots.txt");
const sitemap = read("sitemap.xml");
for (const url of [
  "https://elias-labs-pipeline-test.netlify.app/",
  "https://elias-labs-pipeline-test.netlify.app/roadmap/",
  "https://elias-labs-pipeline-test.netlify.app/blog/",
  "https://elias-labs-pipeline-test.netlify.app/blog/the-last-light-rule/",
]) {
  if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`sitemap.xml missing ${url}`);
}
if (!robots.includes("Sitemap: https://elias-labs-pipeline-test.netlify.app/sitemap.xml")) {
  failures.push("robots.txt missing sitemap directive");
}

// Build + Netlify config
const netlify = read("netlify.toml");
if (!/command\s*=\s*"npm run build"/.test(netlify)) failures.push("netlify.toml missing build command");
if (!/publish\s*=\s*"\."/.test(netlify)) failures.push('netlify.toml must publish "."');
if (!netlify.includes("/blog/the-last-light-rule")) failures.push("netlify.toml missing article redirect");

// Compiled Tailwind, not a CDN
try {
  const css = read("assets/css/site.css");
  if (!/#ffc766/i.test(css)) failures.push("compiled CSS missing amber token");
  if (css.length < 5000) failures.push("compiled CSS looks too small; run npm run build");
  if (css.length > 200000) failures.push("compiled CSS is unexpectedly large");
} catch {
  failures.push("assets/css/site.css is missing; run npm run build");
}

// JS robustness
const js = read("assets/js/site.js");
for (const needle of ["data-menu-toggle", "aria-expanded", "IntersectionObserver", "prefers-reduced-motion"]) {
  if (!js.includes(needle)) failures.push(`site.js missing ${needle}`);
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}

console.log(`PASS ${requiredFiles.length} files checked; all 5 routes, copy, roadmap, article, SEO, and build config match the spec.`);
