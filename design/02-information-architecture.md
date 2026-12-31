# 02 — Information Architecture

## Site map

```
Troop 122
├── Home                         /
├── Photos                       /photos/
│   ├── Album: Troop Meetings             ?album=troop-meetings
│   ├── Album: Rifle Campout              ?album=rifle-campout
│   ├── Album: Turkey Shoot               ?album=turkey-shoot
│   ├── Album: COPE & FMSC                ?album=cope-fmsc
│   └── Album: OA 2026 Fall Induction     ?album=oa-2026-fall-induction
├── Calendar                     /calendar/
├── History                      /history/        (empty state at launch)
├── Contact & Join               /join/
└── 404                          (automatic for unknown paths)
```

Photos are grouped on one page. Albums are filter states and deep-linkable views, not separate pages. A photo can be opened directly with the pattern `/photos/?album=<album-slug>&photo=<numeric-id>`; see [Components and interactions](09-components-and-interactions.md#14-photo-filter-and-lightbox-state).

---

## Navigation model

### Primary navigation

| Order | Label | Destination | Notes |
|---|---|---|---|
| 1 | Home | `/` | Wordmark also links here |
| 2 | Photos | `/photos/` | Active for all album filter states and open photos |
| 3 | Calendar | `/calendar/` | Active on the Calendar page |
| 4 | History | `/history/` | Visible even while empty, per requested tab set |
| 5 | Contact & Join | `/join/` | Styled as the header’s filled call-to-action button |

**Label rationale:** The source asks for “Contact Us / Join Scouting.” “Contact & Join” is shorter, fits the five-item header, and covers both questions and visiting. The page itself uses the warmer headline “Come see a meeting.” In the footer the same destination may be listed as “Contact & Join” for consistency.

### Header utility bar

A slim evergreen strip above the header, visible at large widths only:

- `Meets Tuesdays, 6:45–8:30 PM`
- `North Creek Presbyterian Church · Bothell, WA`
- `Directions` (external icon; opens Google Maps in a new tab)

On tablet and mobile this strip is hidden; the same facts are in the hero and the footer. The utility bar scrolls away; the main header stays sticky.

### Footer navigation

Four content groups plus a legal line:

1. **Troop 122 wordmark and tagline** — “Scouts lead the adventure.”
2. **Explore** — Home, Photos, Calendar, History, Contact & Join.
3. **Meet with us** — Tuesday time, church name, full street address, and a directions link.
4. **Contact** — Seshagiri Duvvuri, phone, and email.

The footer is the safety net: a visitor who scrolls to the bottom should never need to scroll back up to find the time, place, or a human contact.

### Mobile navigation

- Header shows wordmark and a 48 × 48 px menu button.
- Menu opens as a full-height evergreen drawer with the five destinations in large type, followed by meeting facts and a filled “Plan a visit” action.
- The current page is marked with both a color change and an underline or trailing indicator.
- The menu traps focus while open, closes on Escape or the close button, and returns focus to the menu button.
- The navigation is a disclosure, not a hover-only dropdown; there are no submenus.

---

## Page purposes and content hierarchy

| Page | Single job | Primary audience | Primary action | Secondary actions |
|---|---|---|---|---|
| Home | Explain who Troop 122 is and earn the next click | Prospective families, current families | Plan a visit | Browse photos; open calendar |
| Photos | Show the troop’s real activities and let visitors browse by album | Everyone | Visit / join at the end of the gallery | Filter albums; open lightbox |
| Calendar | Provide the official schedule | Current and prospective families | Open the full calendar in Google Sheets | Check directions; visit |
| History | Hold a place for the troop’s story | Alumni, prospective families | None at launch | Contact us if the empty state is shown |
| Contact & Join | Convert interest into a first visit or conversation | Prospective families | Call or email | Get directions; see the simple start steps |
| 404 | Recover a lost visitor | Anyone | Return Home | Photos, Calendar, Contact & Join |

### Content ownership between pages

- **Home owns the narrative.** It is the only place that tries to tell the whole story. It summarizes facts and links onward.
- **Photos owns the full gallery.** Home shows only five curated images.
- **Calendar owns dates.** Home and Contact & Join state the recurring Tuesday meeting time because it is stable and essential. They do not list individual outings or try to reproduce the sheet.
- **History owns the past.** No other page invents history. The About section’s “founded in 2001” is an identity fact, not a history article.
- **Contact & Join owns conversion details.** Home repeats the contact name, phone, and email in the visit band for convenience, but the instructions, steps, and first-visit notes live on Contact & Join.

---

## User journeys

### Journey A — Prospective parent on a phone

1. Lands on Home from a search, a friend’s text, or a council listing.
2. Sees “Scouts BSA Troop 122 · Mill Creek, Washington,” the headline “Scouts lead the adventure,” and two immediate facts: Tuesdays, 6:45–8:30 PM, and the church in Bothell.
3. Taps “Plan a visit.”
4. On Contact & Join, scans the meeting time, address, and “Get directions.” Taps the phone number or email.
5. If not ready to call, returns to Home or Photos to see more.

**Design requirements:** The primary action is reachable without scrolling on a 360 × 640 screen. Phone and email are `tel:` and `mailto:` links. Directions open Google Maps in a new tab.

### Journey B — Prospective parent browsing on desktop

1. Lands on Home and absorbs the split hero and campfire image.
2. Scrolls through the mission, weekly rhythm, Scout-led feature, and photo preview.
3. Notices the national parks and Philmont card, which answer “Is this an active, ambitious troop?”
4. Reads the visit band and goes to Contact & Join.
5. Opens directions in a new tab or starts an email.

**Design requirements:** The page alternates light paper and deep evergreen sections to create pace. Each section has one idea. No section requires a carousel.

### Journey C — Current family looking for the calendar

1. Opens the site and taps Calendar in the header.
2. On desktop, sees the embedded sheet immediately below the page heading; on mobile, sees an “Open the full calendar” action first.
3. Reads the sheet or opens it in Google Sheets if the embed is cramped.
4. Uses the browser back button to return.

**Design requirements:** The embed is never the only route. The page does not put the calendar below a large decorative hero. The calendar page header is compact.

### Journey D — Family exploring photos

1. Taps Photos from the header or from the Home mosaic.
2. Sees a compact page heading, album filters, and the first row of photos.
3. Selects “Turkey Shoot” or arrives with `?album=turkey-shoot` from a shared link.
4. Opens a photo. Uses arrow keys on desktop or swipes on mobile.
5. Closes the photo and lands back on the same tile with focus restored.
6. At the end of the gallery, sees an invitation to visit and follows it to Contact & Join.

**Design requirements:** Filters preserve the “All” default, are keyboard operable, and update the URL. Lightbox navigation follows only the currently visible album sequence.

### Journey E — Curious visitor reads the history tab

1. Taps History expecting a story.
2. Sees a short, honest message that the story is being gathered, plus a way to share a memory or question.
3. Returns via the header, footer, or the contact link.

**Design requirements:** The page stays visually intentional rather than looking broken. It does not invent dates. Search engines are told not to index the placeholder.

---

## Calls to action and priority

### Hierarchy

1. **Primary action:** “Plan a visit” → `/join/`. Filled Gold button on dark sections; filled Spruce button on light sections.
2. **Primary conversion actions on Contact & Join:** phone call and email. These are styled as the most prominent interactive elements after the address block.
3. **Secondary actions:** “Browse photos,” “See the calendar,” “Get directions,” “Open in Google Sheets.”
4. **Tertiary actions:** text links to specific sections, back to top, contact from History.

### Usage limits

- One filled primary button per section. No section has two competing filled buttons in the same visual group.
- External actions carry an external-link icon and an accessible “opens in a new tab” label.
- No CTA promises an outcome the troop cannot guarantee (“Guaranteed Eagle Scout,” “spots filling fast,” etc.).
- No newsletter, chat, or pop-up CTA.

### CTA map

| Source | Action label | Destination | Opens |
|---|---|---|---|
| Header desktop and mobile | Contact & Join | `/join/` | Same tab |
| Mobile drawer bottom | Plan a visit | `/join/` | Same tab |
| Home hero | Plan a visit | `/join/` | Same tab |
| Home hero | Explore photos | `/photos/` | Same tab |
| Home rhythm card | See calendar | `/calendar/` | Same tab |
| Home rhythm card | Directions | Google Maps search for the church address | New tab |
| Home photo preview | An album tile | `/photos/?album=<slug>` | Same tab |
| Home photo preview | Browse the photo gallery | `/photos/` | Same tab |
| Home visit band | Plan a visit | `/join/` | Same tab |
| Photos end band | Plan a visit | `/join/` | Same tab |
| Photos filter bar | Album filters | `/photos/?album=<slug>` | Same tab |
| Calendar toolbar | Open in Google Sheets | Supplied sheet URL | New tab |
| Calendar bottom | See when we meet / Visit | `/join/` | Same tab |
| Contact & Join | Get directions | Google Maps search for the church address | New tab |
| Contact & Join | Phone number | `tel:+15417601347` | Device dialer |
| Contact & Join | Email address | `mailto:neelima.sesha@gmail.com` with optional subject | Mail app |
| History empty state | Contact us | `/join/` | Same tab |
| Footer | All primary nav items | Matching routes | Same tab |
| Footer | Directions | Google Maps | New tab |

**Email subject line:** “Troop 122 visit inquiry” — simple, recognizable, and not prefilled with sensitive details. The body is left empty by the visitor.

---

## URL and linking conventions

| Rule | Design |
|---|---|
| Canonical host | `https://troop122.org/` (working assumption; confirm apex vs. `www`) |
| Page paths | Lowercase, hyphen-free where a single word works; trailing slash |
| Page routes | `/`, `/photos/`, `/calendar/`, `/history/`, `/join/` |
| Photo filter | `?album=<slug>` |
| Open photo | `?album=<slug>&photo=<numeric-id>` |
| Album slugs | `troop-meetings`, `rifle-campout`, `turkey-shoot`, `cope-fmsc`, `oa-2026-fall-induction` |
| “All” state | `/photos/` with no `album` parameter |
| Invalid or missing album | Fall back to All; never show an empty error page |
| Invalid photo ID | Ignore the `photo` parameter and show the selected album |
| Section anchors | Used only for in-page navigation within a single Home page (for example, skip-to-content uses an ID, not a separate URL) |
| External links | Open in a new tab with an icon and accessible text; use `rel` protections appropriate to the destination in implementation |
| Email and phone | Open the device handler in the same context; no new tab |
| Active nav | `aria-current="page"` equivalent on the owning top-level route; Photos stays active while a photo is open |

### Unused or future routes

- No `/about/`, `/news/`, `/blog/`, `/donate/`, or `/members/` routes in v1.
- No separate album pages. If the gallery grows beyond roughly 80 photos, split albums into child pages in a later iteration.
- History may later gain child pages for eras or archive collections; the v1 page should not pre-build empty routes.

---

## Photo filtering and URL state

- Default view is **All photos**, grouped by album in this order: Troop Meetings → Rifle Campout → Turkey Shoot → COPE & FMSC → OA 2026 Fall Induction.
- Selecting an album shows only that album’s heading and photo rows.
- Home album tiles link directly to the matching filter state, so a visitor does not have to find the filter chip.
- Filter state belongs in the URL so it can be shared and restored with browser Back/Forward.
- The `photo` parameter opens the lightbox on arrival. Closing it removes `photo` but preserves `album`.
- Scroll position is preserved when closing a lightbox. Changing filters returns the gallery to the first album heading, not the bottom of the page.
- See [Components and interactions](09-components-and-interactions.md#14-photo-filter-and-lightbox-state) for the detailed state rules.

---

## Empty, loading, and fallback states

| Situation | Page-level treatment |
|---|---|
| History has no content | Intentional empty state with heading, short message, and contact link; `noindex` until real content exists |
| Google Sheet slow or blocked | Direct “Open in Google Sheets” link is always present above/below the embed; helper text explains the alternative |
| JavaScript unavailable | All photos remain visible in album groups; filters and lightbox are enhancements. Links degrade to the direct images or the All view; menu is a fully usable native control |
| Filters return no matches | Not possible in v1 because every filter maps to a populated album; invalid parameters fall back to All |
| Image fails to load | The image’s reserved frame shows its alt text or a neutral “Photo unavailable” text; layout does not collapse |
| Unknown URL | Branded 404 with links to Home, Photos, Calendar, and Contact & Join |
| No search results | No site search in v1 |
| Contact form errors | No contact form in v1 |

---

## Cross-linking map

```
Home
 ├─ Albums ───────────────► Photos (filtered by album)
 ├─ Rhythm: calendar ─────► Calendar
 ├─ Rhythm: directions ───► Google Maps (new tab)
 └─ Visit band ───────────► Contact & Join

Photos
 ├─ Header / footer ──────► Calendar, History, Contact & Join
 └─ End band ─────────────► Contact & Join

Calendar
 ├─ Embed / toolbar ──────► Google Sheets (new tab)
 └─ Meeting facts ────────► Contact & Join

History
 └─ Empty-state link ─────► Contact & Join

Contact & Join
 ├─ Directions ───────────► Google Maps (new tab)
 ├─ Phone ────────────────► Dialer
 └─ Email ────────────────► Mail app

Footer
 ├─ Every primary route
 ├─ Directions ───────────► Google Maps (new tab)
 ├─ Phone ────────────────► Dialer
 └─ Email ────────────────► Mail app
```

Every page is at most two clicks from Contact & Join, and every page exposes the phone and email in the footer.

---

## Breadcrumbs and orientation

No breadcrumbs are needed in v1. The site has one level of pages and album states live on Photos. Breadcrumbs would add visual noise and imply a deeper hierarchy than exists.

Orientation comes from:

- the persistent header and active nav state,
- a consistent page-header pattern (eyebrow, H1, one-sentence deck),
- the footer,
- the lightbox counter and album label,
- the calendar page’s clearly marked external link.

---

## Content model summary

The future implementation should treat these as distinct content objects:

| Object | Key fields used in v1 | Notes |
|---|---|---|
| Site settings | Troop name, meeting day/time, church name, street address, contact name, phone, email, canonical URL | Repeated across header, Home, Join, footer |
| Page | Route, nav label, title, meta description, H1, eyebrow, deck | Home, Photos, Calendar, History, Contact & Join, 404 |
| Home feature card | Eyebrow, title, location, detail, status | Jamboree 2026 and Philmont 2027 |
| Album | Slug, label, count (derived), optional description, display order | Descriptions are draft/pending approval |
| Photo | Stable ID, source file, album, orientation, source dimensions, alt text, gallery order, optional caption, usage flags, review status | The photo inventory is the source of truth for these fields |
| History entry | Not published in v1; future fields: date label, title, body, photo IDs, credit, approval status | Structure documented in [document 04](04-page-blueprints.md#history-empty-state-and-future-template) |
| Calendar source | Google Sheet URL, embed URL, link label, sheet owner, last review date (internal) | The sheet owns event data; the site owns presentation and fallback |

---

## Information architecture decisions and rationale

| Decision | Why |
|---|---|
| Use “Contact & Join” instead of two separate items | The source combines Contact Us / Join Scouting; a single page keeps one contact path and reduces header length |
| Keep History in navigation while empty | The requested tab set includes it; consistent navigation lets visitors see the site is being built. A noindex empty state avoids thin search content |
| One Photos page with filters, not five album pages | Five small albums do not justify separate pages; filters share one indexable gallery and simpler maintenance |
| Album filter in the URL | Enables Home tiles and shared links to land directly on an album |
| No contact form | Avoids collecting family data and avoids backend maintenance; trial visits are encouraged, so a phone or email is the natural first step |
| No homepage event list | Prevents stale duplicates; the Google Sheet is the source of truth |
| History template not published | Prevents invented history and scope creep before material is ready |
| No breadcrumbs | Flat hierarchy; header and page headings already orient the visitor |
| Compact page headers | Calendar and photos are utility destinations; visitors should reach the content quickly |
