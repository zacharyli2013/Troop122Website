/**
 * Automated browser QA for the Troop 122 site.
 *
 * Requires a running production server (npm run preview) and a local Chrome.
 *   QA_BASE_URL=http://127.0.0.1:4173 CHROME_PATH="C:/.../chrome.exe" node scripts/qa.mjs
 *
 * Writes screenshots to qa-output/screens and a summary to qa-output/qa-report.json.
 * This is a support tool: manual keyboard / screen-reader review is still needed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import {
  ALL_PHOTOS,
  getMixedPhotoSequence,
  getPublishedPhotos,
} from '../src/content/photos.ts';
import { widthsFor } from '../src/lib/photos.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.env.QA_BASE_URL ?? 'http://127.0.0.1:4173').replace(/\/$/, '');
const CHROME =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.join(root, 'qa-output');
const shotDir = path.join(outDir, 'screens');
fs.mkdirSync(shotDir, { recursive: true });

const axeSource = fs.readFileSync(
  path.join(root, 'node_modules', 'axe-core', 'axe.min.js'),
  'utf8',
);

const published = getPublishedPhotos();
const mixedPhotos = getMixedPhotoSequence();
const heldIds = ALL_PHOTOS.filter((photo) => photo.status === 'hold').map((photo) => photo.id);

const report = { checks: [], axe: [], consoleErrors: [], notes: {}, screenshots: [] };
let failures = 0;

function check(name, pass, detail = '') {
  report.checks.push({ name, pass: Boolean(pass), detail: String(detail) });
  if (!pass) {
    failures += 1;
    console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
  } else {
    console.log(`pass  ${name}`);
  }
}

function section(title) {
  console.log(`\n=== ${title} ===`);
}

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

async function newPage(options = {}) {
  const context = await browser.newContext({
    viewport: options.viewport ?? { width: 1440, height: 900 },
    reducedMotion: options.reducedMotion,
    javaScriptEnabled: options.javaScriptEnabled ?? true,
    hasTouch: options.hasTouch ?? false,
    isMobile: options.isMobile ?? false,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      const text = message.text();
      const locationUrl = message.location().url ?? '';
      const thirdParty = /docs\.google\.com|googleusercontent|gstatic\.com|google\.com|chrome-extension:\/\/invalid/i.test(
        `${text} ${locationUrl}`,
      );
      // Ignore Google embed noise from the third-party iframe in headless Chrome.
      if (thirdParty) return;
      // The intentional 404 document reports its own 404 as a console error.
      if (
        /Failed to load resource/.test(text) &&
        /\/definitely-not-a-page\/?$/.test(page.url())
      ) {
        return;
      }
      errors.push(`console: ${text} @ ${locationUrl}`);
    }
  });
  page.__errors = errors;
  return page;
}

async function goto(page, url, wait = 600) {
  const response = await page.goto(`${BASE}${url}`, {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });
  await page.waitForSelector('main h1', { timeout: 15000 });
  await page.waitForTimeout(wait);
  return response;
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((resolve) => setTimeout(resolve, 250));
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 150));
  });
  await page.waitForTimeout(300);
}

async function screenshot(page, name, fullPage = false) {
  const file = path.join(shotDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage });
  report.screenshots.push(path.relative(root, file).replace(/\\/g, '/'));
}

async function axe(page, label) {
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    return await window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      },
      resultTypes: ['violations'],
    });
  });
  for (const violation of result.violations) {
    report.axe.push({
      label,
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 5).map((node) => ({
        target: node.target,
        html: node.html.slice(0, 220),
        failureSummary: (node.failureSummary ?? '').slice(0, 320),
      })),
    });
    console.log(`AXE ${label}: ${violation.id} [${violation.impact}] ${violation.nodes.length} node(s)`);
  }
  check(`axe: ${label} has no WCAG A/AA violations`, result.violations.length === 0, result.violations.map((v) => v.id).join(', '));
}

/* ------------------------------------------------------------------ */
/* 1. Routes, metadata, status codes, horizontal overflow              */
/* ------------------------------------------------------------------ */
section('Routes, metadata, and status codes');

const routeExpectations = [
  {
    path: '/',
    title: 'Troop 122 | Scouts BSA in Mill Creek, WA',
    canonical: 'https://troop122.org/',
    h1: 'Scouts lead the adventure.',
    nav: 'Home',
    robots: null,
  },
  {
    path: '/photos/',
    title: 'Photos | Troop 122',
    canonical: 'https://troop122.org/photos/',
    h1: 'Photos',
    nav: 'Photos',
    robots: null,
  },
  {
    path: '/calendar/',
    title: 'Calendar | Troop 122',
    canonical: 'https://troop122.org/calendar/',
    h1: 'Troop calendar',
    nav: 'Calendar',
    robots: null,
  },
  {
    path: '/history/',
    title: 'History | Troop 122',
    canonical: 'https://troop122.org/history/',
    h1: 'History',
    nav: 'History',
    robots: 'noindex, follow',
  },
  {
    path: '/join/',
    title: 'Visit or Join | Troop 122',
    canonical: 'https://troop122.org/join/',
    h1: 'Come see a meeting.',
    nav: 'Contact & Join',
    robots: null,
  },
  {
    path: '/definitely-not-a-page/',
    title: 'Page not found | Troop 122',
    canonical: null,
    h1: 'You’ve wandered off the trail.',
    nav: null,
    robots: 'noindex',
    status: 404,
  },
];

const desktop = await newPage({ viewport: { width: 1440, height: 900 } });

