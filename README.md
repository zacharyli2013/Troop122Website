# Troop 122 Website

The public website for **Scouts BSA Troop 122**, Mill Creek, Washington
(Boy Scouts of America, Mount Baker Council), built with **React 18**, **React
Router 6**, **Vite 6**, and a static prerender step.

The implementation follows the design documentation in [`design/`](design/) —
the “Campfire Field Guide” identity, five primary routes plus a 404, the
33-published-photo gallery (see the photo review note below), the accessible
lightbox, the Google-hosted calendar, and the shared header,
mobile drawer, footer, metadata, sitemap, and `robots.txt`.

**Updates after the first delivery (per Troop 122 request):** the photo gallery
is now one section containing every published photo, mixed together — no album
sections, no album filter chips, no `?album=` URLs, and no album names in the
lightbox; and the supplied official BSA emblem replaces the former custom
“122” trail-blaze short mark in the header, mobile drawer, footer, History
empty state, 404 page, favicons, and app icons. For where to change headings
and copy, see the [Content editing guide](EDITING.md) or the summary in
[Editing content](#editing-content).

**Live preview (local):** `http://127.0.0.1:4173` after `pnpm run preview`.

**GitHub Pages:** deployed from `main` by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to
<https://zacharyli2013.github.io/Troop122Website/>.

---

## Quick start

Requirements: **Node.js 22.18+** (Node 24 recommended; the build scripts import
TypeScript modules directly using Node’s built-in type stripping) and
**pnpm 11** (npm also works; the repo includes `pnpm-lock.yaml`).

```bash
pnpm install
pnpm run dev        # generates images, then starts Vite at http://localhost:5173
pnpm run build      # images -> client -> SSR -> prerender -> sitemap
pnpm run preview    # production static server at http://127.0.0.1:4173
pnpm run typecheck  # TypeScript, no emit
```

`pnpm run build` regenerates all photo derivatives and icons from the supplied
originals in `Troop 122 Photos/`; originals are never served to visitors.

### Scripts

| Script | What it does |
|---|---|
| `dev` | Generates images/icons, then starts the Vite development server with client-side routing |
| `images` | Generates responsive WebP + JPEG derivatives, the social card, and favicons/app icons from the supplied BSA logo |
| `build` | Runs images, builds the client bundle, saves the HTML template, builds the SSR bundle, prerenders `/`, `/photos/`, `/calendar/`, `/history/`, `/join/`, and `/404.html`, and writes `sitemap.xml` |
| `preview` / `start` | Dependency-free Node static server for `dist/` with trailing-slash redirects and a real HTTP 404 |
| `typecheck` | `tsc --noEmit` |
| `qa` | Playwright + axe-core browser QA (see [Browser QA](#browser-qa)) |

---

## Project structure

```text
src/
  content/
    site.ts        # one source for meeting time/place, contact, calendar URLs, nav, CTAs
    photos.ts      # all 38 photo records (source grouping, order, alt text, dimensions, review status)
  lib/
    photos.ts      # derivative URL / srcset helpers
    seo.ts         # per-page titles, descriptions, canonical/OG/Twitter tags, sitemap routes
  components/      # Header (+ mobile drawer), Footer, PhotoLightbox, JustifiedGallery,
                   # ResponsivePhoto, ExternalLink, PageHeader, icons, BsaLogo
  pages/           # HomePage, PhotosPage, CalendarPage, HistoryPage, JoinPage, NotFoundPage
  styles/          # tokens, base, chrome, home, pages (mobile-first, design tokens)
  App.tsx          # routes, skip link, metadata updates, route-change focus
  main.tsx         # hydrate/ mount + self-hosted font imports
  entry-server.tsx # SSR entry used by the prerender step
scripts/
  prepare-images.mjs  # image / icon pipeline
  save-template.mjs   # stores the built client HTML as the prerender template
  prerender.mjs       # static HTML per route + metadata + sitemap
  serve.mjs           # production preview server
  qa.mjs              # automated browser QA
public/              # topo patterns, bsa-logo.png, generated images/icons, manifest, robots.txt
design/              # the original design documentation (source of truth)
dist/                # production output (generated)
qa-output/           # QA screenshots + report (generated, gitignored)
```

### Static prerendering and hosting

Every route is prerendered to its own HTML file with the correct title, meta
description, canonical URL, robots directive, Open Graph/Twitter tags, and
JSON-free structured content, then hydrated by React. This keeps core content,
photos, and metadata available before JavaScript runs and gives crawlers real
HTML.

For static hosts, publish the contents of `dist/`:

- `/` → `dist/index.html`
- `/photos/` → `dist/photos/index.html`
- `/calendar/` → `dist/calendar/index.html`
- `/history/` → `dist/history/index.html`
- `/join/` → `dist/join/index.html`
- unknown paths → `dist/404.html` **with HTTP status 404**
- `/photos` (no slash) should redirect to `/photos/` (the included preview
  server does this; most static hosts add trailing-slash handling automatically)

`dist/sitemap.xml` includes Home, Photos, Calendar, and Contact & Join. History
is intentionally excluded while it is an empty state and carries
`noindex, follow`. The 404 page carries `noindex`.

Set `HOST` and `PORT` for `pnpm run preview` if needed. The canonical site URL
and public base path are build-time environment variables:

- `VITE_BASE` — public base path. Defaults to `/` for local builds; the GitHub
  Pages workflow sets `/Troop122Website/`.
- `VITE_SITE_URL` — canonical site base URL without a trailing slash. Defaults
  to `https://troop122.org`; the Pages workflow sets
  `https://zacharyli2013.github.io/Troop122Website`. Canonical links, Open
  Graph/Twitter URLs, the sitemap, and `robots.txt` all derive from it.

The GitHub Pages workflow runs `pnpm run build` with those two variables, then
deploys `dist/` through GitHub’s Pages artifact flow. To test a Pages-style
build locally:

```bash
# bash / macOS / Linux / Git Bash
VITE_BASE=/Troop122Website/ VITE_SITE_URL=https://zacharyli2013.github.io/Troop122Website pnpm run build

# Windows PowerShell
$env:VITE_BASE='/Troop122Website/'; $env:VITE_SITE_URL='https://zacharyli2013.github.io/Troop122Website'; pnpm run build
```

If the troop later connects `https://troop122.org/` as a custom domain, update
the workflow’s `VITE_BASE` (to `/`) and `VITE_SITE_URL` values and add the
Pages custom-domain setting.

---

## Editing content

Most repeating facts live in [`src/content/site.ts`](src/content/site.ts):
meeting day/time, church name and address, contact name/phone/email, Google
Maps URL, navigation labels, CTAs, canonical site URL, and the calendar URLs
and title.

- **Phone / email:** the displayed number, `tel:` link, email address, and
  prefilled subject are defined once and reused in the header drawer, Home
  visit band, Contact & Join page, and footer.
- **Calendar:** `site.calendar` holds the supplied Google Sheets link, the
  iframe embed URL, the content-managed sheet title, and the iframe title.
- **Page copy** (draft copy deck from the design) lives in the page components
  and `src/lib/seo.ts` for metadata. Review and approve all draft (**D**) copy
  with the troop before launch, per `design/12-open-questions-and-launch-checklist.md`.
- **Colours, type scale, spacing, focus states:** `src/styles/tokens.css` and
  the other stylesheets in `src/styles/`. The fonts are self-hosted through
  `@fontsource` (Barlow Condensed 600/700; Source Sans 3 400/600/700 — five
  weights, Latin subsets only) and no third-party font CSS is requested at
  runtime.

### Photos, privacy, and the five held images

All 38 supplied photos are recorded in
[`src/content/photos.ts`](src/content/photos.ts) with stable numeric IDs,
internal source grouping, order, dimensions, alt text, and review flags. Public
counts are generated from the records — nothing is typed by hand.

**Currently published: 33 photos in one gallery.**

The Photos page always shows all published photos in one mixed, undivided
gallery. It interleaves the five supplied source folders by taking the first
photo from each, then the second from each, and so on
(`getMixedPhotoSequence()` in `src/content/photos.ts`); the result is one
stable 33-photo sequence, and the lightbox counter always reads “x of 33”.
There are no public album sections, headings, filter chips, or album names in
the lightbox. Album metadata remains in the data model only for internal
source grouping and is never rendered. Old `?album=` links are normalized to
`/photos/` (keeping a valid `?photo=` if present).

| Source folder (internal only) | Supplied | Published |
|---|---:|---:|
| Troop Meetings | 11 | 8 |
| Rifle Campout | 20 | 18 |
| Turkey Shoot | 4 | 4 |
| COPE & FMSC | 1 | 1 |
| OA 2026 Fall Induction | 2 | 2 |
| **Total** | **38** | **33** |

Five photos are marked `status: 'hold'` and are **not** written to the public
output (no derivatives are generated for them, and the image pipeline cleans
stale derivatives on every run):

| Photo ID | Reason (from the design review) |
|---|---|
| `81756502424` | Projection screen contains an adult name not approved as public copy |
| `81756502422` | Table tent appears to show a printed list of names |
| `81756502426` | Projected/laptop spreadsheets may show roster data |
| `82116519605` | “DUVURI” visible on the back of a hoodie |
| `82116523210` | “DUVURI” visible on a hoodie; also firearm-related |

These are the design’s documented P0 fallback: *exclude all five until cleared*.
To publish one after troop review, update its record in `src/content/photos.ts`
to `status: 'published'`, confirm the alt text and any required edit/consent,
then run `pnpm run build`. The gallery count, the Photos page count, and
derivative files update automatically. If a Home photo is ever put
on hold, the Home page fails the build with a clear message so a replacement
can be chosen intentionally.

The build also assumes the remaining published photos have the troop’s
permission for public web use as supplied. Complete the photo consent tracker
and the firearm-related sign-off in the design documents before launch. No
youth names, captions, dates, or locations are invented; all alt text is the
inventory’s draft copy.

---

## Calendar integration

The calendar page embeds the supplied Google Sheet
(`1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp`, file title “2027 Troop 122 Calendar of
Events”) and never duplicates event rows in site HTML.

**Embed URL decision:** the file is an `.xlsx` opened in Google Sheets. Its
`widget=true&headers=false` Sheets embed still renders the Google Sheets menu,
“Share”, and “Sign in” chrome in the iframe. Google Drive’s read-only preview
URL for the same file — `https://drive.google.com/file/d/<file-id>/preview` —
renders the calendar cleanly without an edit interface, and reflects saved
edits. That preview URL is used as the iframe `src`; the “Open in Google
Sheets” buttons and helper links still point at the supplied Google Sheets URL.

Before launch, verify the sheet is shared as **Anyone with the link → Viewer**,
contains no private information, and still loads in an incognito window. If
the troop later replaces the file, update the three values in
`site.calendar` (`sheetUrl`, `embedUrl`, `title`) and rebuild. The mobile
callout and direct-open button come before the iframe below 640 px; the
desktop/tablet toolbar and an always-visible helper line sit outside the
iframe and remain usable if Google is blocked or slow.

The inside of the iframe is third-party Google content and cannot be certified
as WCAG 2.2 AA; the accessible alternative is always present outside it.

---

## Accessibility and interaction notes

- WCAG 2.2 AA target; automated axe-core scans of every page, open lightbox,
  and open mobile drawer report **zero** violations.
- Skip link, semantic landmarks, one H1 per page, sequential headings, real
  lists, visible two-ring focus states on light and dark surfaces, 44–48 px
  touch targets, and 16–18 px running body text.
- **Mobile menu** is a native `<details>` disclosure (works without
  JavaScript). With JavaScript it is enhanced with a focus-trapped drawer,
  inert background, body scroll lock, Escape/backdrop/link close, return focus
  to the Menu button, and close-on-resize.
- **Gallery** lightbox is a progressive enhancement. Without
  JavaScript all photos remain visible and every thumbnail links to its full
  JPEG in a new tab. With JavaScript, the open photo lives in the URL
  (`?photo=…`), Back closes the lightbox, arrow navigation replaces the
  history entry, closing preserves scroll and returns focus to the last-viewed
  thumbnail, and invalid parameters or old album links normalize gracefully.
- **Justified rows** keep every published photo’s source aspect ratio with no
  cropping; the server/no-JS view uses a wrapping grid of natural-ratio
  images.
- **Reduced motion** disables photo zoom, drawer slide, and lightbox fades.
  Forced-colors and `prefers-reduced-motion` rules are included.
- **Privacy:** no forms, cookies, analytics, tracking pixels, or third-party
  scripts. External links open in a new tab with `rel="noopener noreferrer"`
  and an accessible new-tab notice. Images in `public/` are generated
  derivatives with metadata stripped; the original `Troop 122 Photos/` folder
  is never copied into `dist/`.
- Accent text on the slightly darker Paper 100 surface uses a deeper ember
  (`#AA4315`) than Ember 600 (`#B94A18`) so it meets 4.5:1 contrast; the
  brand Ember 600 value is unchanged on Paper 50 and dark surfaces use Gold.

---

## Browser QA

With the production preview running in one terminal:

```bash
pnpm run preview          # http://127.0.0.1:4173
pnpm run qa               # in a second terminal
```

`qa` uses `playwright-core` with the locally installed Chrome. Override paths
with `CHROME_PATH` and `QA_BASE_URL` if needed. It writes:

- `qa-output/qa-report.json` — every pass/fail check and axe violation detail
- `qa-output/qa-run.log` — console log of the run
- `qa-output/screens/` — desktop, tablet, and mobile screenshots of every
  page, the lightbox, and the mobile drawer

Latest run: **249/249 checks passed, 0 axe violations** (includes HTTP status
codes, trailing-slash redirect and 404, metadata, heading structure, active
nav, link handlers, deep links, invalid-parameter normalization, history,
focus restoration, drawer trap/return/resize, mobile lightbox controls, no-JS
fallbacks, calendar embed and link placement, measured overflow at
360/390/768/1024/1440/1920 px, reduced motion, and static asset URLs).

This is a support tool only: complete the manual keyboard and screen-reader
passes in `design/10-accessibility-and-responsive-design.md` before launch.

---

## Launch notes and design decisions

- **Status:** the site is implemented and passes automated QA. Launch still
  depends on the troop’s P0 decisions in
  [`design/12-open-questions-and-launch-checklist.md`](design/12-open-questions-and-launch-checklist.md):
  photo consent (including the five held photos), public contact permission,
  organization naming/brand guidance, calendar ownership and sharing settings,
  canonical domain/hosting, roles/access, History launch state, and the
  privacy/analytics decision.
- **Copy status:** draft **D** copy from the design copy deck is implemented
  as written; the optional “Before you come” first-visit notes and the
  “Privacy & photo use” statement were intentionally **omitted** because they
  are **C** status in the design and no approved answers/staff-approved text
  exist yet. Do not add bracketed placeholders.
- **History** shows the draft empty state with `noindex, follow` and is not in
  the sitemap. Remove `noindex` and add it to `SITEMAP_ROUTES` in
  `src/lib/seo.ts` only when verified history content is published.
- **Calendar iframe** uses the Drive preview URL described above rather than
  the Sheets `widget` URL which exposes Sheets chrome for this `.xlsx`.
- **Photos** publishes 33 of 38 supplied images per the design’s documented
  fallback for the five review-flagged photos (list above).
- **Official BSA emblem:** the troop-supplied Boy Scouts of America emblem
  (`public/images/bsa-logo.png`) is used for the header, mobile drawer, footer,
  History and 404 marks, and for generated favicons/app icons. It is displayed
  unmodified and unstretched with empty alt text because the surrounding text
  or link label supplies the name. The former custom “122” trail-blaze short
  mark and its vector geometry were retired.
- **Contact & Join** has no form, no map embed, and omits the unconfirmed
  first-visit notes section. The directions link opens Google Maps in a new
  tab only when activated.

## Credits and licences

- React, React DOM, React Router, Vite, TypeScript — MIT.
- Barlow Condensed and Source Sans 3 — SIL Open Font License, self-hosted via
  `@fontsource` packages.
- Interface icons — custom 2 px line SVGs drawn for this site (no third-party
  icon dependency). The BSA emblem is a separate supply from Troop 122.
- `sharp` (image derivatives) — Apache-2.0; `playwright-core` — Apache-2.0;
  `axe-core` — MPL-2.0 (development/QA only).
- Topographic contour artwork and all site code — created for Troop 122.
- Boy Scouts of America emblem — supplied by Troop 122; the emblem and Scouting
  marks remain the property of the Boy Scouts of America and are used here at
  the troop’s request.
- Troop photographs — supplied by Troop 122; see the photo review and consent
  requirements in `design/06-photo-strategy.md` and
  `design/07-photo-inventory.md`.
