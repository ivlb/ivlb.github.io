import { readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { renderHome } from '../.ssr/server.js';

const dist = new URL('../dist/', import.meta.url);
const index = new URL('index.html', dist);
const template = await readFile(index, 'utf8');
assert(template.includes('<div id="root"></div>'), 'Vite home placeholder missing');
const markup = renderHome();
assert(markup.includes('<h1>') && markup.includes('href="/privacy/"') && markup.includes('href="/terms/"'));
const html = template
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, '')
  .replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>');
assert(!/<script\b/i.test(html));
assert(html.includes('rel="stylesheet"'));
await writeFile(index, html);
// This app contains only links and CSS interactions; no client JS is needed.
const assets = new URL('assets/', dist);
for (const file of await readdir(assets)) {
  if (file.endsWith('.js')) await unlink(new URL(file, assets));
}
console.log('PASS: pre-rendered homepage, navigation and legal links; no browser JS');
