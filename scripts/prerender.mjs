/**
 * Pre-renders every route to static HTML, injects per-page head metadata, and
 * writes the sitemap. Runs after the client and SSR Vite builds.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  headHtml,
  metaForPath,
  render,
  SITEMAP_ROUTES,
  SITE_URL,
} from '../dist-ssr/entry-server.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
// save-template.mjs copies the freshly built client HTML here before the SSR
// build. Using a separate copy keeps this script safe to re-run.
const templatePath = path.join(root, '.cache', 'template.html');
if (!fs.existsSync(templatePath)) {
  throw new Error(
    'Missing .cache/template.html. Run `node scripts/save-template.mjs` after the client Vite build.',
  );
}
const template = fs.readFileSync(templatePath, 'utf8');

const ROUTES = [
  { url: '/', out: 'index.html' },
  { url: '/photos/', out: 'photos/index.html' },
  { url: '/calendar/', out: 'calendar/index.html' },
  { url: '/history/', out: 'history/index.html' },
  { url: '/join/', out: 'join/index.html' },
  // Unknown paths are served this file with HTTP status 404.
  { url: '/404', out: '404.html' },
];

function inject(templateHtml, appHtml, meta) {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, '');

  if (html.includes('<!--app-head-->')) {
    html = html.replace('<!--app-head-->', headHtml(meta));
  } else if (html.includes('</head>')) {
    html = html.replace('</head>', `${headHtml(meta)}\n  </head>`);
  } else {
    throw new Error('Could not find the app-head marker or </head> in the template.');
  }

  const rootMarker = '<div id="root"></div>';
  if (!html.includes(rootMarker)) {
    throw new Error('Could not find <div id="root"></div> in the template.');
  }
  html = html.replace(rootMarker, `<div id="root">${appHtml}</div>`);
  return html;
}

for (const route of ROUTES) {
  const meta = metaForPath(route.url);
  const appHtml = render(route.url);
  const html = inject(template, appHtml, meta);
  const outputPath = path.join(dist, route.out);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html);
  console.log(
    `[prerender] ${route.url} -> ${route.out} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`,
  );
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...SITEMAP_ROUTES.map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`[prerender] sitemap.xml (${SITEMAP_ROUTES.length} urls)`);

// robots.txt is generated per deployment so the sitemap URL matches the
// production host/base (troop122.org locally, the GitHub Pages URL in Actions).
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
console.log(`[prerender] robots.txt -> ${SITE_URL}/sitemap.xml`);
