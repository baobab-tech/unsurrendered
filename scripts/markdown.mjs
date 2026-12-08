// Writes a markdown copy next to every HTML page in dist/ (dist/about/index.html -> dist/about.md),
// for AI agents. Pages that already have one (built from content files by a *.md.ts endpoint) are skipped.
// Converts the page's <main>; vercel.json serves these to requests with `Accept: text/markdown`.
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import TurndownService from 'turndown';
import { SITE, absoluteLinks, mdDoc, mdPath } from '../src/lib/agent-md.mjs';

const root = new URL('../dist/', import.meta.url).pathname;
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === 'index.html') pages.push(p);
  }
};
walk(root);

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
// decoration and controls: scripts, icons, form fields, and text hidden from screen readers
td.remove(['script', 'style', 'svg', 'button', 'input', 'noscript', 'template']);
td.remove((node) => node.getAttribute?.('aria-hidden') === 'true');

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const pick = (html, re) => decode(html.match(re)?.[1] ?? '');

let written = 0;
for (const file of pages) {
  const path = '/' + relative(root, file).replace(/index\.html$/, '');
  const out = join(root, mdPath(path));
  if (existsSync(out)) continue;
  const html = readFileSync(file, 'utf8');
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
  if (!main) throw new Error(`markdown: no <main> in ${relative(root, file)}`);
  // inline elements written back to back (<span>1545</span><span>Conrad…) would run together;
  // headings are left alone, since they split words into spans for styling ("un" + "surrendered")
  const spaced = main.split(/(<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>)/).map((part, i) => (i % 2 ? part : part.replace(/<\/(span|time|strong|em|b|a)>(?=<)/g, '$& '))).join('');
  const body = td.turndown(spaced).replace(/\n{3,}/g, '\n\n').replace(/\)\[/g, ') — [');
  const meta = {
    title: pick(html, /<title>([^<]*)<\/title>/),
    description: pick(html, /<meta name="description" content="([^"]*)"/),
    canonical: SITE + path.replace(/\/$/, ''),
  };
  writeFileSync(out, mdDoc(meta, absoluteLinks(body)));
  written++;
}
console.log(`markdown: wrote ${written} page(s), ${pages.length - written} came from content files`);
