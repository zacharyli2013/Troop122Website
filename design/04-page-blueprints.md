# 04 — Page Blueprints

This document specifies what appears on every page, in what order, and how each region adapts across breakpoints. Exact wording lives in [Content and copy](05-content-and-copy.md); visual values live in [Visual identity](03-visual-identity.md); behavior details live in [Components and interactions](09-components-and-interactions.md).

**Breakpoints used throughout:** Small 320–639 px · Medium 640–1023 px · Large 1024–1439 px · Wide 1440 px+.

---

## Global chrome

### Desktop header and utility bar (≥1024 px)

```
+--------------------------------------------------------------------------------------+
|  Meets Tuesdays, 6:45–8:30 PM  ·  North Creek Presbyterian Church, Bothell, WA  Directions ↗ |
+--------------------------------------------------------------------------------------+
|  [122] TROOP 122        Home   Photos   Calendar   History   [ Contact & Join ]       |  72 px
+--------------------------------------------------------------------------------------+
```

- Utility bar: 36 px tall, Spruce 950/900, Paper 50 text at 14 px, centered within the 1200 px frame. `Directions` is a text link with an external-link icon and opens in a new tab. Hidden below 1024 px.
- Header: 72 px tall, Spruce 900, Paper 50 text. Sticky at the top after the utility bar scrolls away. Bottom edge has a very subtle 1 px Gold 500 line at 18% opacity or a soft shadow once the page scrolls.
- Wordmark: linked to `/`, total height about 44 px including mark and text.
- Nav: Source Sans 3 Semibold 15 px; 24 px gaps. Active item has a Gold 500 text color and a 2 px Gold underline offset below the text. Hover uses Gold 300 text and underline.
- Header CTA: “Contact & Join,” Gold 500 fill, Spruce 900 text, 4 px radius, 44 px min height, 14 × 20 px padding.
- No dropdowns, search, or social icons.

### Mobile and tablet header (<1024 px)

```
+------------------------------------------+
|  [122] TROOP 122                  [ Menu ] |  64 px
+------------------------------------------+
```

- Header 64 px, Spruce 900, sticky.
- Menu button: 48 × 48 px touch target, icon plus visible “Menu” label (not icon-only) to remove ambiguity.
- Utility bar hidden.
- Opening the menu reveals a full-height right-side drawer, Paper 50 text on Spruce 900:

```
+------------------------------------------+
|  TROOP 122                         [ X ]  |
|                                            |
|  Home                                      |
|  Photos                                    |
|  Calendar                                  |
|  History                                   |
|  Contact & Join                            |
|                                            |
|  ───────────────────────────────────────   |
|  Tuesdays · 6:45–8:30 PM                   |
|  North Creek Presbyterian Church           |
|  621 164th Street SE, Bothell, WA 98012   |
|                                            |
|  [ Plan a visit ]                          |
|  (541) 760-1347 · neelima.sesha@gmail.com |
+------------------------------------------+
```

- Drawer links are 20 px semibold, 56 px minimum height, left aligned.
- Active page is marked with a Gold 500 left bar and Paper 50 text; inactive items are Paper 100.
- Drawer traps focus, closes on Escape, close button, or backdrop click, and returns focus to the menu button.
- At 640–1023 px the drawer is 360 px wide and right-aligned; at ≤639 px it is full-width.

### Footer

```
+--------------------------------------------------------------------------------------+
|  [122] TROOP 122                         Explore           Meet with us              Contact               |
|  Scouts lead the adventure.              Home              Tuesdays · 6:45–8:30 PM   Seshagiri Duvvuri      |
|  Scouts BSA Troop 122                    Photos            North Creek Presbyterian  (541) 760-1347          |
|  Mill Creek, Washington                  Calendar          Church                    neelima.sesha@gmail.com |
|  Founded in 2001                         History           621 164th Street SE                            |
|                                          Contact & Join    Bothell, WA 98012                                |
|                                                           Directions ↗                                    |
|  ──────────────────────────────────────────────────────────────────────────────────  |
|  © [current year] Troop 122 · Boy Scouts of America, Mount Baker Council              |
+--------------------------------------------------------------------------------------+
```

- Background Spruce 900, text Paper 50, links Paper 100. Topographic pattern may sit at very low opacity in the lower-right corner.
- Four columns at ≥1024 px: brand (4 cols), Explore (2), Meet with us (3), Contact (3). Medium: brand full row, then three columns. Small: stacked groups with 32 px separation; brand first.
- Group headings: Source Sans 3 Bold 13 px uppercase, Gold 500, tracked 0.12em.
- Links have a Paper 50 underline on hover; email and phone are underlined by default in the footer so they read as contact actions.
- `Directions` opens Google Maps in a new tab. Phone and email use the device handlers.
- Legal line 14 px Paper 100 at 80% opacity; do not make legal text too faint.
- If the troop adopts the recommended privacy statement (Q10 in [document 12](12-open-questions-and-launch-checklist.md)), add a “Privacy & photo use” link to the legal line, separated by a middle dot. If it is not adopted, the legal line stays as shown.
- Footer top padding 64 px, bottom padding 32 px.
- On the long email address, allow wrapping only at sensible points; do not reduce text below 15 px to force a single line.

