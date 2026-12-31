# Content Editing Guide

This guide shows where to change headings, paragraphs, photos, contact facts,
and styling on the Troop 122 website.

**Edit files in `src/` (and occasionally `public/` or `index.html`). Never edit
`dist/` by hand — it is overwritten every time you run `pnpm run build`.**

After saving a change:

- While developing: run `pnpm run dev` (or keep it running) and the page reloads.
- For the production build: run `pnpm run build`, then `pnpm run preview`.
- To verify nothing broke: run `pnpm run typecheck` and, with the preview server
  running, `pnpm run qa`.

---

## 1. Site-wide facts (change once, updates everywhere)

Open [`src/content/site.ts`](src/content/site.ts).

| What you want to change | Object / key |
|---|---|
| Meeting day, time, or compact line “Tuesdays · 6:45–8:30 PM” | `site.meeting.day`, `site.meeting.time`, `site.meeting.when` |
| Church name and address | `site.meeting.church`, `addressLine1`, `addressLine2`, `cityShort`, `full` |
| Contact name | `site.contact.name` |
| Phone number shown / dialed | `site.contact.phoneDisplay`, `phoneHref`, `phoneAria` |
| Email shown / mail link / subject | `site.contact.email`, `emailHref`, `emailSubject`, `emailAria` |
| Google Maps directions destination | `site.mapsUrl` |
| Calendar sheet link, embed URL, sheet title, iframe title | `site.calendar.sheetUrl`, `embedUrl`, `title`, `iframeTitle` |
| Navigation labels and order | `NAV_ITEMS` |
| Button labels such as “Plan a visit” and “Explore photos” | `CTA` |
| Canonical domain (`https://troop122.org`) | `SITE_URL` |
| Troop name, affiliation, tagline | `site.name`, `orgLine`, `affiliation`, `tagline` |

These values feed the header utility bar and mobile drawer, footer, Home hero
facts and rhythm card, Home visit band, Contact & Join meeting card and contact
names, Calendar reminder band, and the Join page’s metadata description.

Some short narrative sentences still mention these facts directly as prose
(for example “Join us at North Creek Presbyterian Church…” inside the Join steps
or “week-long summer camp…” on Home). Those are listed below with the page
files. The utility facts and contact details themselves are centralised.

---

## 2. Page headings and body copy

### Home — [`src/pages/HomePage.tsx`](src/pages/HomePage.tsx)

Search for the section comments in the file (`H1 — Hero`, `H2 — Who we are`,
etc.).

| Part of the page | Where in `HomePage.tsx` |
|---|---|
| Hero eyebrow, headline “Scouts lead the adventure.”, intro paragraph | The `<section className="hero ...">` block: the `<p className="eyebrow">`, `<h1 className="display-1 hero__title">`, and `<p className="hero__deck">` |
| Hero buttons | `CTA.visit` and `CTA.photos` from `site.ts`; labels and destinations in the hero actions block |
| Hero meeting facts | Pulled from `site.meeting` |
| “Who we are” eyebrow, H2 “Skills for the trail. Confidence for life.”, two paragraphs | The `section--paper about` block |
| Four value labels (Leadership, Character, Teamwork, Outdoors) | The `values` array at the top of the file |
| “How we meet” eyebrow, H2 “A steady rhythm, all year long.”, deck | The `section--paper100 rhythm` block |
| Four rhythm cards (Weekly, Monthly, Yearly, Twice a year) | The `rhythmCards` array at the top of the file (`label`, `title`, `body`) |
| Scout-led eyebrow, H2 “Troop 122 is primarily Scout-led.”, paragraphs | The `section--paper scout-led` block |
| Advancement callout (title “Learning by doing.” and paragraph) | `<div className="callout">` inside the Scout-led block |
| “From the trail” / “See Troop 122 in action.” / deck / gallery link | The `section--spruce photo-preview` block |
| Five Home preview photos (each opens its specific photo) | `previewTiles` array of photo IDs at the top of the file; tile label “View photo” is in the mosaic markup |
| Adventure eyebrow, H2 “Year-round activities help Scouts grow and explore.”, deck | The `section--paper adventure` block |
| National park list and summer camp list | `nationalParks` and `summerCamps` arrays at the top |
| Jamboree 2026 and Philmont 2027 cards | The two `<article className="expedition-card">` blocks; update the label/title/location/detail text |
| Adventure closing link | `<p className="adventure__more">` |
| Visit band eyebrow, H2 “The best way to meet Troop 122 is in person.”, paragraph | The `section--paper100 visit-band` block |
| Home contact card name, phone, email, time, church | Pulled from `site.ts` |

### Photos — [`src/pages/PhotosPage.tsx`](src/pages/PhotosPage.tsx) and [`src/content/photos.ts`](src/content/photos.ts)

