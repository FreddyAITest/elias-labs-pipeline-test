import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");

const files = ["index.html", "styles.css", "script.js", "README.md"];
const sources = {};

for (const file of files) {
  try {
    sources[file] = read(file);
  } catch {
    console.error(`FAIL missing file: ${file}`);
    process.exit(1);
  }
}

const html = sources["index.html"];
const failures = [];

const mustInclude = (label, value) => {
  if (!html.includes(value)) failures.push(`index.html missing ${label}: ${JSON.stringify(value)}`);
};

mustInclude("lang attribute", '<html lang="en">');
mustInclude("title", "<title>Elias Labs — Pipeline Test</title>");
mustInclude("description meta", 'content="Elias Labs builds focused software, end to end. Research, design, build, deploy."');
mustInclude("skip link", '<a class="skip-link" href="#main">Skip to content</a>');
mustInclude("header landmark", "<header");
mustInclude("main landmark", '<main id="main">');
mustInclude("footer landmark", "<footer");
mustInclude("hero section", 'aria-labelledby="hero-title"');
mustInclude("capabilities section", 'aria-labelledby="capabilities-title"');
mustInclude("contact section", 'aria-labelledby="contact-title"');
mustInclude("eyebrow copy", "ELIAS LABS · PIPELINE TEST");
mustInclude("h1 copy", "Elias Labs builds focused software, end to end.");
mustInclude("lead copy", "We turn a clear problem into a shipped product — research, design, build, deploy. This page is our one-page pipeline test.");
mustInclude("capabilities heading", "What we do");
mustInclude("card 1 heading", "Research that decides.");
mustInclude("card 1 body", "We scope the problem before writing code.");
mustInclude("card 2 heading", "Design that ships.");
mustInclude("card 2 body", "Clean interfaces built for real use, not demos.");
mustInclude("card 3 heading", "Delivery that lasts.");
mustInclude("card 3 body", "Static, fast, and maintained after launch.");
mustInclude("contact heading", "Built by a small team.");
mustInclude("contact body", "A small team of researchers, designers, and engineers. Fewer handoffs, faster loops, better outcomes.");
mustInclude("closing CTA", "Tell us what you're building →");
mustInclude("footer year fallback", '<span data-year>2026</span>');
mustInclude("copyright line", "© <span data-year>2026</span> Elias Labs. All rights reserved.");
mustInclude("contact email", "hello@eliaslabs.example");

const h1Count = (html.match(/<h1[\s>]/g) || []).length;
if (h1Count !== 1) failures.push(`index.html must have exactly one <h1> (found ${h1Count})`);

const mailtoCount = (html.match(/href="mailto:hello@eliaslabs\.example"/g) || []).length;
if (mailtoCount < 4) failures.push(`index.html must link to mailto:hello@eliaslabs.example at least 4 times (found ${mailtoCount})`);

const external = html.match(/(?:src|href)="https?:\/\//g);
if (external) failures.push(`index.html must not load external resources (found ${external.length})`);

if (!/--color-accent:\s*#1F4FD8/i.test(sources["styles.css"])) {
  failures.push("styles.css missing accent token --color-accent: #1F4FD8");
}

if (!/prefers-reduced-motion:\s*reduce/.test(sources["styles.css"])) {
  failures.push("styles.css missing prefers-reduced-motion block");
}

if (!/@media\s*\(min-width:\s*768px\)/.test(sources["styles.css"])) {
  failures.push("styles.css missing min-width: 768px breakpoint");
}

if (!/data\.querySelectorAll|querySelectorAll\('\[data-year\]'\)|data-year/.test(sources["script.js"])) {
  failures.push("script.js does not update the footer year");
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}

console.log(`PASS ${files.length} files checked; structure, copy, and tokens match the spec.`);
