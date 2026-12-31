/**
 * Saves the freshly built client HTML (with empty #root) as the prerender
 * template. Keeping it outside dist/ makes prerender.mjs safe to re-run.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'dist', 'index.html');
const targetDir = path.join(root, '.cache');
const target = path.join(targetDir, 'template.html');

const html = fs.readFileSync(source, 'utf8');
if (!html.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html does not contain an empty root element.');
}
fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(target, html);
console.log('[template] saved .cache/template.html');