for (const route of routeExpectations) {
  const response = await goto(desktop, route.path);
  const info = await desktop.evaluate(() => {
    const robots = document.querySelector('meta[name="robots"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const h1s = [...document.querySelectorAll('h1')];
    const current = document.querySelector('.primary-nav [aria-current="page"]');
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((el) => Number(el.tagName[1]));
    let skipped = false;
    for (let i = 1; i < headings.length; i += 1) {
      if (headings[i] > headings[i - 1] + 1) skipped = true;
    }
    return {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
      canonical: canonical?.getAttribute('href') ?? null,
      robots: robots?.getAttribute('content') ?? null,
      h1s: h1s.map((h) => h.textContent?.trim() ?? ''),
      nav: current?.textContent?.trim() ?? null,
      headings,
      skipped,
      imagesWithoutAlt: document.querySelectorAll('img:not([alt])').length,
      forms: document.querySelectorAll('form,input,textarea,select').length,
      emptyLinks: [...document.querySelectorAll('a')].filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#').length,
    };
  });

  const expectedStatus = route.status ?? 200;
  check(`${route.path} returns ${expectedStatus}`, response?.status() === expectedStatus, `got ${response?.status()}`);
  check(`${route.path} title`, info.title === route.title, info.title);
  check(`${route.path} description present`, info.description.length > 40, `${info.description.length} chars`);
  check(`${route.path} canonical`, info.canonical === route.canonical, String(info.canonical));
  check(`${route.path} robots`, info.robots === route.robots, String(info.robots));
  check(`${route.path} one H1`, info.h1s.length === 1 && info.h1s[0] === route.h1, JSON.stringify(info.h1s));
  check(`${route.path} active nav`, info.nav === route.nav, String(info.nav));
  check(`${route.path} heading sequence`, !info.skipped, info.headings.join('>'));
  check(`${route.path} images have alt`, info.imagesWithoutAlt === 0, `${info.imagesWithoutAlt} missing`);
  check(`${route.path} has no forms or inputs`, info.forms === 0, `${info.forms}`);
  check(`${route.path} has no dead links`, info.emptyLinks === 0, `${info.emptyLinks}`);
  check(`${route.path} no runtime errors`, desktop.__errors.length === 0, desktop.__errors.join(' | '));
  desktop.__errors.length = 0;
}

// Server conventions.
const photosNoSlash = await desktop.request.get(`${BASE}/photos`, { maxRedirects: 0 });
check('/photos redirects to /photos/', photosNoSlash.status() === 301 && photosNoSlash.headers().location === '/photos/', `${photosNoSlash.status()} ${photosNoSlash.headers().location}`);
const unknownStatus = await desktop.request.get(`${BASE}/no-such-route/`);
check('unknown route returns HTTP 404', unknownStatus.status() === 404, String(unknownStatus.status()));
const robotsTxt = await desktop.request.get(`${BASE}/robots.txt`);
check('robots.txt allows crawling and points to sitemap', robotsTxt.status() === 200 && (await robotsTxt.text()).includes('Sitemap: https://troop122.org/sitemap.xml'));
const sitemap = await desktop.request.get(`${BASE}/sitemap.xml`);
const sitemapText = await sitemap.text();
check(
  'sitemap includes Home, Photos, Calendar, Join and excludes History/404',
  sitemapText.includes('https://troop122.org/</loc>') &&
    sitemapText.includes('/photos/</loc>') &&
    sitemapText.includes('/calendar/</loc>') &&
    sitemapText.includes('/join/</loc>') &&
    !sitemapText.includes('/history/') &&
  !sitemapText.includes('/404'),
);

// Every icon / manifest / social image referenced by the document head exists.
await goto(desktop, '/');
const headAssets = await desktop.evaluate(() =>
  [
    ...document.querySelectorAll(
      'link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]',
    ),
  ].map((link) => link.getAttribute('href') ?? ''),
);
check('head icon and manifest links are present', headAssets.length >= 5, `${headAssets.length}`);
let missingHeadAssets = [];
for (const href of [...new Set(headAssets), '/images/og-image.jpg']) {
  const assetResponse = await desktop.request.get(`${BASE}${href}`);
  if (assetResponse.status() !== 200) missingHeadAssets.push(`${href} (${assetResponse.status()})`);
}
check('all head icon, manifest, and social image URLs resolve', missingHeadAssets.length === 0, missingHeadAssets.join(', '));

// Client-side metadata updates + focus management.
await goto(desktop, '/');
await desktop.click('.primary-nav a[href="/photos/"]');
await desktop.waitForTimeout(400);
check('client nav updates title', (await desktop.title()) === 'Photos | Troop 122', await desktop.title());
check(
  'client nav updates canonical',
  (await desktop.getAttribute('link[rel="canonical"]', 'href')) === 'https://troop122.org/photos/',
);
check('client nav moves focus to main', await desktop.evaluate(() => document.activeElement?.id === 'main'));
check('client nav scrolls to top', await desktop.evaluate(() => window.scrollY === 0));
await desktop.click('.primary-nav a[href="/history/"]');
await desktop.waitForTimeout(400);
check('client nav adds noindex on History', (await desktop.getAttribute('meta[name="robots"]', 'content')) === 'noindex, follow');
await desktop.click('.primary-nav a[href="/"]');
await desktop.waitForTimeout(400);
check('client nav removes noindex on Home', (await desktop.locator('meta[name="robots"]').count()) === 0);
await desktop.click('.primary-nav a[href="/join/"]');
await desktop.waitForTimeout(300);
check('header nav reaches Contact & Join', desktop.url().endsWith('/join/'));
desktop.__errors.length = 0;

/* ------------------------------------------------------------------ */
/* 2. External links, phone/email handlers                             */
/* ------------------------------------------------------------------ */
section('Links and handlers');

for (const route of ['/', '/photos/', '/calendar/', '/join/', '/history/']) {
  await goto(desktop, route);
  const links = await desktop.evaluate(() =>
    [...document.querySelectorAll('a[target="_blank"][href^="http"]')].map((a) => ({
      href: a.getAttribute('href') ?? '',
      rel: a.getAttribute('rel') ?? '',
      name:
        a.getAttribute('aria-label') ??
        `${a.textContent?.replace(/\s+/g, ' ').trim() ?? ''}`,
    })),
  );
  check(
    `${route} external links are safe and announce new tab`,
    links.every((l) => /^https:\/\//.test(l.href) && l.rel.includes('noopener') && /opens in a new tab/i.test(l.name)),
    JSON.stringify(links.filter((l) => !/opens in a new tab/i.test(l.name)).slice(0, 2)),
  );
  check(`${route} has at least one labeled external link`, links.length > 0, `${links.length}`);
}

await goto(desktop, '/join/');
check(
  'phone link uses tel: handler with accessible name',
  (await desktop.getAttribute('a.contact-row[href^="tel:"]', 'href')) === 'tel:+15417601347' &&
    (await desktop.getAttribute('a.contact-row[href^="tel:"]', 'aria-label')) === 'Call (541) 760-1347 — Seshagiri Duvvuri',
);
check(
  'email link uses mailto: with subject and no body',
  (await desktop.getAttribute('a.contact-row[href^="mailto:"]', 'href')) ===
    'mailto:neelima.sesha@gmail.com?subject=Troop%20122%20visit%20inquiry' &&
    (await desktop.getAttribute('a.contact-row[href^="mailto:"]', 'aria-label')) ===
      'Email neelima.sesha@gmail.com — Seshagiri Duvvuri',
);
const hours = await desktop.evaluate(() => document.querySelectorAll('.meeting-card__time').length);
const address = await desktop.locator('.meeting-card__address').innerText();
check('Join shows meeting time and full address', hours === 1 && address.includes('621 164th Street SE') && address.includes('Bothell, WA 98012'));
check('Join has three ordered steps', (await desktop.locator('ol.steps > li').count()) === 3);
check('Join omits unconfirmed first-visit notes', !(await desktop.content()).includes('Before you come'));
check('Directions link opens Google Maps', (await desktop.getAttribute('.meeting-card__cta', 'href'))?.startsWith('https://www.google.com/maps/search/') ?? false);

await goto(desktop, '/photos/');
const summary = await desktop.locator('.page-header__count').innerText();
check('Photos count is generated from published photos', summary === '33 photos', summary);
check(
  'Photos page has no album controls, headings, or album wording',
  await desktop.evaluate(
    () =>
      document.querySelectorAll('.filter-bar, .filter-chip, .album-group').length === 0 &&
      !/album/i.test(document.querySelector('main')?.innerText ?? ''),
  ),
);
check(
  'Photos page shows one gallery list',
  (await desktop.locator('.gallery').count()) === 1 &&
    (await desktop.locator('.gallery-rows, .gallery-fallback').count()) === 1,
);
const html = await desktop.content();
check('held photo IDs are absent from the public Photos HTML', heldIds.every((id) => !html.includes(id)), heldIds.join(','));
const heldFiles = fs.readdirSync(path.join(root, 'public', 'images', 'photos')).filter((file) => heldIds.some((id) => file.includes(id)));
check('no derivatives exist on disk for held photos', heldFiles.length === 0, heldFiles.join(','));
const expectedDerivativeCount = published.reduce(
  (total, photo) => total + widthsFor(photo).length * 2,
  0,
);
check(
  'all 33 published photos have all responsive derivatives',
  fs.readdirSync(path.join(root, 'public', 'images', 'photos')).length === expectedDerivativeCount,
  `${fs.readdirSync(path.join(root, 'public', 'images', 'photos')).length} files (expected ${expectedDerivativeCount})`,
);
const thumbCount = await desktop.locator('.gallery-thumb').count();
check('All view shows 33 thumbnails', thumbCount === 33, String(thumbCount));
check('gallery has no album section headings', (await desktop.locator('.album-group').count()) === 0);
const allHrefs = await desktop
  .locator('.gallery-thumb')
  .evaluateAll((elements) => elements.map((element) => element.getAttribute('href') ?? ''));
check(
  'All photos are mixed in one gallery in the documented round-robin order',
  allHrefs.length === 33 &&
    allHrefs.every((href, index) =>
      href.includes(`-${mixedPhotos[index].album}-${mixedPhotos[index].id}-`),
    ),
  allHrefs.slice(0, 6).map((href) => href.split('/').pop()).join(', '),
);
const headerLogo = await desktop.locator('.wordmark img.bsa-logo').evaluate((element) => ({
  src: element.getAttribute('src'),
  loaded: element.complete && element.naturalWidth > 0,
}));
check('header uses the supplied BSA logo', headerLogo.src === '/images/bsa-logo.png' && headerLogo.loaded, JSON.stringify(headerLogo));
const oldFavicon = await desktop.request.get(`${BASE}/favicon.svg`);
check('the retired custom SVG favicon is no longer served', oldFavicon.status() === 404, String(oldFavicon.status()));

// Footer facts consistency.
const footerText = await desktop.locator('.site-footer').innerText();
check('footer lists time, address, phone, email, affiliation', ['Tuesdays · 6:45–8:30 PM', '621 164th Street SE', '(541) 760-1347', 'neelima.sesha@gmail.com', 'Boy Scouts of America, Mount Baker Council'].every((t) => footerText.includes(t)));

/* ------------------------------------------------------------------ */
/* 3. Keyboard basics: skip link                                      */
/* ------------------------------------------------------------------ */
section('Skip link');
await goto(desktop, '/');
await desktop.keyboard.press('Tab');
check('first Tab reaches skip link', await desktop.evaluate(() => document.activeElement?.classList.contains('skip-link')));
await desktop.keyboard.press('Enter');
await desktop.waitForTimeout(150);
check('skip link moves focus to main', await desktop.evaluate(() => document.activeElement?.id === 'main'));

/* ------------------------------------------------------------------ */
/* 4. Photos: one mixed gallery, URL state, and lightbox              */
/* ------------------------------------------------------------------ */
section('Photo gallery, URL state, and lightbox');
const photosPage = await newPage({ viewport: { width: 1440, height: 900 } });
await goto(photosPage, '/photos/');
const firstPhoto = mixedPhotos[0];
const secondPhoto = mixedPhotos[1];
const lastPhoto = mixedPhotos[mixedPhotos.length - 1];

// Scroll to the gallery before opening so we can verify scroll preservation.
await photosPage.evaluate(() => {
  const gallery = document.getElementById('gallery-start');
  if (gallery) window.scrollTo(0, gallery.getBoundingClientRect().top + window.scrollY - 100);
});
await photosPage.waitForTimeout(200);
const scrollBeforeOpen = await photosPage.evaluate(() => window.scrollY);
await photosPage.locator('.gallery-thumb').first().click();
await photosPage.waitForSelector('.lightbox', { timeout: 5000 });
await photosPage.waitForTimeout(300);
check('opening a photo sets only the photo param', photosPage.url().endsWith(`/photos/?photo=${firstPhoto.id}`), photosPage.url());
check('lightbox opens as a labelled modal dialog', (await photosPage.getAttribute('.lightbox', 'role')) === 'dialog' && (await photosPage.getAttribute('.lightbox', 'aria-modal')) === 'true' && (await photosPage.getAttribute('.lightbox', 'aria-label')) === 'Photo viewer');
check('focus moves to Close when the lightbox opens', await photosPage.evaluate(() => document.activeElement?.getAttribute('aria-label') === 'Close photo viewer'));
check('background #site becomes inert', await photosPage.evaluate(() => document.getElementById('site')?.inert === true));
check('body scroll is locked', await photosPage.evaluate(() => getComputedStyle(document.documentElement).overflow === 'hidden'));
check('counter reflects the one gallery sequence (1 of 33)', (await photosPage.locator('.lightbox__caption').innerText()).includes('1 of 33'));
check(
  'lightbox caption shows no album label',
  !/Troop Meetings|Rifle Campout|Turkey Shoot|COPE|OA 2026/i.test(
    await photosPage.locator('.lightbox__caption').innerText(),
  ),
);
check('previous is disabled at the start and next is enabled', await photosPage.evaluate(() => {
  const prev = document.querySelector('.lightbox__stage .lightbox__nav--prev');
  const next = document.querySelector('.lightbox__stage .lightbox__nav--next');
  return prev?.disabled === true && next?.disabled === false;
}));

const historyBeforeArrow = await photosPage.evaluate(() => history.length);
await photosPage.keyboard.press('ArrowRight');
await photosPage.waitForTimeout(350);
check('ArrowRight moves to the next photo and updates the URL', photosPage.url().endsWith(`/photos/?photo=${secondPhoto.id}`), photosPage.url());
check('lightbox image alt follows the current photo', (await photosPage.getAttribute('.lightbox__image-area img', 'alt')) === secondPhoto.alt);
check('arrow navigation replaces the photo history entry', (await photosPage.evaluate(() => history.length)) === historyBeforeArrow);
check('live region announces photo position and alt', (await photosPage.locator('.lightbox [role="status"]').last().innerText()).includes(`Photo 2 of 33: ${secondPhoto.alt}`));

await photosPage.keyboard.press('End');
await photosPage.waitForTimeout(300);
check('End jumps to the last photo', photosPage.url().endsWith(`/photos/?photo=${lastPhoto.id}`), photosPage.url());
check('next is disabled at the end', await photosPage.evaluate(() => document.querySelector('.lightbox__stage .lightbox__nav--next')?.disabled === true));
await photosPage.keyboard.press('ArrowRight');
await photosPage.waitForTimeout(150);
check('ArrowRight does not wrap past the last photo', photosPage.url().endsWith(`photo=${lastPhoto.id}`));
await photosPage.keyboard.press('Home');
await photosPage.waitForTimeout(300);
check('Home jumps to the first photo', photosPage.url().endsWith(`photo=${firstPhoto.id}`));
check('previous is disabled at the first photo', await photosPage.evaluate(() => document.querySelector('.lightbox__stage .lightbox__nav--prev')?.disabled === true));

// Tab trap check.
const focusTrail = [];
for (let i = 0; i < 6; i += 1) {
  await photosPage.keyboard.press('Tab');
  focusTrail.push(await photosPage.evaluate(() => Boolean(document.activeElement?.closest('.lightbox'))));
}
check('Tab is trapped inside the dialog', focusTrail.every(Boolean), focusTrail.join(','));

await photosPage.keyboard.press('Escape');
await photosPage.waitForTimeout(400);
check('Escape closes the lightbox and removes the photo param', photosPage.url().endsWith('/photos/'), photosPage.url());
check('closing restores focus to the last-viewed thumbnail', await photosPage.evaluate((id) => {
  const active = document.activeElement;
  return Boolean(active && active.classList.contains('gallery-thumb') && active.getAttribute('href')?.includes(id));
}, firstPhoto.id));
check('scroll position is preserved after closing', Math.abs((await photosPage.evaluate(() => window.scrollY)) - scrollBeforeOpen) <= 1, `${scrollBeforeOpen} -> ${await photosPage.evaluate(() => window.scrollY)}`);
check('background is interactive again after closing', await photosPage.evaluate(() => document.getElementById('site')?.inert === false && getComputedStyle(document.documentElement).overflow !== 'hidden'));

// Browser Back closes the lightbox instead of leaving Photos.
await photosPage.locator('.gallery-thumb').nth(1).click();
await photosPage.waitForSelector('.lightbox');
await photosPage.waitForTimeout(200);
await photosPage.goBack();
await photosPage.waitForTimeout(400);
check('browser Back closes the lightbox but stays on Photos', photosPage.url().endsWith('/photos/') && (await photosPage.locator('.lightbox').count()) === 0, photosPage.url());
check('Back-close restores focus to the thumbnail', await photosPage.evaluate((id) => document.activeElement?.getAttribute('href')?.includes(id) === true, secondPhoto.id));
await photosPage.goForward();
await photosPage.waitForTimeout(400);
check('browser Forward reopens the photo', (await photosPage.locator('.lightbox').count()) === 1 && photosPage.url().includes(`photo=${secondPhoto.id}`));
await photosPage.keyboard.press('Escape');
await photosPage.waitForTimeout(350);

// Direct link + close behaviour.
await goto(photosPage, `/photos/?photo=${secondPhoto.id}`);
await photosPage.waitForSelector('.lightbox', { timeout: 5000 });
await photosPage.waitForTimeout(250);
check('direct photo link opens the lightbox', (await photosPage.locator('.lightbox').count()) === 1 && (await photosPage.locator('.lightbox__caption').innerText()).includes('2 of 33'));
await photosPage.locator('.lightbox__close').click();
await photosPage.waitForTimeout(450);
check('direct-link close removes the photo param', photosPage.url().endsWith('/photos/'), photosPage.url());
check('direct-link close moves focus into the gallery', await photosPage.evaluate(() => {
  const active = document.activeElement;
  return Boolean(active && (active.classList.contains('gallery-thumb') || active.id === 'gallery-start'));
}));

// Old album links and invalid photo values normalize to the one gallery.
await goto(photosPage, `/photos/?album=rifle-campout&photo=${secondPhoto.id}`);
await photosPage.waitForSelector('.lightbox', { timeout: 5000 });
await photosPage.waitForTimeout(500);
check(
  'old album links are normalized to the one gallery while keeping a valid photo',
  photosPage.url().endsWith(`/photos/?photo=${secondPhoto.id}`) &&
    (await photosPage.locator('.lightbox').count()) === 1 &&
    (await photosPage.locator('.lightbox__caption').innerText()).includes('2 of 33'),
  photosPage.url(),
);
await photosPage.keyboard.press('Escape');
await photosPage.waitForTimeout(300);
await goto(photosPage, '/photos/?album=not-real');
await photosPage.waitForTimeout(500);
check('old album-only links normalize to /photos/', photosPage.url().endsWith('/photos/') && (await photosPage.locator('.gallery-thumb').count()) === 33 && (await photosPage.locator('.lightbox').count()) === 0, photosPage.url());
await goto(photosPage, '/photos/?photo=99999999999');
await photosPage.waitForTimeout(500);
check('invalid photo is removed from the URL', photosPage.url().endsWith('/photos/') && (await photosPage.locator('.lightbox').count()) === 0 && (await photosPage.locator('.gallery-thumb').count()) === 33, photosPage.url());
await goto(photosPage, `/photos/?photo=${heldIds[0]}`);
await photosPage.waitForTimeout(500);
check('held photo IDs cannot open the lightbox', photosPage.url().endsWith('/photos/') && (await photosPage.locator('.lightbox').count()) === 0, photosPage.url());

// All-view lightbox navigation follows the mixed sequence.
await goto(photosPage, `/photos/?photo=${mixedPhotos[0].id}`);
await photosPage.waitForSelector('.lightbox');
await photosPage.waitForTimeout(250);
check(
  'All-view photo deep link opens in the mixed 33-photo sequence',
  (await photosPage.locator('.lightbox__caption').innerText()).includes('1 of 33'),
);
await photosPage.keyboard.press('ArrowRight');
await photosPage.waitForTimeout(350);
check(
  'ArrowRight moves to the next photo in the mixed 33-photo sequence',
  photosPage.url().endsWith(`/photos/?photo=${mixedPhotos[1].id}`) &&
    (await photosPage.getAttribute('.lightbox__image-area img', 'alt')) === mixedPhotos[1].alt,
  photosPage.url(),
);
await photosPage.keyboard.press('Escape');
await photosPage.waitForTimeout(300);

await photosPage.close();

/* ------------------------------------------------------------------ */
/* 5. Mobile menu / drawer                                            */
/* ------------------------------------------------------------------ */
section('Mobile drawer');

const mobile = await newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
await goto(mobile, '/');
check('desktop nav is hidden below 1024', !(await mobile.locator('.primary-nav').isVisible()));
check('mobile menu toggle is visible', await mobile.locator('.menu-toggle').isVisible());
await mobile.locator('.menu-toggle').click();
await mobile.waitForTimeout(300);
check('menu opens as a disclosure', await mobile.evaluate(() => document.querySelector('details.mobile-nav')?.open === true));
check('menu toggle exposes expanded state', (await mobile.getAttribute('.menu-toggle', 'aria-expanded')) === 'true');
check('drawer is visible', await mobile.locator('.drawer').isVisible());
check('drawer focus starts on Close', await mobile.evaluate(() => document.activeElement?.getAttribute('aria-label') === 'Close menu'));
check('background main/footer are inert while drawer is open', await mobile.evaluate(() => document.getElementById('main')?.inert === true && document.querySelector('.site-footer')?.inert === true));
check('body scroll is locked while drawer is open', await mobile.evaluate(() => document.body.style.overflow === 'hidden'));

let drawerTrap = true;
for (let i = 0; i < 14; i += 1) {
  await mobile.keyboard.press('Tab');
  const inside = await mobile.evaluate(() => Boolean(document.activeElement?.closest('.drawer')));
  if (!inside) drawerTrap = false;
}
check('Tab is trapped inside the drawer', drawerTrap);
await axe(mobile, 'mobile drawer open');
await screenshot(mobile, 'drawer-390');

await mobile.keyboard.press('Escape');
await mobile.waitForTimeout(350);
check('Escape closes the drawer', await mobile.evaluate(() => document.querySelector('details.mobile-nav')?.open === false));
check('Escape returns focus to the Menu button', await mobile.evaluate(() => document.activeElement?.classList.contains('menu-toggle')));
check('background is no longer inert and scroll unlocks', await mobile.evaluate(() => document.getElementById('main')?.inert === false && document.body.style.overflow !== 'hidden'));

await mobile.locator('.menu-toggle').click();
await mobile.waitForTimeout(250);
await mobile.locator('.drawer__nav a[href="/join/"]').click();
await mobile.waitForTimeout(500);
check('drawer link navigates and closes the drawer', mobile.url().endsWith('/join/') && (await mobile.evaluate(() => document.querySelector('details.mobile-nav')?.open === false)));
check('route change moves focus to main', await mobile.evaluate(() => document.activeElement?.id === 'main'));

await mobile.locator('.menu-toggle').click();
await mobile.waitForTimeout(250);
await mobile.setViewportSize({ width: 1280, height: 800 });
await mobile.waitForTimeout(400);
check('resizing to desktop closes the drawer', await mobile.evaluate(() => document.querySelector('details.mobile-nav')?.open === false && document.body.style.overflow !== 'hidden'));
await mobile.setViewportSize({ width: 390, height: 844 });
await mobile.waitForTimeout(200);
// At 640-1023px the drawer is 360px wide, leaving a clickable backdrop.
await mobile.setViewportSize({ width: 768, height: 1024 });
await mobile.waitForTimeout(200);
await mobile.locator('.menu-toggle').click();
await mobile.waitForTimeout(250);
await mobile.locator('.drawer-backdrop').click({ position: { x: 12, y: 300 } });
await mobile.waitForTimeout(350);
check('backdrop click closes the drawer and refocuses Menu', await mobile.evaluate(() => document.querySelector('details.mobile-nav')?.open === false && document.activeElement?.classList.contains('menu-toggle')));
await mobile.setViewportSize({ width: 390, height: 844 });
await mobile.waitForTimeout(200);

/* ------------------------------------------------------------------ */
/* 6. Mobile lightbox controls                                        */
/* ------------------------------------------------------------------ */
section('Mobile lightbox');
await goto(mobile, `/photos/?photo=${secondPhoto.id}`);
await mobile.waitForSelector('.lightbox');
await mobile.waitForTimeout(300);
check('side arrows are hidden on mobile', await mobile.evaluate(() => getComputedStyle(document.querySelector('.lightbox__stage .lightbox__nav--prev')).display === 'none'));
check('mobile bottom controls are visible with counter', await mobile.locator('.lightbox__mobile-controls').isVisible() && (await mobile.locator('.lightbox__mobile-count').innerText()).trim() === '2 of 33');
check('mobile next/prev buttons have 48px targets', await mobile.evaluate(() => [...document.querySelectorAll('.lightbox__mobile-controls .lightbox__nav')].every((b) => b.getBoundingClientRect().width >= 48 && b.getBoundingClientRect().height >= 48)));
await axe(mobile, 'mobile lightbox open');
await screenshot(mobile, 'lightbox-390');
await mobile.locator('.lightbox__mobile-controls button[aria-label="Next photo"]').click();
await mobile.waitForTimeout(350);
check('mobile Next button navigates', mobile.url().endsWith(`photo=${mixedPhotos[2].id}`), mobile.url());
await mobile.keyboard.press('Escape');
await mobile.waitForTimeout(300);
check('mobile lightbox closes with Escape', (await mobile.locator('.lightbox').count()) === 0);

/* ------------------------------------------------------------------ */
/* 7. No-JavaScript fallback                                          */
/* ------------------------------------------------------------------ */
section('No-JavaScript fallback');
const noJs = await newPage({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
await noJs.goto(`${BASE}/photos/`, { waitUntil: 'load' });
await noJs.waitForTimeout(400);
check('no-JS: all 33 photos render in the fallback gallery', (await noJs.locator('.gallery-thumb').count()) === 33, String(await noJs.locator('.gallery-thumb').count()));
check('no-JS: thumbnails link directly to full JPEGs', await noJs.evaluate(() => [...document.querySelectorAll('.gallery-thumb')].every((a) => a.getAttribute('href')?.endsWith('.jpg') && a.getAttribute('target') === '_blank')));
check('no-JS: no album filter controls are rendered', (await noJs.locator('.filter-chip').count()) === 0);
check('no-JS: no lightbox dialog is shown', (await noJs.locator('.lightbox').count()) === 0);
await noJs.goto(`${BASE}/`, { waitUntil: 'load' });
check('no-JS: Home content is present', (await noJs.locator('h1').innerText()).includes('Scouts lead the adventure.') && (await noJs.locator('.hero__facts').innerText()).includes('Tuesdays · 6:45–8:30 PM'));
await noJs.goto(`${BASE}/calendar/`, { waitUntil: 'load' });
check('no-JS: calendar iframe and direct link still render', (await noJs.locator('iframe.calendar-frame__iframe').count()) === 1 && (await noJs.locator('.calendar-frame__toolbar a[target="_blank"]').count()) === 1);
await noJs.setViewportSize({ width: 390, height: 844 });
await noJs.goto(`${BASE}/`, { waitUntil: 'load' });
await noJs.locator('.menu-toggle').click();
await noJs.waitForTimeout(250);
check('no-JS: native details menu opens and shows all five links', await noJs.evaluate(() => document.querySelector('details.mobile-nav')?.open === true && document.querySelectorAll('.drawer__nav a').length === 5 && document.querySelector('.drawer__nav a')?.getClientRects().length > 0));
await noJs.close();

/* ------------------------------------------------------------------ */
/* 8. Calendar specifics                                              */
/* ------------------------------------------------------------------ */
section('Calendar');
const calendarPage = await newPage({ viewport: { width: 1440, height: 1000 } });
await goto(calendarPage, '/calendar/');
check('calendar iframe has descriptive title', (await calendarPage.getAttribute('iframe.calendar-frame__iframe', 'title')) === 'Troop 122 calendar of events (Google Sheets)');
const iframeSrc = await calendarPage.getAttribute('iframe.calendar-frame__iframe', 'src');
check(
  'calendar embed uses the clean view-only Drive preview URL (no edit interface)',
  iframeSrc === 'https://drive.google.com/file/d/1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp/preview',
  iframeSrc ?? '',
);
check('calendar toolbar external link opens the sheet in a new tab', await calendarPage.evaluate(() => {
  const a = document.querySelector('.calendar-frame__toolbar a[target="_blank"]');
  return Boolean(a && a.getAttribute('href')?.includes('docs.google.com/spreadsheets/d/1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp') && a.getAttribute('aria-label')?.includes('opens in a new tab'));
}));
check('always-visible helper link is present outside the iframe', (await calendarPage.locator('.calendar-helper a[target="_blank"]').count()) === 1);
check('calendar toolbar shows the source sheet title', (await calendarPage.locator('.calendar-frame__title').innerText()).includes('2027 Troop 122 Calendar of Events'));
check('calendar page does not duplicate event dates', (await calendarPage.locator('main table').count()) === 0);
const embedHeightDesktop = await calendarPage.locator('.calendar-frame__embed').evaluate((el) => el.getBoundingClientRect().height);
check('calendar embed reserves at least 680px on desktop', embedHeightDesktop >= 680, `${embedHeightDesktop}px`);
// Let the third-party iframe try to load.
let googleFrame = null;
try {
  await calendarPage.waitForTimeout(5000);
  googleFrame = calendarPage.frames().find((frame) =>
    /docs\.google\.com|drive\.google\.com/.test(frame.url()),
  );
  if (googleFrame) {
    const frameText = await googleFrame.locator('body').innerText({ timeout: 8000 }).catch(() => '');
    report.notes.calendarFrame = {
      url: googleFrame.url().slice(0, 160),
      textSample: frameText.replace(/\s+/g, ' ').slice(0, 500),
    };
    console.log('Google frame text sample:', report.notes.calendarFrame.textSample);
  } else {
    report.notes.calendarFrame = { url: null, note: 'Google iframe did not attach in headless QA' };
  }
} catch (error) {
  report.notes.calendarFrame = { url: googleFrame?.url() ?? null, error: error.message.slice(0, 200) };
}
await autoScroll(calendarPage);
await screenshot(calendarPage, 'calendar-1440-full', true);

await goto(mobile, '/calendar/');
check('mobile calendar shows direct-open callout first', await mobile.locator('.calendar-callout').isVisible());
check('mobile calendar callout button comes before the embed in DOM order', await mobile.evaluate(() => {
  const callout = document.querySelector('.calendar-callout');
  const frame = document.querySelector('.calendar-frame');
  return Boolean(callout && frame && (callout.compareDocumentPosition(frame) & Node.DOCUMENT_POSITION_FOLLOWING));
}));
const embedHeightMobile = await mobile.locator('.calendar-frame__embed').evaluate((el) => el.getBoundingClientRect().height);
check('mobile calendar embed is 460px tall', Math.round(embedHeightMobile) === 460, `${embedHeightMobile}px`);
await screenshot(mobile, 'calendar-390-full', true);

/* ------------------------------------------------------------------ */
/* 9. Home / History / Join / 404 content checks and screenshots       */
/* ------------------------------------------------------------------ */
section('Page content and screenshots');
await goto(desktop, '/');
check('Home hero facts present', (await desktop.locator('.hero__facts').innerText()).includes('Tuesdays · 6:45–8:30 PM') && (await desktop.locator('.hero__facts').innerText()).includes('North Creek Presbyterian Church'));
check(
  'Home has five curated preview tiles linking to their photos',
  (await desktop.locator('.mosaic .photo-tile').count()) === 5 &&
    (await desktop
      .locator('.mosaic .photo-tile')
      .evaluateAll((els) =>
        els.every((el) => /^\/photos\/\?photo=\d+$/.test(el.getAttribute('href') ?? '')),
      )),
);
check('Home has no firearm imagery or firearm photo IDs', await desktop.evaluate(() => {
  const forbidden = ['82379016922', '82499530925', '82499530932', '82499530934', '82112880345', '82112880351', '82112880354', '82112880356', '82112880359', '82116519598', '82116519600', '82116519602', '82116519603', '82116523164', '82116523210', '81756502417', '81756502418'];
  const imgs = [...document.querySelectorAll('main img')];
  return imgs.every((img) => !forbidden.some((id) => (img.currentSrc || img.src).includes(id)));
}));
check('Home has all three primary CTAs to /join/', (await desktop.locator('main a[href="/join/"]').count()) >= 3);
await autoScroll(desktop);
const homeImages = await desktop.evaluate(() => [...document.querySelectorAll('main img')].map((img) => ({ src: img.currentSrc.split('/').pop(), ok: img.complete && img.naturalWidth > 0 })));
check('all Home images load', homeImages.every((img) => img.ok), JSON.stringify(homeImages.filter((img) => !img.ok)));
const homeResources = await desktop.evaluate(() => {
  const entries = performance.getEntriesByType('resource');
  const fonts = entries.filter((entry) => entry.name.includes('.woff2')).map((entry) => entry.name.split('/').pop());
  const images = entries.filter((entry) => entry.initiatorType === 'img' || /\.(webp|jpg|png)(\?|$)/.test(entry.name)).map((entry) => ({ name: entry.name.split('/').pop(), size: entry.transferSize }));
  return { fonts: [...new Set(fonts)], images };
});
report.notes.homeResources = homeResources;
console.log('Home fonts loaded:', homeResources.fonts.join(', '));
check('Home loads at most five font files', homeResources.fonts.length <= 5, `${homeResources.fonts.length}`);
await screenshot(desktop, 'home-1440-hero');
await screenshot(desktop, 'home-1440-full', true);

await goto(desktop, '/photos/');
await autoScroll(desktop);
const galleryImages = await desktop.evaluate(() => [...document.querySelectorAll('.gallery-thumb img')].map((img) => ({ src: img.currentSrc.split('/').pop(), ok: img.complete && img.naturalWidth > 0 })));
check('all 33 gallery images load', galleryImages.length === 33 && galleryImages.every((img) => img.ok), `${galleryImages.filter((img) => img.ok).length}/33 loaded`);
await screenshot(desktop, 'photos-1440-full', true);

await goto(desktop, '/history/');
const historyMain = await desktop.locator('main').innerText();
check('History main content contains no invented dates', !historyMain.includes('2001') && !/\b(19|20)\d\d\b/.test(historyMain));
check('History empty state has an H2 and a contact link', (await desktop.locator('main h2').count()) === 1 && (await desktop.locator('main a[href="/join/"]').count()) === 1);
await screenshot(desktop, 'history-1440-full', true);

await goto(desktop, '/join/');
await screenshot(desktop, 'join-1440-full', true);

await goto(desktop, '/definitely-not-a-page/');
await screenshot(desktop, 'notfound-1440-full', true);

await goto(desktop, '/');
await autoScroll(desktop);
await screenshot(desktop, 'home-1440-full-scrolled', true);

// Responsive screenshots.
for (const [name, viewport] of [
  ['home-390', { width: 390, height: 844 }],
  ['home-768', { width: 768, height: 1024 }],
  ['home-1920', { width: 1920, height: 1080 }],
]) {
  const page = await newPage({ viewport });
  await goto(page, '/');
  await autoScroll(page);
  await screenshot(page, `${name}-full`, true);
  await page.close();
}
for (const [name, viewport] of [
  ['photos-390', { width: 390, height: 844 }],
  ['photos-768', { width: 768, height: 1024 }],
]) {
  const page = await newPage({ viewport });
  await goto(page, '/photos/');
  await autoScroll(page);
  await screenshot(page, `${name}-full`, true);
  await page.close();
}
for (const [name, viewport] of [
  ['join-390', { width: 390, height: 844 }],
  ['history-390', { width: 390, height: 844 }],
  ['notfound-390', { width: 390, height: 844 }],
]) {
  const page = await newPage({ viewport });
  await goto(page, `/${name.split('-')[0] === 'notfound' ? 'definitely-not-a-page/' : `${name.split('-')[0]}/`}`);
  await autoScroll(page);
  await screenshot(page, `${name}-full`, true);
  await page.close();
}

/* ------------------------------------------------------------------ */
/* 10. Horizontal overflow across viewports                            */
/* ------------------------------------------------------------------ */
section('Responsive overflow');
const viewports = [
  { width: 360, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];
const overflowPage = await newPage({ viewport: { width: 360, height: 640 } });
for (const viewport of viewports) {
  await overflowPage.setViewportSize(viewport);
  for (const route of ['/', '/photos/', '/calendar/', '/history/', '/join/', '/definitely-not-a-page/']) {
    await goto(overflowPage, route, 350);
    const metrics = await overflowPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      bodyScrollWidth: document.body.scrollWidth,
    }));
    check(
      `no horizontal page scroll at ${viewport.width}px on ${route}`,
      metrics.scrollWidth <= metrics.innerWidth + 1,
      `scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth}`,
    );
  }
}
await overflowPage.close();

/* ------------------------------------------------------------------ */
/* 11. Reduced motion                                                 */
/* ------------------------------------------------------------------ */
section('Reduced motion');
const reduced = await newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await goto(reduced, '/');
const reducedInfo = await reduced.evaluate(() => {
  const img = document.querySelector('.photo-tile__img');
  return {
    matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
    transition: img ? getComputedStyle(img).transitionDuration : '',
  };
});
check('reduced motion disables tile transitions', reducedInfo.matches && /^0(\.0+1)?m?s?$/.test(reducedInfo.transition) || parseFloat(reducedInfo.transition) < 0.01, JSON.stringify(reducedInfo));
await reduced.close();

/* ------------------------------------------------------------------ */
/* 12. Runtime errors summary                                          */
/* ------------------------------------------------------------------ */
section('Console/page errors');
report.consoleErrors = errorsFrom(desktop, mobile, photosPage, calendarPage, noJs, reduced);

function errorsFrom(...pages) {
  return pages.flatMap((page) => (page.__errors ?? []).map((error) => ({ error }))).map((entry) => entry.error);
}

check('no page or console errors across tested pages', report.consoleErrors.length === 0, report.consoleErrors.join(' | '));

/* ------------------------------------------------------------------ */
/* 13. Final screenshots of the gallery and lightbox                   */
/* ------------------------------------------------------------------ */
await goto(desktop, '/photos/');
await autoScroll(desktop);
await screenshot(desktop, 'photos-1440-gallery', true);
await desktop.locator('.gallery-thumb').first().click();
await desktop.waitForSelector('.lightbox');
await desktop.waitForTimeout(500);
await screenshot(desktop, 'lightbox-1440');
await desktop.keyboard.press('Escape');

/* ------------------------------------------------------------------ */
/* 14. Axe accessibility scans                                        */
/* ------------------------------------------------------------------ */
section('Axe accessibility scans');

for (const route of ['/', '/photos/', '/calendar/', '/history/', '/join/', '/definitely-not-a-page/']) {
  await goto(desktop, route, 450);
  await axe(desktop, `desktop ${route}`);
}
await goto(desktop, '/photos/');
await desktop.locator('.gallery-thumb').first().click();
await desktop.waitForSelector('.lightbox');
await desktop.waitForTimeout(300);
await axe(desktop, 'desktop lightbox open');
await desktop.keyboard.press('Escape');

for (const route of ['/', '/photos/', '/calendar/', '/history/', '/join/', '/definitely-not-a-page/']) {
  await goto(mobile, route, 450);
  await axe(mobile, `mobile ${route}`);
}

await mobile.close();
await calendarPage.close();
await desktop.close();
await browser.close();

/* ------------------------------------------------------------------ */
/* Report                                                             */
/* ------------------------------------------------------------------ */
report.summary = {
  checks: report.checks.length,
  passed: report.checks.filter((checkItem) => checkItem.pass).length,
  failed: report.checks.filter((checkItem) => !checkItem.pass).length,
  axeViolations: report.axe.length,
};
fs.writeFileSync(path.join(outDir, 'qa-report.json'), JSON.stringify(report, null, 2));
console.log('\n============================================');
console.log(`QA complete: ${report.summary.passed}/${report.summary.checks} checks passed, ${report.summary.failed} failed, ${report.summary.axeViolations} axe violations.`);
console.log(`Report: ${path.join('qa-output', 'qa-report.json')}`);
if (report.axe.length) {
  for (const violation of report.axe) {
    console.log(`- ${violation.label}: ${violation.id} (${violation.impact}) x${violation.nodes.length}`);
    for (const node of violation.nodes) console.log(`    ${node.target.join(' ')} :: ${node.failureSummary.replace(/\s+/g, ' ').slice(0, 200)}`);
  }
}
process.exitCode = failures > 0 ? 1 : 0;