| What to change | Where |
|---|---|
| Photos page eyebrow “From the trail”, H1 “Photos”, deck | `<PageHeader ...>` near the bottom of `PhotosPage.tsx` |
| Photo count line (“33 photos”) | Generated automatically from the published photos |
| End-band eyebrow/H2/paragraph/button | The `<section className="end-band">` block |
| Gallery order | `getMixedPhotoSequence()` in `src/content/photos.ts` — round-robin across the internal source groups. There are no public album sections, headings, filter chips, or album names. |
| Which source folder a photo belongs to (internal only) | `album` field on each photo record; it is never rendered publicly |
| Publish or hide a photo | `status` field (`published` / `hold`) on each photo record |
| Photo alt text | `alt` field on the matching record in `ALL_PHOTOS` |
| Per-photo caption / credit (optional; none supplied) | `caption` and `credit` fields; these appear only in the lightbox when present |
| Home preview selections and the photo each tile opens | `previewTiles` (photo IDs) and `homePhoto(...)` calls in `HomePage.tsx` |

**Publishing or hiding a photo:** change `status: 'hold'` to `status: 'published'`
(or the reverse) on its record in `src/content/photos.ts`, then run
`pnpm run build`. The build generates derivatives for published photos, removes
stale derivatives for held ones, and updates all counts.

**Adding a new photo:** add the original JPEG to the matching supplied source folder in
`Troop 122 Photos/` using the existing `Troop 122-<Album>-<numeric id>.jpg`
pattern, add a record to `ALL_PHOTOS` with the numeric `id`, `album`, `order`,
`alt`, source `width`/`height`, and `status`, then run `pnpm run build`.
Use matching `width`/`height` from the file. The `album` field is used only to
locate the source file and to interleave the mixed gallery; it is not shown as
an album anywhere on the public site.

**Changing the mixed order:** edit `getMixedPhotoSequence()` in
`src/content/photos.ts`. The same function controls the lightbox sequence for
the one gallery. The Photos page supports only `?photo=<numeric-id>`; old
`?album=` links are normalized to `/photos/` automatically.

### Calendar — [`src/pages/CalendarPage.tsx`](src/pages/CalendarPage.tsx) and [`src/content/site.ts`](src/content/site.ts)

| What to change | Where |
|---|---|
| Eyebrow “Plan ahead”, H1 “Troop calendar”, deck | `<PageHeader ...>` in `CalendarPage.tsx` |
| Mobile callout text and button | `<div className="calendar-callout">` in `CalendarPage.tsx` |
| “Or view the embedded calendar below.” | `<p className="calendar-mobile-helper">` |
| Toolbar sheet title | `site.calendar.title` in `site.ts` |
| “Open in Google Sheets” label | `CTA.calendarOpen` in `site.ts` |
| The sheet URL (external link and embed) | `site.calendar.sheetUrl` and `site.calendar.embedUrl` in `site.ts` |
| “Calendar not showing? …” helper | `<p className="calendar-helper">` in `CalendarPage.tsx` |
| Reminder facts (time, church, Bothell) | `site.meeting` via `site.ts` |
| “See Contact & Join” link text | `<Link to="/join/" className="arrow-link">` in `CalendarPage.tsx` |