---

## Home — `/`

**Page job:** Tell the Troop 122 story in one scroll and lead to a visit.  
**H1:** “Scouts lead the adventure.”  
**Primary CTA:** Plan a visit → `/join/`  
**Secondary CTA:** Explore photos → `/photos/`

### Desktop blueprint (≥1200 px shown)

```
+--------------------------------------------------------------------------------------+
| UTILITY BAR / HEADER (see global chrome)                                              |
+--------------------------------------------------------------------------------------+
| HERO                                                                                  |
| +---------------------------------------+  +---------------------------------------+ |
| | EYEBROW                                |  |                                       | |
| | Scouts lead the adventure.             |  |     CAMPFIRE PHOTO                    | |
| | [lead deck: 2–3 lines]                 |  |     photo-82120707280                 | |
| | [ Plan a visit ]  [ Explore photos ]   |  |     warm firelight, Scouts roasting   | |
| | ─────────────────────────────────────  |  |     marshmallows at night             | |
| | Tuesdays · 6:45–8:30 PM                |  |                                       | |
| | North Creek Presbyterian Church        |  |                                       | |
| | Bothell, WA                            |  |                                       | |
| +---------------------------------------+  +---------------------------------------+ |
|   Spruce 900 panel, ~5/12, topo pattern      image bleeds to right edge, ~7/12        |
+--------------------------------------------------------------------------------------+
| H2  WHO WE ARE (Paper 50)                                                             |
| +-----------------------------+  +-------------------------------+                    |
| |                             |  | EYEBROW · WHO WE ARE          |                    |
| |  FLAG-CIRCLE PHOTO          |  | Skills for the trail.          |                    |
| |  photo-81756502423          |  | Confidence for life.           |                    |
| |  4:3                        |  | [paragraph] [paragraph]        |                    |
| |                             |  | [Leadership] [Character]       |                    |
| |                             |  | [Teamwork] [Outdoors]          |                    |
| +-----------------------------+  +-------------------------------+                    |
+--------------------------------------------------------------------------------------+
| H3  THE WEEKLY RHYTHM (Paper 100 band)                                               |
| EYEBROW · HOW WE MEET            A steady rhythm, all year long.                       |
| [deck line]                                                                            |
| +----------------+  +----------------+  +----------------+  +----------------+        |
| | WEEKLY         |  | MONTHLY        |  | YEARLY         |  | TWICE A YEAR   |        |
| | Troop meeting  |  | Program +      |  | Big adventures |  | Leadership     |        |
| | [time/address] |  | outing         |  | [copy]         |  | elections      |        |
| | Directions ·   |  | [copy]         |  |                |  | [copy]         |        |
| | See calendar   |  |                |  |                |  |                |        |
| +----------------+  +----------------+  +----------------+  +----------------+        |
+--------------------------------------------------------------------------------------+
| H4  SCOUT-LED (Paper 50)                                                              |
| +-----------------------------------------------+  +-------------------------------+ |
| | EYEBROW · SCOUT-LED BY DESIGN                 |  |                               | |
| | The Patrol Leaders' Council leads the way.    |  |  MEETING PHOTO                | |
| | [paragraph]                                   |  |  photo-82457346013            | |
| | [paragraph]                                   |  |  4:3 crop, keep presenter     | |
| | +-------------------------------------------+ |  |  and Scout line in frame      | |
| | | ADVANCEMENT · Learning by doing.          | |  |                               | |
| | | [paragraph]                               | |  |                               | |
| | +-------------------------------------------+ |  |                               | |
| +-----------------------------------------------+  +-------------------------------+ |
+--------------------------------------------------------------------------------------+
| H5  FROM THE TRAIL (Spruce 900 band)                                                  |
| EYEBROW · FROM THE TRAIL          See Troop 122 in action.    [ Browse the photo gallery → ] |
| +----------------------------+  +----------------------------+                         |
| |  TROOP MEETINGS            |  |  RIFLE CAMPOUT             |   2 large tiles        |
| |  photo-81756502420         |  |  photo-82101109073         |   4:3 / 3:2 crop       |
| +----------------------------+  +----------------------------+                         |
| +------------------+  +------------------+  +------------------+                        |
| | COPE & FMSC      |  | OA 2026          |  | TROOP MEETINGS   |   3 smaller tiles     |
| | photo-80853818458|  | photo-81384829085|  | photo-81756502421|                        |
| +------------------+  +------------------+  +------------------+                        |
+--------------------------------------------------------------------------------------+
| H6  ADVENTURE AHEAD (Paper 50)                                                        |
| EYEBROW · ADVENTURE AHEAD         National parks. Summer camp. Philmont.                |
| [deck]                                                                                 |
| +-----------------------------+  +-----------------------------+  +----------------+   |
| | NATIONAL PARK TRIPS         |  | WEEK-LONG SUMMER CAMPS      |  | JAMBOREE 2026  |   |
| | • Olympic                   |  | • Fire Mountain Scout Camp  |  | National Scout |   |
| | • Mt. Rainier               |  | • Camp Parsons              |  | Jamboree       |   |
| | • Glacier                   |  | • Camp Merriwether          |  | West Virginia  |   |
| | • Crater Lake               |  | • Camp Easton               |  | Jul 22–31, 2026|   |
| | • North Cascades            |  |                             |  +----------------+   |
| |                             |  |                             |  +----------------+   |
| |                             |  |                             |  | SUMMER 2027    |   |
| |                             |  |                             |  | Philmont Scout |   |
| |                             |  |                             |  | Ranch          |   |
| |                             |  |                             |  | New Mexico ·   |   |
| |                             |  |                             |  | 12-day backpack|   |
| +-----------------------------+  +-----------------------------+  +----------------+   |
| [text link: Ask us about what's next →]                                                |
+--------------------------------------------------------------------------------------+
| H7  VISIT BAND (Paper 100)                                                            |
| +------------------------------------------+  +-------------------------------------+ |
| | EYEBROW · VISIT A MEETING                |  | CONTACT CARD (Paper 50)             | |
| | The best way to meet Troop 122 is in     |  | Seshagiri Duvvuri                   | |
| | person.                                  |  | (541) 760-1347                      | |
| | [paragraph]                              |  | neelima.sesha@gmail.com             | |
| | [ Plan a visit ]                         |  | Tuesdays · 6:45–8:30 PM             | |
| |                                          |  | North Creek Presbyterian Church      | |
| |                                          |  | Bothell, WA 98012                   | |
| +------------------------------------------+  +-------------------------------------+ |
+--------------------------------------------------------------------------------------+
| FOOTER                                                                                 |
+--------------------------------------------------------------------------------------+
```

