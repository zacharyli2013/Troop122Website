/**
 * Dependency-free static server for the prerendered site.
 *
 * - Serves directory index.html files for the canonical trailing-slash routes.
 * - Redirects /photos -> /photos/ (preserving query strings).
 * - Returns dist/404.html with HTTP status 404 for unknown paths.
 *
 * Usage: PORT=4173 HOST=127.0.0.1 node scripts/serve.mjs
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? '127.0.0.1';
// Optional base path for testing a subpath build locally, e.g.
// VITE_BASE=/Troop122Website/ node scripts/serve.mjs
const rawBase = process.env.VITE_BASE ?? '/';
const base =
  rawBase === '/' ? '' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const notFoundPage = path.join(root, '404.html');

function sendFile(res, filePath, { status = 200, method = 'GET', cache = 'no-cache' } = {}) {
  const extension = path.extname(filePath).toLowerCase();
  const stats = fs.statSync(filePath);
  res.writeHead(status, {
    'Content-Type': MIME[extension] ?? 'application/octet-stream',
    'Content-Length': stats.size,
    'Cache-Control': cache,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  if (method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

function sendNotFound(res, method) {
  if (fs.existsSync(notFoundPage)) {
    sendFile(res, notFoundPage, { status: 404, method });
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}

const server = http.createServer((req, res) => {
  const method = req.method ?? 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method not allowed');
    return;
  }

  let url;
  try {
    url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  // When testing a base-path build, serve only under that prefix.
  let publicPrefix = '';
  if (base) {
    if (pathname === '/' || pathname === base) {
      res.writeHead(301, { Location: `${base}/${url.search}` });
      res.end();
      return;
    }
    if (!pathname.startsWith(`${base}/`)) {
      sendNotFound(res, method);
      return;
    }
    pathname = pathname.slice(base.length);
    publicPrefix = base;
  }

  // Reject path traversal and null bytes.
  if (pathname.includes('\0')) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }
  const candidate = path.resolve(root, `.${pathname}`);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) {
    sendNotFound(res, method);
    return;
  }

  const cacheFor = (filePath) => {
    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      return 'public, max-age=31536000, immutable';
    }
    if (filePath.includes(`${path.sep}images${path.sep}`)) {
      return 'public, max-age=604800';
    }
    return 'no-cache';
  };

  if (pathname.endsWith('/')) {
    const indexFile = path.join(candidate, 'index.html');
    if (fs.existsSync(indexFile) && fs.statSync(indexFile).isFile()) {
      sendFile(res, indexFile, { method, cache: 'no-cache' });
      return;
    }
    sendNotFound(res, method);
    return;
  }

  if (fs.existsSync(candidate)) {
    const stats = fs.statSync(candidate);
    if (stats.isDirectory()) {
      const indexFile = path.join(candidate, 'index.html');
      if (fs.existsSync(indexFile)) {
        const location = `${publicPrefix}${pathname}/${url.search}`;
        res.writeHead(301, { Location: location });
        res.end();
        return;
      }
      sendNotFound(res, method);
      return;
    }
    if (stats.isFile()) {
      sendFile(res, candidate, { method, cache: cacheFor(candidate) });
      return;
    }
  }

  sendNotFound(res, method);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Set PORT to another value.`);
  } else {
    console.error(error);
  }
  process.exit(1);
});

server.listen(port, host, () => {
  console.log(`Troop 122 site running at http://${host}:${port}`);
});
