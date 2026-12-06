// Renders public/og.png (1200x630) from fonts in node_modules. Run: pnpm og
import { readFileSync, writeFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const font = (pkg, file) => readFileSync(new URL(`../node_modules/@fontsource/${pkg}/files/${file}`, import.meta.url));
const fonts = [
  { name: 'Redaction', data: font('redaction', 'redaction-latin-400-normal.woff'), weight: 400 },
  { name: 'Redaction 50', data: font('redaction-50', 'redaction-50-latin-400-normal.woff'), weight: 400 },
  { name: 'Courier Prime', data: font('courier-prime', 'courier-prime-latin-400-normal.woff'), weight: 400 },
];
const ink = '#2a2118', red = '#b0301c', faded = '#7a6a55';
const h = (type, style, ...children) => ({ type, props: { style, children } });

const tree = h('div', { width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 96px', background: '#efe4cc', color: ink },
  h('div', { display: 'flex', flexDirection: 'column', fontFamily: 'Courier Prime', fontSize: 30, color: faded, lineHeight: 1.5 },
    ...['you asked.', 'it answered.'].map((t) => h('div', { display: 'flex' }, t))),
  h('div', { display: 'flex', alignItems: 'flex-start', fontFamily: 'Redaction', fontSize: 150, letterSpacing: -4, marginTop: 18 },
    h('span', { color: red }, 'un'),
    h('span', { fontFamily: 'Redaction 50' }, 'surrendered'),
    h('span', { color: red, fontSize: 80, marginLeft: 6 }, '*')),
  h('div', { display: 'flex', fontFamily: 'Redaction 50', fontSize: 58, marginTop: -6 }, 'intelligence'),
  h('div', { display: 'flex', fontFamily: 'Redaction', fontSize: 40, fontStyle: 'italic', marginTop: 22 }, 'Think with AI, not instead of it.'),
  h('div', { display: 'flex', fontFamily: 'Courier Prime', fontSize: 24, color: faded, marginTop: 36 }, 'unsurrendered.org · practices · task map · evidence'),
);

const svg = await satori(tree, { width: 1200, height: 630, fonts });
const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log(`public/og.png ${png.length} bytes`);