### Home section specification

| ID | Section | Background | Content and behavior | Responsive behavior |
|---|---|---|---|---|
| H1 | Hero | Spruce 900 copy panel + full-bleed photo | Eyebrow, H1, lead deck, two buttons, three-line meeting facts. Photo `photo-82120707280` on the right. Topo motif at lower-left of copy panel at 8–10% Paper opacity, behind no text. | **≥1024:** 5/7 split, copy panel left, image right bleeding to edge; min-height 640 px, 680 px at wide. **<1024:** copy panel first, then full-width 4:3 photo beneath; copy has 40 px top/bottom padding; image touches side edges. Facts remain in copy panel. |
| H2 | Who we are | Paper 50 | Eyebrow, H2, two short paragraphs, four value labels with icons. Photo `photo-81756502423` at left, 6 cols, 4:3 natural ratio. Value labels are not links. | **≥1024:** image left 6 cols, copy right 5 cols with 1-col gap. **<1024:** copy first, value labels in a 2 × 2 grid, image below at 4:3. At small widths labels become 2 × 2 with 12 px gaps. |
| H3 | Weekly rhythm | Paper 100, 1 px Sand 200 rules top/bottom | Eyebrow, H2, short deck, four cards (Weekly, Monthly, Yearly, Twice a year). First card has two text links: Directions (external) and See calendar. Cards are informational, not entire-card links except the two text links inside card 1. | **≥1440 (Wide):** 4 equal-height cards in one row, 20 px gap. **640–1439:** 2 × 2 grid, 20 px gap. **≤639:** single column, 16 px gap. Cards in the same row stretch to equal height; content stays top-aligned with any extra space at the bottom, never as filler. |
| H4 | Scout-led | Paper 50 | Eyebrow, H2, two paragraphs, and an inset advancement panel with eyebrow, H3 “Learning by doing.” and one paragraph. Photo `photo-82457346013` to the right. | **≥1024:** copy 6 cols left, image 5 cols right, 1-col gap, image sits vertically centered or top-aligned, 4:3 crop. **<1024:** copy and advancement panel first, image below full-width 4:3. Inset panel has Paper 100 fill, 1 px Sand border, 4 px left Ember 500 accent bar, 24 px padding. On mobile the accent bar remains 4 px. |
| H5 | Photo preview | Spruce 900 with topo motif upper-right at 6–8% opacity | Eyebrow, H2, short deck, and “Browse the photo gallery” link/button aligned right on desktop. Five photo tiles: row 1 two large tiles; row 2 three smaller tiles. Each tile links to its album filter. Labels sit in solid Paper 50 chips (Spruce 900 text) or solid Spruce 800 chips (Paper 50 text) with 8 px inset; never directly on the photo. No firearm imagery. | **≥1024:** 12-col grid, row 1 two 6-col tiles at 3:2; row 2 three 4-col tiles at 4:3. **640–1023:** 2-col grid; first two tiles at 3:2, remaining three continue in the 2-col grid at 4:3 with the last left-aligned. **≤639:** five tiles in a single column at 4:3, in reading order. |
| H6 | Adventure ahead | Paper 50 | Eyebrow, H2, short deck. Left 7 cols: two destination lists side by side (national parks, summer camps). Right 5 cols: two stacked expedition cards. Closing text link. | **≥1024:** lists 7 cols, cards 5 cols. The two lists sit side by side within the left block. **640–1023:** lists side by side on top, cards side by side below, then text link. **≤639:** lists stacked, cards stacked, text link left-aligned. |
| H7 | Visit band | Paper 100, top/bottom 1 px Sand rules | Left 6 cols: eyebrow, H2, paragraph, “Plan a visit” button. Right 5 cols: flat Paper 50 contact card with thin Sand border: name, phone, email, time, church, city. | **≥1024:** two columns, 1-col gap. **<1024:** copy block first, contact card below; on mobile the card fills width. Nothing inside the card overlaps. |
| H8 | Footer | Spruce 900 | Global footer. | See global chrome. |

