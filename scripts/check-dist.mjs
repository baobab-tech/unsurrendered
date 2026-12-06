// Checks the production build in dist/ for problems that only show up after minifying.
// Runs after `astro build`; a failure stops the deploy instead of shipping a broken site.
//  1. Scroll animations: the minifier must not fold animation-timeline into the `animation`
//     shorthand (browsers drop that declaration, so the effect silently disappears).
//  2. Internal links and #anchors must point at pages and ids that exist.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    statSync(p).isDirectory() ? walk(p) : files.push(p);
  }
};
walk(root);

const problems = [];
const rel = (p) => relative(root, p);

// 1. animation shorthands that swallowed a scroll timeline
const shorthand = /(?:^|[;{\s])animation:([^;}]*)/g;
for (const f of files.filter((f) => /\.(css|html)$/.test(f))) {
  const text = readFileSync(f, 'utf8');
  for (const m of text.matchAll(shorthand)) {
    if (/view\(|scroll\(|\s--[\w-]+/.test(m[1])) problems.push(`${rel(f)}: timeline folded into shorthand "animation:${m[1].trim()}"`);
  }
}

// 2. internal links and anchors
const paths = new Set(files.map((f) => '/' + rel(f)));
const exists = (url) => {
  const p = url.split(/[?#]/)[0].replace(/\/$/, '');
  return p === '' || paths.has(p) || paths.has(`${p}/index.html`) || paths.has(`${p}.html`);
};
let links = 0;
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    links++;
    if (!exists(url.replaceAll('&amp;', '&'))) problems.push(`${rel(f)}: broken link ${url}`);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${id}"`)) problems.push(`${rel(f)}: missing anchor #${id}`);
  }
}

if (problems.length) {
  console.error(`check-dist: ${problems.length} problem(s)\n` + problems.map((p) => `  ${p}`).join('\n'));
  process.exit(1);
}
console.log(`check-dist: ok (${links} internal links, scroll animations intact)`);