Do **not** add event dates to this page: the Google Sheet is the single source
of truth. If the troop replaces the file, update `sheetUrl`, `embedUrl`, and
`title` together, then rebuild. The current iframe uses the Drive preview URL
for the supplied file because it is the clean read-only embed; see the
[README](README.md#calendar-integration).

### History — [`src/pages/HistoryPage.tsx`](src/pages/HistoryPage.tsx)

| What to change | Where |
|---|---|
| Eyebrow “Our story” and H1 “History” | `<PageHeader ...>` |
| Empty-state H2 “Troop 122’s story is being gathered.” | `<h2 id="history-empty-title">` |
| Body paragraph | `<p className="history-empty__body">` |
| “Have a story or photo to share? Contact us.” link | `<p className="history-empty__link">` |

History is an intentional empty state and is currently `noindex, follow`.
When real, verified history is supplied, update this page; then remove the
`robots` entry for History in `src/lib/seo.ts` and add `'/history/'` to
`SITEMAP_ROUTES` there.

### Contact & Join — [`src/pages/JoinPage.tsx`](src/pages/JoinPage.tsx)

| What to change | Where |
|---|---|
| Hero eyebrow “Visit or join” | `<p className="eyebrow eyebrow--on-dark">` |
| H1 “Come see a meeting.” | `<h1 id="join-title">` |
| Hero deck paragraph | `<p className="lead lead--on-dark">` |
| Meeting card (day, time, church, address) | Uses `site.meeting` from `site.ts` |
| “Get directions” button label | `CTA.directionsLong` in `site.ts` |
| “Talk with us” eyebrow, H2 “Questions before you visit?”, intro sentence | The `contact-block` in `JoinPage.tsx` — intro uses `site.contact.name` |
| Contact card name, phone, email, Call/Email labels | Uses `site.contact` and the `contact-row` markup |
| Steps eyebrow/H2 (“A simple start” / “From first hello to first campout.”) | The `steps-block` block |
| Three step titles and bodies | The `steps` array at the top of `JoinPage.tsx` |

The optional “Before you come” first-visit notes section is currently omitted
because it is marked **C** (needs troop-confirmed answers) in the design. Do not
add placeholder text.

### 404 — [`src/pages/NotFoundPage.tsx`](src/pages/NotFoundPage.tsx)

| What to change | Where |
|---|---|
| “404” eyebrow | `<p className="eyebrow eyebrow--on-dark">` |
| H1 “You’ve wandered off the trail.” | `<h1 id="not-found-title">` |
| Body sentence | `<p className="lead lead--on-dark">` |
| Button/link labels | Inside `<div className="not-found__actions">` |

### Simple text shared across pages

| What to change | Where |
|---|---|
| Navigation labels, order, and the header CTA label | `NAV_ITEMS` in `src/content/site.ts` |
| “Plan a visit”, “Explore photos”, “Directions”, “Open in Google Sheets”, etc. | `CTA` in `src/content/site.ts` |
| Header utility bar / mobile drawer / footer text | They mostly render from `site.ts`; structural labels live in `src/components/Header.tsx` and `src/components/Footer.tsx` |
| Footer heading labels “Explore”, “Meet with us”, “Contact” | `src/components/Footer.tsx` |
| Footer brand name and tagline | `site.name` and `site.tagline` in `src/content/site.ts`; the remaining brand lines are in `src/components/Footer.tsx` |
| Footer copyright line | `src/components/Footer.tsx` (year is generated automatically) |
| Skip link | `src/App.tsx` |
| Lightbox labels, counter, and announcements | `src/components/PhotoLightbox.tsx` |

---

## 3. Browser-tab titles and search/social descriptions

Open [`src/lib/seo.ts`](src/lib/seo.ts) and edit the `META` object:

- `title` — the browser-tab/page title (e.g. `Home` title, `Photos` title).
- `description` — the meta description used by search engines.
- `ogTitle` / `ogDescription` — the title/description shown when Home is shared
  on social media (other pages fall back to `title`/`description`).
- `robots` — indexing instructions (`noindex, follow` for History,
  `noindex` for 404). Remove History’s `robots` line when real History is added.
- `SITEMAP_ROUTES` — the list of URLs written to `sitemap.xml` at build time.

The Home social-share image is generated from photo `82120707280`; see
`buildSocialImage()` in `scripts/prepare-images.mjs`.

---

## 4. Logo and images

| What to change | Where |
|---|---|
| The BSA logo shown in the header, drawer, footer, History and 404 | Replace `public/images/bsa-logo.png` with the new approved PNG (keep the same filename) |
| Header logo size | `.wordmark__logo` in `src/styles/chrome.css` |
| Drawer/footer/History/404 logo sizes | `.drawer__logo` (`chrome.css`), `.footer__logo` (`chrome.css`), `.history-empty__logo` and `.not-found__mark` (`pages.css`) |
| Logo markup | `src/components/BsaLogo.tsx` |
| Favicons and app icons | Generated from `public/images/bsa-logo.png` by `buildIcons()` in `scripts/prepare-images.mjs` — run `pnpm run images` or `pnpm run build` after replacing the logo |
| Social preview image | `buildSocialImage()` in `scripts/prepare-images.mjs` |
| Topographic background patterns | `public/images/topo-paper.svg` and `public/images/topo-spruce.svg` |

The favicons are square white tiles built from the BSA logo at 16, 32, 48,
180, 192, and 512 px, plus `public/favicon.ico`. The HTML links are in
`index.html`. There is intentionally no `favicon.svg` any more.

---

## 5. Colours, fonts, spacing, and layout

| What to change | Where |
|---|---|
| Brand colours, font families, page width, header height | `src/styles/tokens.css` |
| Headings, body text, buttons, links, focus rings, page headers | `src/styles/base.css` |
| Header, utility bar, mobile drawer, footer | `src/styles/chrome.css` |
| Home page sections | `src/styles/home.css` |
| Photos, lightbox, Calendar, History, Contact & Join, 404 | `src/styles/pages.css` |
| Font files loaded | `src/main.tsx` (imports the Fontsource CSS for Barlow Condensed and Source Sans 3) |

CSS classes match the component code, so if you change a className in a page,
check the matching rule in these files.

---

## 6. Things that are generated — do not edit by hand

- `dist/` — production HTML, CSS, JS, photo derivatives, icons, sitemap.
- `dist-ssr/` and `.cache/` — build intermediates.
- `public/images/photos/` — responsive derivatives generated from the
  originals by `pnpm run images`.
- `public/images/favicon-*.png`, `apple-touch-icon.png`, `icon-*.png`,
  `public/favicon.ico`, `public/images/og-image.jpg` — generated assets.
- `qa-output/` — test reports and screenshots.

---

## 7. A quick example

To change the Home page headline from “Scouts lead the adventure.” to your own
wording:

1. Open `src/pages/HomePage.tsx`.
2. Find the `<h1 id="hero-title" className="display-1 hero__title">` line.
3. Replace the text between the tags.
4. Save. If `pnpm run dev` is running, check the page; otherwise run
   `pnpm run build` and `pnpm run preview`.
5. If you changed a heading that also appears in metadata or the footer, update
   those files too (listed above).

If a piece of text appears on more than one page, change it in
`src/content/site.ts` first if it is one of the shared facts in section 1;
otherwise update each page file listed in section 2.