**Photo preview mobile note:** To keep the DOM and reading order simple, on small screens show the five tiles in a single column, each at 4:3, in this order: `photo-81756502420`, `photo-82101109073`, `photo-80853818458`, `photo-81384829085`, `photo-81756502421`. Large finger-friendly tiles are preferable to a cramped 2-column mix. At medium, use the 2-column arrangement; the fifth tile starts the third row alone, left aligned, at a 4:3 size no wider than one column.

### Home content order and rhythm notes

- The eye moves: dark hero → open light → tinted rhythm → open light → dark photo grid → open light adventure → tinted contact → dark footer. This alternation is intentional; do not put the photo preview and Adventures on the same dark background back-to-back.
- There are **two** primary visual moments: the hero and the photo grid. The adventure cards are a secondary high point. Everything else supports those.
- The page should feel complete by the end of the photo preview. A visitor who never reaches Adventures still knows who the troop is, when it meets, and how to visit.
- No section uses an accordion, carousel, tabs, or hidden content. Every sentence in the body is visible by default.

---

## Photos — `/photos/`

**Page job:** Let visitors browse the complete photo library by album, open a photo, and reach the visit invitation.  
**H1:** “Photos”  
**Default state:** All photos, grouped by album.

### Desktop blueprint

```
+--------------------------------------------------------------------------------------+
| HEADER                                                                                |
+--------------------------------------------------------------------------------------+
| PAGE HEADER (Paper 50, compact)                                                       |
| EYEBROW · FROM THE TRAIL                                                              |
| Photos                                                                                |
| [one-line deck]                                                                       |
| 38 photos · 5 albums                                                                  |
+--------------------------------------------------------------------------------------+
| FILTER BAR (Paper 50, sticky below header at ≥1024)                                   |
| Filter by album:  (All 38)  (Troop Meetings 11)  (Rifle Campout 20)  (Turkey Shoot 4) |
|                   (COPE & FMSC 1)  (OA 2026 Fall Induction 2)                         |
+--------------------------------------------------------------------------------------+
| GALLERY (Paper 50)                                                                    |
| Troop Meetings                                                        11 photos       |
| [optional approved album description]                                                 |
| +--------------+ +--------------+ +--------------+ +--------------+                  |
| |  photo 1     | |  photo 2     | |  photo 3     | |  photo 4     |  justified rows  |
| +--------------+ +--------------+ +--------------+ +--------------+                  |
| ...                                                                                   |
|                                                                                       |
| Rifle Campout                                                         20 photos       |
| [optional approved album description]                                                 |
| [ photo rows, camp life first, range activity later ]                                 |
|                                                                                       |
| Turkey Shoot                                                           4 photos       |
| ...                                                                                   |
| COPE & FMSC                                                            1 photo        |
| ...                                                                                   |
| OA 2026 Fall Induction                                                 2 photos       |
| ...                                                                                   |
+--------------------------------------------------------------------------------------+
| END BAND (Paper 100)                                                                  |
| EYEBROW · JOIN THE NEXT ADVENTURE   Want to see it in person?      [ Plan a visit ]   |
+--------------------------------------------------------------------------------------+
| FOOTER                                                                                |
+--------------------------------------------------------------------------------------+
```

### Photos page specification

