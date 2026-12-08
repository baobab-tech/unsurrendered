// Shared by the markdown copies of pages: the *.md.ts endpoints and scripts/markdown.mjs.
export const SITE = 'https://unsurrendered.org';

/** Markdown URL of a page: / -> /index.md, /about -> /about.md */
export const mdPath = (/** @type {string} */ path) => {
  const p = path.replace(/\/$/, '');
  return p === '' ? '/index.md' : `${p}.md`;
};

/** YAML front matter followed by the body. Empty values are left out. */
export const mdDoc = (/** @type {Record<string, unknown>} */ meta, /** @type {string} */ body) => {
  const head = Object.entries(meta)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`)
    .join('\n');
  return `---\n${head}\n---\n\n${body.trim()}\n`;
};

/** Root-relative links point at the markdown copies, as absolute URLs. */
export const absoluteLinks = (/** @type {string} */ md) =>
  md.replace(/\]\((\/[^)\s]*)\)/g, (_, /** @type {string} */ url) => {
    const [path, hash] = url.split('#');
    const isPage = !/\.[a-z0-9]+$/i.test(path);
    return `](${SITE}${isPage ? mdPath(path) : path}${hash ? '#' + hash : ''})`;
  });

export const mdResponse = (/** @type {string} */ body) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