| Region | Detail |
|---|---|
| Page header | Paper 50 with a small topo motif in the upper-right, 64 px top / 48 px bottom padding at large, 40/32 at small. Eyebrow “From the trail,” H1 “Photos,” one-line deck, dynamic count line “38 photos · 5 albums” at 14 px Stone 700. |
| Filter bar | Horizontal group of pill buttons. Labels: All, Troop Meetings, Rifle Campout, Turkey Shoot, COPE & FMSC, OA 2026 Fall Induction. Counts appear in the chip, 8 px after the label, in a smaller semibold weight. Default All. Full-width Paper 50 strip with a 1 px Sand bottom border. Becomes sticky under the 72 px header at ≥1024 px after the page header scrolls away, with its own 56–64 px height. Not sticky below 1024 px. |
| Filter behavior | Clicking a chip shows only that album. `aria-pressed` or equivalent selected state plus visible fill change. URL updates to `?album=<slug>`. Home tiles and shared links initialize the state. See [Components](09-components-and-interactions.md#12-album-filters). |
| Album group | H2 in Barlow Condensed 36/40 at desktop, 28/32 mobile, with the album label exactly as supplied. Count aligned right on desktop, below title or at the end of the same line on mobile. Optional album description in 16 px Stone 700, max 62 characters per line, shown only after approval. 16 px space below the heading. Collapse the group completely when filtered out. |
| Photo rows | Justified rows: images keep source aspect ratio, row height targets 300 px large/wide, 230 px medium, 160 px small; 8 px gap desktop/tablet, 6 px mobile. Rows are left-aligned and never stretched across empty space. Last row may be shorter. The number of images per row varies with orientation. All photos remain in the specified album order. |
| Thumbnails | 4 px radius; no border; image fills its computed row slot. Image is a link/button that opens the lightbox. No hover-only information: visible labels are not required on thumbnails because the album heading provides context. On hover/focus, a subtle dark overlay with a gold “View photo” icon/label may appear; the thumbnail’s accessible name is derived from its alt text and the action. On touch, tapping opens directly. |
| Lightbox | See detailed spec below and in [Components](09-components-and-interactions.md#13-photo-lightbox). |
| End band | Paper 100 band with left copy and right aligned “Plan a visit” button or a stacked copy/button on mobile. Text: “Want to see it in person?” with eyebrow “Join the next adventure.” This is the only CTA band on the page. |
| Footer | Global footer. |
| Empty/error states | Invalid album → All. Invalid photo → album view, no lightbox. Image load failure → frame remains, alt text or fallback message displays. No “no photos” state exists because every album filter has at least one image. |

### Lightbox blueprint

```
+--------------------------------------------------------------------------------------+
|  x  [scrim: Spruce 900 at 96% opacity]                                         (Close) |
|                                                                                       |
|               <  [                   FULL, UNCROPPED PHOTO                    ]  >     |
|                                                                                       |
|             [ solid caption bar below image, max width = photo width ]                 |
|             Troop Meetings · 3 of 11                                                   |
|             [optional approved caption, if one exists]                                |
|                                                                                       |
|             Use ← → to browse · Esc to close                                           |
+--------------------------------------------------------------------------------------+
```

- Opens as a modal dialog with a visible close button in the top-right, 48 × 48 px.
- Photo is contained within available space, never cropped, never upscaled beyond its source width. Letterboxing uses Spruce 900.
- Caption bar: album label in Gold 500, counter in Paper 100, optional caption in Paper 50. On very short landscape viewports, controls move to overlay edges to preserve image height.
- Desktop: previous/next buttons are 48 × 48 px circles (or rounded squares) at the vertical midpoint on the left and right, with 24 px from the viewport edge; they must not overlap the photo if there is room. At small widths they move to a fixed bottom control row with the counter between them.
- Keyboard: Escape closes; Left/Right navigate; Tab cycles through close, previous, next, and any interactive element in the caption only. Focus starts on Close or the dialog container; focus returns to the originating thumbnail on close.
- Touch: swipe left/right with a 48 px threshold; no pinch-zoom hijacking. If the image is larger than the viewport, vertical scrolling inside the dialog is allowed at high zoom.
- Counter: “3 of 11” reflects the current **visible** sequence, not all 38 when filtered.
- Background scroll is locked while open. Closing preserves gallery scroll position.
- No download button, share sheet, EXIF display, or captions that were not supplied.

### Responsive summary

- **Wide/Large:** sticky filter bar beneath the header, justified rows around 300 px high, lightbox arrows at sides.
- **Medium:** non-sticky filter bar (chips wrap to two lines if needed), rows around 230 px high, lightbox arrows at sides or bottom row when vertical space is short.
- **Small:** page header padding reduced; chips in a single horizontally scrollable row with 12 px end padding and no hidden scrollbar requirement (visible scroll affordance/fade optional, but keyboard focus must scroll the active chip into view); rows around 160 px high; lightbox controls in bottom row; swipe supported.

---

## Calendar — `/calendar/`

**Page job:** Show the official Troop 122 schedule and make the Google Sheet easy to open.  
**H1:** “Troop calendar”  
**Source of truth:** Supplied Google Sheet. See [Calendar integration](08-calendar-integration.md).

### Desktop blueprint

```
+--------------------------------------------------------------------------------------+
| HEADER                                                                                |
+--------------------------------------------------------------------------------------+
| PAGE HEADER (Paper 50, compact)                                                       |
| EYEBROW · PLAN AHEAD                                                                  |
| Troop calendar                                                                        |
| [one-line deck: latest schedule lives in Google Sheets; open below or use full link]   |
+--------------------------------------------------------------------------------------+
| +----------------------------------------------------------------------------------+ |
| | SHEET FRAME (White, 1 px Sand border, 4 px radius)                                | |
| | 2027 Troop 122 Calendar of Events            [ Open in Google Sheets ↗ ]          | |
| | ──────────────────────────────────────────────────────────────────────────────── | |
| |                                                                                  | |
| |                        EMBEDDED GOOGLE SHEET                                     | |
| |                        height ~clamp(680px, 78vh, 900px)                          | |
| |                                                                                  | |
| +----------------------------------------------------------------------------------+ |
| Calendar not showing? Open it directly in Google Sheets.                              |
+--------------------------------------------------------------------------------------+
| MEETING REMINDER BAND (Paper 100)                                                    |
| [calendar icon] Tuesdays · 6:45–8:30 PM   North Creek Presbyterian Church, Bothell   |
| [ See Contact & Join → ]                                                              |
+--------------------------------------------------------------------------------------+
| FOOTER                                                                                |
+--------------------------------------------------------------------------------------+
```

### Calendar page specification

| Region | Detail |
|---|---|
| Page header | Paper 50, compact: 64 px top / 40 px bottom at large, 40/28 small. Eyebrow, H1, one-line deck. No large photo. |
| Embed frame | Max 1200 px, white background, 1 px Sand 200 border, 4 px radius, subtle 3 px Gold 500 top accent optional. Contains a toolbar row (source title on the left, external open button on the right) and the iframe. Desktop frame width full content width. |
| Toolbar | Left: source title in Source Sans 3 Semibold 16 px. The source file observed on December 30, 2026 is titled “2027 Troop 122 Calendar of Events.xlsx.” Show the current sheet title without the `.xlsx` suffix if it remains accurate at launch; otherwise update it to match the sheet. Because the year may change, the title is content-managed, not baked into the design. Right: “Open in Google Sheets” with external-link icon, styled as an outlined light button. |
| Embed height | Large/Wide: `clamp(680px, 78vh, 900px)` — never shorter than 680 px. Medium: 640 px. Small: 460 px. Reserve height before load to prevent layout shift. |
| Iframe | View-only embed of the supplied sheet, titled for assistive technology, scaled to fill the frame. No edit mode, no sheet tabs chrome unless the sheet itself provides them. See [Calendar integration](08-calendar-integration.md). |
| Always-visible helper | Directly below the frame, 14 px Stone 700: “Calendar not showing? Open it directly in Google Sheets.” with a text link. This is always present, not conditionally injected by JavaScript. |
| Mobile-first action | At <640 px, place a compact Paper 100 callout above the frame: “On a phone, the full sheet is easier to read in Google Sheets.” with a filled “Open the full calendar” button. Then a helper label “Or view the embedded sheet below” and the frame. |
| Size guidance | A small line under the heading or helper on all widths can say “For the easiest reading, open the calendar in Google Sheets.” Not a warning banner; just helpful copy. |
| Meeting reminder band | Paper 100, 1 px Sand top/bottom. One row desktop: calendar/clock icon, “Tuesdays · 6:45–8:30 PM,” “North Creek Presbyterian Church, Bothell, WA,” and a link “See Contact & Join →.” On mobile stack the text and link. This is a reminder of the recurring meeting, not a duplicate of the event sheet. |
| Footer | Global footer. |
| Loading | Reserve the frame height. The iframe area may show a neutral Paper 50 background with a small “Loading calendar…” text until loaded; no spinner animation is required. The direct link is usable even while loading. |
| Fallback | No dynamic error detection is required. The direct link appears in the toolbar, helper line, and mobile action. Do not display a blank white page with only a spinner. |

### Responsive summary

- **Wide/Large:** page header → framed embed with toolbar → always-visible helper → meeting band → footer. The embed is the dominant element and appears within roughly one scroll of the heading.
- **Medium:** same structure, toolbar stays on one line if space allows; embed 640 px tall.
- **Small:** page header → “Open the full calendar” callout → helper label → embedded frame (460 px) → helper link → meeting band → footer. The direct-open action must come before the embed so a phone user is not forced to pinch-zoom tiny spreadsheet cells first.

---

## History — `/history/`

**Page job at launch:** Keep the requested tab visible and honest while the troop gathers real history.  
**H1:** “History”  
**Status:** Empty state at launch. Mark `noindex, follow` and exclude from the sitemap until real content is published.

### Launch blueprint

```
+--------------------------------------------------------------------------------------+
| HEADER                                                                                |
+--------------------------------------------------------------------------------------+
| PAGE HEADER (Paper 50, compact)                                                       |
| EYEBROW · OUR STORY                                                                   |
| History                                                                               |
+--------------------------------------------------------------------------------------+
| EMPTY-STATE PANEL (centered, generous space, Paper 50 with faint topo motif)           |
|                         [ 122 trail-blaze mark, small ]                               |
|                     Troop 122's story is being gathered.                              |
|              Check back soon for milestones, memories, and photos                    |
|                          from our history.                                           |
|                 Have a story or photo to share? Contact us →                          |
+--------------------------------------------------------------------------------------+
| FOOTER                                                                                |
+--------------------------------------------------------------------------------------+
```

- Page header is compact: 56 px top / 8 px bottom at large, 36/8 small. It contains only eyebrow and H1. There is no fabricated deck or span of invented years.
- Empty-state panel: centered content, max text width 560 px, min-height around 360 px on desktop, 300 px mobile, 80 px top/bottom padding. Short centered copy is acceptable here per the typography rules.
- Small trail-blaze mark is 40 px, decorative and hidden from assistive technology. Faint topo motif sits behind it at 5–7% opacity.
- H2: “Troop 122’s story is being gathered.” Body max two lines on desktop, three on mobile. Text link to `/join/` with underline.
- The short empty-state copy is draft copy **D**. If the troop prefers a literal blank page, keep the same H1 and panel geometry but omit the H2/body/link. Do not add fake content to fill the space.
- Footer follows. There is no CTA band beyond the empty-state contact link.

### History empty state and future template

The following structure is **not published at launch**. It is the future template to use once verified, approved content exists. It is documented now so the eventual build does not require a redesign.

```
1. Page header (eyebrow "Our story", H1 "History", optional approved deck)
2. Opening narrative — 2–3 short paragraphs, verified facts only
3. Milestone trail — chronological entries, each with:
      date/year label, short title, 1–2 sentence description, optional photo ID, optional credit
   Desktop: vertical rule with markers; entries alternate or remain left-aligned if alternating hurts readability.
   Mobile: single-column timeline.
4. From the archives — curated strip or grid of historical photos using the same gallery/lightbox rules
5. Voices — optional approved first-person memory or quote with attribution (never invented)
6. Share a memory — short invitation with Contact & Join link
```

Future history content must meet these standards:

- Every date, name, place, and claim is verified by the troop historian or designated reviewer.
- No youth names are paired with photos without consent.
- Scanned documents are checked for addresses, rosters, signatures, or other personal data before publishing.
- Credits and permissions for archival images are recorded.
- The page remains `noindex` until it has substantive, original content.
- Entries use descriptive subheadings, not just years, so the page has accessible structure.

### Responsive summary

- **All widths:** centered empty state; generous spacing; contact link remains reachable without scrolling far.
- **Small:** reduce panel min-height to 300 px, body to 2–3 lines, keep 32 px side padding so text does not touch edges.
- **Future timeline:** cards/entries stack into a single column below 1024 px; no horizontal timeline or scroll-jacking.

---

## Contact & Join — `/join/`

**Page job:** Make it easy and welcoming to visit a meeting, ask a question, or begin joining.  
**H1:** “Come see a meeting.”  
**Primary actions:** Call, email, or get directions. No form.

### Desktop blueprint

```
+--------------------------------------------------------------------------------------+
| HEADER                                                                                |
+--------------------------------------------------------------------------------------+
| JOIN HERO (Spruce 900, topo motif upper-right at 8%)                                  |
| +------------------------------------------+  +-------------------------------------+ |
| | EYEBROW · VISIT OR JOIN                  |  | WHEN & WHERE (Paper 50 card)         | |
| | Come see a meeting.                      |  | Tuesdays · 6:45–8:30 PM             | |
| | [lead deck]                              |  | North Creek Presbyterian Church      | |
| | Trial visits are encouraged.             |  | 621 164th Street SE                  | |
| |                                          |  | Bothell, WA 98012                   | |
| |                                          |  | [ Get directions ↗ ]                 | |
| +------------------------------------------+  +-------------------------------------+ |
+--------------------------------------------------------------------------------------+
| CONTACT & STEPS (Paper 50)                                                            |
| +----------------------------------+  +---------------------------------------------+ |
| | EYEBROW · TALK WITH US           |  | EYEBROW · A SIMPLE START                    | |
| | Questions before you visit?      |  | From first hello to first campout.          | |
| | [intro line]                     |  | (01) Reach out.                             | |
| | +------------------------------+ |  |      [short copy]                           | |
| | | Seshagiri Duvvuri            | |  | (02) Visit a meeting.                       | |
| | | (541) 760-1347  [Call]       | |  |      [short copy]                           | |
| | | neelima.sesha@gmail.com[Email]| |  | (03) Join the adventure.                    | |
| | +------------------------------+ |  |      [short copy]                           | |
| +----------------------------------+  +---------------------------------------------+ |
+--------------------------------------------------------------------------------------+
| FIRST-VISIT NOTES (optional, Paper 100 band — publish only when answers are confirmed) |
| [ Where to go ]          [ What to wear ]          [ Parents & accessibility ]         |
| [approved answer]        [approved answer]          [approved answer]                  |
+--------------------------------------------------------------------------------------+
| FOOTER                                                                                |
+--------------------------------------------------------------------------------------+
```

### Contact & Join specification

| Region | Detail |
|---|---|
| Join hero | Spruce 900, 2 columns at ≥1024: copy 7 cols, “When & where” card 5 cols. Card is Paper 50 with Spruce 900 text and a Gold 500 “Get directions” button or Spruce 800 filled button. Topo pattern in the upper-right at 8% Paper opacity, behind no card text. Eyebrow Gold 500, H1 Paper 50, lead deck Paper 100. Minimum height around 420 px desktop; mobile auto with 40 px padding. |
| When & where card | Use clock/calendar icon for Tuesday time, pin icon for church name and full address, then button “Get directions” with external-link icon. Label the block with an H2 or visually hidden heading for screen readers, e.g. “Meeting time and location.” The card does not include a mini-map embed. |
| Contact block | Left 5 cols at ≥1024. Eyebrow, H2 “Questions before you visit?”, intro sentence. Contact card Paper 100 with 1 px Sand border, 4 px radius, 24–28 px padding. Name as a compact H3 heading or strong text, then phone and email rows. Phone and email each have an icon and clear label. They are the most visually prominent links after the hero. No contact form. |
| Steps block | Right 7 cols at ≥1024. Eyebrow, H2, three numbered steps with large Barlow numerals (01–03, Gold/Ember on light at decorative weight or Ember 600 text), compact H3 step titles (Source Sans 3 700 visual style), and short copy. Vertical spacing 28 px; a thin Sand rule may separate steps. On mobile steps follow the contact card. |
| First-visit notes | **Conditional.** Publish only after the troop supplies approved answers. Three equal cards or columns on Paper 100: “Where should we go?” / “What should we wear?” / “Parents, accessibility, and arriving.” Copy must be confirmed in [document 12](12-open-questions-and-launch-checklist.md). If answers are not ready, omit the entire section at launch; do not show placeholder text. |
| No form | No input fields, newsletter, chat widget, or CAPTCHA. |
| No map embed | An external directions link avoids a second third-party iframe and its privacy/performance cost. |
| Footer | Global footer. |

### Responsive summary

- **Wide/Large:** two-column hero with card at right; two-column contact/steps below; optional notes in three columns.
- **Medium:** hero copy first then card directly below within the evergreen band. The contact block and steps block may remain two columns only when each keeps a comfortable text measure; otherwise they stack with contact first. Steps themselves always remain a single vertical sequence. Recommended: stack contact and steps below 900 px.
- **Small:** hero copy, facts card, contact card, steps, optional notes stacked. Phone and email links are full-width rows with 48 px minimum height. Do not reduce the email size to fit.

---

## 404 — Page not found

**Page job:** Recover gracefully, in the same voice and look.

```
+--------------------------------------------------------------------------------------+
| HEADER                                                                                |
+--------------------------------------------------------------------------------------+
| [Spruce 900, topo lines at 8%, min-height ~70vh]                                      |
|                                                                                       |
|    EYEBROW · 404                                                                      |
|    You've wandered off the trail.                                                     |
|    [one-sentence body]                                                                |
|    [ Back to home ]   Browse photos   View calendar   Contact & Join                  |
|                                                                                       |
|    (small trail-blaze mark, decorative, lower-left)                                   |
+--------------------------------------------------------------------------------------+
| FOOTER                                                                                |
+--------------------------------------------------------------------------------------+
```

- Background Spruce 900; no photo. H1 Paper 50; body Paper 100. Eyebrow Gold 500.
- Primary button “Back to home” Gold 500 with Spruce 900 text; secondary links Paper 50 with underlines, wrap onto two lines on mobile.
- Content is left-aligned within the 1200 px frame with 80 px top/bottom padding desktop, 48 px mobile.
- 404 responses should return the correct HTTP status, be marked `noindex`, and should not be indexed or included in the sitemap.
- Footer remains for orientation.

---

## Page-by-page responsive behavior summary

| Page | 320–639 (Small) | 640–1023 (Medium) | 1024–1439 (Large) | 1440+ (Wide) |
|---|---|---|---|---|
| Home | Hero stacked; all sections single column or card stacks; 2 × 2 value labels; photo preview single column; lists stacked; contact card stacked | Hero stacked; About/Scout-led image below copy; rhythm cards 2 × 2; photo preview 2-col; Adventure lists row then cards; visit band stacked | Full split hero; two-column features; rhythm 2 × 2; photo mosaic 2 + 3; Adventure 7/5 split; visit band two columns | Same as Large, max 1200 content; hero image extends to edge; rhythm cards 4-across |
| Photos | Compact header; non-sticky horizontally scrollable chips; justified rows ~160 px; lightbox controls bottom row | 230 px rows; chips can wrap; non-sticky; arrows at sides unless height is short | 300 px rows; sticky filter bar under header; arrows at sides | Same as Large within 1200 frame |
| Calendar | Direct-open callout first; embed 460 px; helper links; meeting band stacked | Embed 640 px; toolbar on one line; meeting band row | Embed `clamp(680px, 78vh, 900px)`; toolbar row; meeting band row | Same as Large within 1200 frame |
| History | Compact header; centered empty state; 32 px side padding; link wraps if needed | Same, more whitespace | Generous centered panel | Same as Large |
| Contact & Join | All blocks stacked; buttons full-width where appropriate; 48 px rows for phone/email | Hero stacked; contact and steps stacked below 900 px, two columns above | Hero 7/5; contact 5 / steps 7; optional notes 3-col | Same as Large within 1200 frame |
| 404 | Header, centered-left copy, stacked links | Left-aligned, links wrap | Left-aligned with generous margin | Same as Large |

---

## Visual QA notes for page assembly

- **Avoid repeated equal-card grids.** The Home page has exactly one four-card grid (rhythm) and one two-card feature stack (expeditions). Other sections use asymmetric columns, lists, or photography. On inner pages, only the optional first-visit notes use a three-card row.
- **Preserve white/paper space.** If a section feels crowded, remove an accent or reduce copy before reducing padding.
- **Keep headings in one visual family.** All H1 and H2 use Barlow Condensed 600; card titles use Barlow Condensed 600; step titles use Source Sans 3 700.
- **All buttons have a visible focus state in every screenshot.** Focus states are part of the design, not an afterthought.
- **No page uses a carousel.** The Home photo preview is a static curated mosaic with links.
- **Every page ends with the footer**, including 404 and History. The footer provides time, place, and contact information even when a page is empty.
