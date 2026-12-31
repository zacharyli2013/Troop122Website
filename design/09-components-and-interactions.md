# 09 — Components and Interactions

This document defines the reusable parts of the Troop 122 site and the behavior a future implementation must provide. Visual values come from [Visual identity](03-visual-identity.md); placement comes from [Page blueprints](04-page-blueprints.md); exact labels come from [Content and copy](05-content-and-copy.md).

---

## Component inventory

| Component | Used on | Interactive? |
|---|---|---|
| Utility bar | All pages at ≥1024 px | Yes — Directions link |
| Header / primary nav | All pages | Yes |
| Mobile menu button + drawer | All pages at <1024 px | Yes |
| Skip link | All pages | Yes |
| Button | Multiple | Yes |
| Text link / arrow link | Multiple | Yes |
| Eyebrow + section heading | Multiple | No |
| Fact row / fact item | Home hero, Contact & Join, calendar band | No |
| Value label | Home About | No |
| Rhythm card | Home | Contains two links in card 1 |
| Contact card | Home, Contact & Join, footer | Yes — name/phone/email links |
| Expedition card | Home Adventure | No |
| Destination list | Home Adventure | No |
| Photo tile | Home preview, Photos gallery | Yes |
| Album filter chips | Photos | Yes |
| Photo lightbox | Photos | Yes |
| Calendar embed frame | Calendar | Yes — iframe + external links |
| Steps list | Contact & Join | No |
| First-visit note card | Contact & Join, conditional | No |
| Empty state | History | Contains one link |
| Footer | All pages | Yes |
| 404 recovery links | 404 | Yes |
| Inline notice / helper text | Calendar and Photos | No |

No contact form, search, accordion, tabs (other than the photo filters), toast, modal newsletter, cookie banner, or chat widget is part of the design.

---

## State conventions

Every interactive component uses the applicable states below. Do not ship a component with only a default state.

| State | Visual / behavioral requirement |
|---|---|
| Default | Specified base colors and geometry; no reliance on hover to reveal essential information |
| Hover | Color shift and/or underline for links; photo zoom for tiles only; no movement of text blocks |
| Active / pressed | A clear pressed response on controls (for example, darker fill or 1 px downward shift on buttons); chip pressed state is the selected album |
| Selected / current | Current nav item uses color **and** an underline/indicator; selected chip uses fill **and** `aria-pressed`; selected filter is not indicated by color alone |
| Keyboard focus | Always visible, two-ring focus treatment: a 2 px gap in the surrounding surface color plus a 3 px outer ring. Outer ring is Focus Blue `#0B6E99` on light surfaces, Gold 300 `#F2C879` on dark surfaces. Never remove or suppress focus outlines. |
| Disabled | Used only for lightbox Previous/Next at the first/last visible photo. Lower opacity plus `disabled`/`aria-disabled`; focus may skip it, and the reason is inherent in the control’s position. No disabled states for filters (all have results). |
| Loading | Calendar iframe: “Loading calendar…” in the reserved frame. Lightbox full image: small “Loading photo…” label in the reserved image area. No infinite spinner. |
| Error | No form errors. Image failure keeps the frame and shows alt/fallback. Calendar failure relies on static helper link. |
| Open / expanded | Mobile menu and lightbox expose their expanded/modal state to assistive technology. |

A focus ring must remain visible on every background: test Paper 50, Paper 100, Spruce 900, Spruce 800, Gold 500 buttons, and photographs (photo tiles get a Paper 50 inner ring, then Focus Blue outer).

---

## 1. Header and primary navigation

### Anatomy

- Utility bar: meeting facts + Directions link.
- Header: wordmark/horizontal lockup, nav links, header CTA.
- Sticky behavior: header stays at top once the utility bar scrolls out of view. At the top of the page, the utility bar is above it. Header background is always Spruce 900 — never transparent over the hero. This guarantees logo/nav contrast and avoids a confusing color transition on scroll.

### States

| Element | Default | Hover | Current page | Focus |
|---|---|---|---|---|
| Wordmark link | Paper 50 “122” + Gold mark | Wordmark “122” shifts to Gold 300 | — | Ring |
| Nav link | Paper 100 | Gold 300, underline | Gold 500 + 2 px Gold underline + `aria-current="page"` | Ring |
| Header CTA | Gold 500 fill, Spruce 900 text | Gold 300 fill | On Contact & Join, CTA remains filled and has a 2 px Paper 50 inner outline or equivalent current indicator | Ring with Paper 50 gap and Focus Blue ring |
| Directions link | Paper 100 with underline on hover | Gold 300 | — | Ring |

- Nav items are real links, not JavaScript-only handlers. All pages load at their canonical URLs.
- Active top-level route: Home on `/`, Photos on `/photos/` and any photo state, Calendar on `/calendar/`, History on `/history/`, Contact & Join on `/join/`. 404 has no active nav item.
- Sticky header height stays 72 px at ≥1024 px and 64 px below 1024 px. Do not shrink dramatically on scroll.

### Mobile menu button and drawer

- Button appears below 1024 px. It has a visible “Menu” label and a menu icon. It exposes expanded/collapsed state.
- On activation, the drawer opens from the right. At ≤639 px the drawer is full width; at 640–1023 px it is 360 px wide.
- While open:
  - the underlying page is inert to keyboard and pointer (no background interaction);
  - the drawer traps focus among close button, nav links, contact links, and “Plan a visit”;
  - Escape closes the drawer;
  - selecting the backdrop closes the drawer;
  - body scrolling is locked, and background scroll position is preserved on close;
  - focus returns to the menu button.
- Drawer link focus order: Close → Home → Photos → Calendar → History → Contact & Join → Plan a visit → phone → email.
- If the viewport is resized to ≥1024 px while the drawer is open, the drawer closes, scroll lock releases, and the menu button state resets. The desktop nav becomes available.
- Without JavaScript, the menu must still open and expose all links. A native disclosure pattern is preferred. Focus trapping is an enhancement; the menu must never be a dead button.

---

## 2. Buttons

### Variants

| Variant | Use on | Default | Hover | Active |
|---|---|---|---|---|
| Primary — dark surface | Hero, dark bands | Gold 500 fill; Spruce 900 text; 4 px radius | Gold 300 fill; Spruce 900 text | Spruce 900 text; slightly darker Gold (no new hue) with 1 px downward shift |
| Primary — light surface | Paper bands, cards, empty states | Spruce 800 fill; Paper 50 text | Spruce 700 fill | Spruce 900 fill with 1 px downward shift |
| Secondary — dark surface | Beside primary on Spruce | Transparent; 2 px Paper 50 border; Paper 50 text | Paper 50 at 12% fill; Gold 300 border and text | Paper 50 at 18% fill; Gold 300 border |
| Secondary — light surface | Beside primary on Paper | Transparent; 2 px Spruce 700 border; Spruce 900 text | Paper 100 fill; Ember 600 border and text | Paper 100 fill; Spruce 900 border and text |
| Quiet text link | Inline/secondary actions | Underlined accent text (Ember 600 on Paper, Gold 300 on Spruce) | Underline thickens or color deepens; arrow icon shifts 2 px if present | Same as hover with darker text |

- **Primary button text:** Source Sans 3 Semibold 16/20, sentence case. No all-caps buttons.
- **Size:** default 48 px min-height, 20–24 px horizontal padding; compact 44 px min-height, 16 px horizontal padding. Minimum target 44 × 44 px.
- **Full-width buttons:** On small screens, primary CTAs in hero/contact/callout blocks may be full width; secondary buttons may stack full width. Card-level text links stay inline.
- **Icons:** optional leading/trailing icons at 18–20 px with 8 px gap. External links use an external-link icon after the label.
- **No buttons without an action.** No dead “Learn more” buttons.
- **Focus:** two-ring focus per the state conventions, visible on light and dark.

### Link versus button semantics

- Anything that navigates to a URL is a link (`<a>`), including filter chips that update the URL and open state.
- Anything that performs an in-place action is a button — for example, the mobile menu toggle, lightbox close/prev/next, and (if used) a “load calendar” control. In v1 the calendar loads automatically; no load button.
- Phone and email links use their native URL handlers.
- Do not use a button-styled element that only looks like a link but cannot be opened with standard link behavior (middle-click, copy link, etc.) for navigation.

---

## 3. Text links and arrow links

- Inline links in body copy are underlined by default, with a 2 px offset and sufficient contrast. Color is Ember 600 on Paper and Gold 300 on Spruce. Differentiate by underline as well as color.
- Standalone arrow links (“Browse the photo gallery →,” “See Contact & Join →”) use Source Sans 3 Semibold 16/20, an underline, and an arrow icon that shifts 2 px on hover. On dark, underline and text are Gold 300; on light, Ember 600 or Spruce 800.
- Links never say “click here.” Link text states the destination or action.
- Focus ring follows the state conventions.
- External links always indicate that they open in a new tab, both visually via icon and accessibly via label.

---

## 4. Eyebrow and section heading

- **Eyebrow:** Source Sans 3 Bold, uppercase, 13/18 desktop/tablet or 12/16 mobile, letter-spacing 0.12em. Ember 600 on Paper/Paper 100; Gold 500 on Spruce 900/800. Optional 24 px rule before or above the text in Ember 500 (light) or Gold 500 (dark). Keep to one line on mobile; if it must wrap, allow two lines without clipping.
- **Heading:** H2 Barlow Condensed 600 per type scale, Ink on light or Paper 50 on dark. Sentence case. Do not include a full sentence as an eyebrow; move longer context to the deck or body.
- **Rule:** 3 px tall, 24 px wide, 4 px radius. Decorative, hidden from assistive technology.
- No animation.

---

## 5. Fact row and fact item

Used in the hero, calendar reminder band, and contact card.

- Each item = 20 px icon + label text. Icon is decorative and hidden from assistive technology; the text carries the meaning.
- On a dark surface: icon Gold 500, text Paper 100, label in Source Sans 3 Semibold 16/24.
- On a light surface: icon Spruce 700, text Ink/Stone 700.
- Items can wrap as whole units; do not split an icon from its label.
- Used in hero with stacked rows, separated by 1 px Paper 50 at 16% opacity rules. Optional compact variation in a horizontal row on wider screens if wrapping remains clean.

---

## 6. Value label

Four labels in the Home About section: Leadership, Character, Teamwork, Outdoors.

- Arrangement: inline flex with a 24 px Gold 500/Spruce 700 line icon and Source Sans 3 Semibold 16 px label, each in a simple borderless group. Optional top rule in Sand 200.
- 2 × 2 grid on small and medium, one row of four or a 2 × 2 block beside the copy at large depending on space. Keep 16 px gap.
- Not interactive; no hover or pointer cursor.
- Icons are decorative; labels are real text.

---

## 7. Rhythm card

Used four times on Home.

### Anatomy

1. Optional decorative numeral (“01”–“04”) in Barlow Condensed, top-right, 24% opacity, hidden from assistive technology.
2. Eyebrow-style label (“Weekly,” “Monthly,” “Yearly,” “Twice a year”) in Ember 600.
3. H3 in Barlow Condensed 600.
4. Body copy 16/25 Source Sans 3, Ink/Stone 700.
5. Optional link row: “Directions ↗” and “See calendar.”

### Appearance and states

- Background Paper 50, 1 px Sand 200 border, 4 px radius, 24 px padding (20 px small).
- Flat. No shadow. Hovering the card does not lift it or change its border; only links inside respond.
- In card 1, the link row sits at the bottom of the text flow, not absolutely pinned to the card bottom. Cards in the same row stretch to equal height whenever they share a row, but inner content remains top-aligned with links after the body copy; any extra space is at the bottom.
- At 2 × 2 and single-column layouts, cards keep natural height.
- Card 4 has no link. Empty bottom space is fine; do not add a filler button to balance the row.

---

## 8. Contact card

Used on Home (visit band), Contact & Join, and footer (footer has its own layout).

### Home and Contact & Join variants

- Flat card, Paper 50 fill on Paper 100, 1 px Sand 200 border, 4 px radius, 24–28 px padding.
- Name in Source Sans 3 Bold 20/26 as strong text, not a heading; keep it readable, not huge.
- Rows for phone, email, meeting time, and church/location where applicable. Phone/email are links with 44 px minimum height and a leading icon. On Home, the card may show phone and email as text links; on Contact & Join they are large, explicit Call/Email rows.
- Each row should show the value visibly; do not hide the phone/email behind a button labeled only “Contact.”
- Hover: link text goes Ember 600 on Paper, underline appears; icon shifts subtly if desired. No card-level click.

### Footer variant

- Not a card; text links directly on Spruce 900. Phone/email underlined by default for discoverability. No monospace or tiny text.

---

## 9. Expedition card

Two stacked cards in the Home Adventure section.

- Background Spruce 800, 1 px Spruce 700/Paper 50 at 18% border, 4 px radius, 24 px padding.
- Label (for example, “Jamboree · 2026” or “Up next · Summer 2027”) in Source Sans 3 Bold 12/16 uppercase, Gold 500, tracked 0.10em.
- Title H3 Barlow Condensed 600, Paper 50; location in Paper 100 16/24; detail in Paper 100 16/25.
- No CTA inside the cards. No hover state because they are not interactive.
- Minimum inner spacing: 8 px label→title, 8 px title→location, 8 px location→detail.
- Content is updated by a content owner as trips move from upcoming to past.

---

## 10. Destination list

Two lists beside/below the expedition cards: National park trips and Week-long summer camps.

- List heading: Source Sans 3 Bold 13/18 uppercase, Ember 600 or Spruce 800 on Paper, tracked 0.08em.
- Each item: 16/26 Source Sans 3, Ink; optional small Gold/Spruce trail-marker bullet (8 px wide) that is decorative.
- 1 px Sand 200 rule between items, inset to the bullet.
- Not links. No hover, no chevrons, no fake interactivity.
- Items can wrap; at narrow widths use one column per list, stacked.

---

## 11. Photo tile

Used on Home preview and Photos gallery.

### Home preview tile

- Interactive, whole tile is a link to the album filter.
- Image fills the tile, 4 px radius, overflow hidden. A 1 px inner border is optional to keep light image edges from bleeding into the dark background.
- Label sits in a solid Paper 50 chip (Spruce 900 text) at 12 px inset, bottom-left, 12 px Source Sans 3 Semibold, 4 px radius. The chip has 8 px padding and never sits directly on uncontrolled pixels without its solid background.
- On hover/focus-visible: label chip shifts to Gold 500 fill with Spruce 900 text; image may scale to 1.03; a small arrow icon appears beside the label or shifts 2 px. Label is always visible at rest, including touch.
- Whole-tile focus ring: a 2 px inner gap in Paper 50 plus a 3 px outer ring around the tile bounds. Use Gold 300 on the dark section background.
- Accessible name: “View [album label] photos.”

### Gallery thumbnail

- Interactive; whole tile opens the lightbox (or direct image with JS disabled).
- Image keeps source aspect ratio; 4 px radius; no caption overlay at rest. Album context comes from the heading above the row.
- On hover/focus-visible, a Spruce 900 at 72% overlay appears with a centered image icon and “View photo” in Paper 50. This is a cue only, not the only label; the accessible name includes the alt text and action.
- On touch, tap opens directly; no first-tap overlay.
- If the image fails, keep the tile dimensions and show the alt text/fallback on Paper 100; do not remove the tile or leave an empty hole.
- Disabled/loading states do not apply to tiles; lightbox image loading is handled in the lightbox.

---

## 12. Album filters

### Anatomy

A labelled group of six compact pill links/buttons: All, Troop Meetings (11), Rifle Campout (20), Turkey Shoot (4), COPE & FMSC (1), OA 2026 Fall Induction (2). The count is generated from published content, not typed manually.

### Appearance

- Default chip on Paper: 2 px Spruce 700 border, transparent/Paper 50 fill, Spruce 900 label, 44 px min-height, 14 px horizontal padding (16 px at wider), fully rounded.
- Count: 14 px Source Sans 3 Semibold, 8 px after the label, same color. Display the label followed by a middle dot and the count, for example `Troop Meetings · 11`. For screen readers: “Troop Meetings, 11 photos.”
- Hover: Paper 100 fill, Ember 600 border/text.
- Selected (pressed): Spruce 800 fill, Paper 50 text, Spruce 800/Paper 50 border. To avoid relying on color alone, selected chips use a **bold label** and a 2 px Gold 500 inset bottom indicator. Unselected labels remain semibold. Ensure the Gold indicator is visible against Spruce 800.
- Focus: two-ring focus, Focus Blue outer ring on Paper; inner gap Paper 50.

### Behavior

- On desktop, the filter bar is sticky directly under the 72 px header after the page header has scrolled away. Use an opaque Paper 50 background and a bottom 1 px Sand 200 rule so content passing underneath does not show through.
- On tablet/mobile, it is not sticky; horizontal scrolling is allowed on small screens in a single row when all chips cannot fit. The group can also wrap on medium if all chips fit in two clean rows. Do not clip a chip without a scroll mechanism. Keyboard focus must bring a chip into view.
- Selecting a chip updates the visible album(s) immediately, the count/status, and the URL. See [Photo filter and lightbox state](#14-photo-filter-and-lightbox-state).
- All photos remain viewable in the default state. Filters are progressive enhancement: without JavaScript, the page shows all albums and chips link to album URLs (or the album headings), never to a blank state.
- The filter group uses `aria-label="Filter photos by album"` and each member exposes selected state.

---

## 13. Photo lightbox

### Purpose and structure

A modal dialog that shows the uncropped full photo, album context, counter, and optional approved caption. It replaces neither the gallery nor the direct image link.

### Open behavior

- Activating a gallery thumbnail opens the lightbox at that photo within the current visible sequence.
- Focus moves into the dialog — recommended to the Close button or the dialog container with an accessible name. Background content becomes inert (not focusable or screen-reader reachable) while open.
- Body scroll is locked; the scrollbar gutter is preserved so the gallery behind does not jump horizontally.
- The dialog is labeled “Photo viewer.” Its image uses the photo’s approved alt text. The current position and album are announced.
- Opening a photo adds a history entry (or equivalent) so browser Back closes the lightbox and returns to the gallery instead of leaving the page.

### Controls

| Control | Desktop | Mobile |
|---|---|---|
| Close | 48 × 48 px button, top-right, 24 px inset | Same, top-right, 16 px inset |
| Previous / Next | 48 × 48 px buttons at mid-height, 24 px from side edges; do not cover the photo when there is room | 48 × 48 px buttons in a fixed bottom control row, counter between them |
| Counter | Caption bar below image / bottom row | Bottom control row |
| Keyboard hint | “Use ← → to browse · Esc to close” in the caption area | Hidden on small touch-first screens; screen-reader instructions remain available |
| Caption | Album label, counter, optional caption below the image on a Spruce 900/Spruce 800 solid bar | Same, wraps above the bottom controls |

- Previous is disabled at the first visible photo; Next is disabled at the last. No looping.
- The controls do not fade out on a timer. They remain visible so touch and keyboard users can find them.
- No close-on-image-click unless the click is outside controls and does not conflict with swipe/drag; prefer explicit close and backdrop click only if it does not cause accidental closes while swiping. Design decision: backdrop click closes on desktop; on touch, require the Close button or a swipe-down gesture only if it is reliable — default to the Close button to avoid accidental dismissal.

### Keyboard model

| Key | Action |
|---|---|
| Tab / Shift+Tab | Cycle through the dialog’s controls and caption links only; focus is trapped |
| Escape | Close the dialog, restore focus to the originating thumbnail |
| Left Arrow | Previous visible photo; no action at the first |
| Right Arrow | Next visible photo; no action at the last |
| Home / End | Optional enhancement; jump to first/last visible photo |
| Enter / Space | Activate focused control (native button behavior) |

- When the photo changes, announce “Photo X of Y in [Album]: [alt]” through a polite live region. Do not move focus away from the active control.
- If image loading is slow, keep the dialog and controls responsive, show the loading label in the reserved image area, and allow closing/navigating.
- If an image fails, show its alt text/fallback inside the dialog; do not close the dialog or show a blank screen.

### Touch model

- Horizontal swipe left/right with a 48 px threshold moves next/previous; vertical movement scrolls the caption on very small screens rather than dismissing.
- Do not hijack pinch-zoom. Browser zoom remains available.
- Buttons have 48 px targets with at least 8 px separation.
- No hover-only controls.

### Close behavior

- Closing (button, Escape, or browser Back) removes the `photo` parameter and returns focus to the thumbnail that opened the dialog. If the visitor navigated to another photo while the dialog was open, restore focus to the **thumbnail of the photo last viewed**, which must be visible in the current filter; scroll it into view if necessary.
- Closing preserves the gallery’s scroll position.
- On direct-link load (no originating thumbnail), closing uses the same album and moves focus to the first visible thumbnail or the album heading, whichever gives the clearest orientation. Do not scroll to the top of the page.
- Browser Forward after closing may reopen the photo, consistent with normal history behavior.

### Deep-link and invalid state behavior

- URL pattern: `/photos/?photo=<numeric-id>` (All sequence) or `/photos/?album=<slug>&photo=<numeric-id>` (filtered sequence).
- On load with a valid photo, open the lightbox after the gallery is ready. Ensure the control remains operable if scripts load slowly.
- If `album` is invalid, fall back to All and remove/normalize it. If `photo` is invalid or not in the selected album, ignore `photo`, remove it, and show the album view. Do not show an error page.
- **Decision:** Photo URL parameters use the numeric suffix only (without the `photo-` prefix) for brevity and stability, for example `?album=rifle-campout&photo=82120707280`. In content records and docs the full ID is `photo-82120707280`. Both refer to the same image; the URL never exposes a caption or youth name.
- Shared URLs are not indexed as separate pages; the Photos page is one canonical indexed URL.

### Captions and credits

- Album label and counter are always shown.
- No caption is shown if none is approved.
- An approved caption may appear below the album/counter, max width 640 px, 16/24 Paper 100.
- If a credit is approved, it appears as a separate small line (14/20) beneath the caption, not concatenated into the alt text.

---

## 14. Photo filter and lightbox state

This is the single state model for the Photos page. It is written as outcomes so the future implementation can choose the cleanest mechanism.

### URL-state matrix

| Visitor state | URL | Visible content | Focus / history notes |
|---|---|---|---|
| Default | `/photos/` | All albums and photos, album order | — |
| Album selected | `/photos/?album=rifle-campout` | Only Rifle Campout, 20 photos | Chip selected; count/status says “Showing 20 photos in Rifle Campout.” Selecting a filter adds a history entry so Back restores the previous filter. |
| Photo open from All | `/photos/?photo=82120707280` | All albums behind; lightbox showing photo 2 of All sequence | Opened from the thumbnail; Close returns to the thumbnail. Back closes lightbox. |
| Photo open from album | `/photos/?album=rifle-campout&photo=82120707280` | Only Rifle Campout behind; lightbox at photo 2 of 20 | Close returns to the thumbnail; Back closes lightbox. |
| Invalid album with valid photo | Normalize to `/photos/?photo=82120707280` | All albums, lightbox if photo valid | Remove the invalid album param; no error page |
| Valid album with invalid/foreign photo | Normalize to `/photos/?album=rifle-campout` | That album, no lightbox | Remove the invalid photo param |
| All invalid | Normalize to `/photos/` | All albums | — |

### State transition rules

1. Selecting an album in the gallery:
   - update `album`;
   - remove any `photo` param;
   - hide other album groups;
   - update selected chip, counts, and live status;
   - scroll to the start of the gallery/filter area if the user is far down the filtered-out content, while keeping the filter bar in view;
   - add a history entry for Back/Forward.
2. Opening a photo:
   - set `photo` while preserving `album` if present;
   - determine the visible photo sequence (album only or all albums);
   - open the dialog and move focus in;
   - add a history entry. This must be done so browser Back closes the dialog rather than leaving Photos.
3. Navigating in the dialog:
   - update Previous/Next disabled states at sequence ends;
   - update the alt text, caption, album label, and counter;
   - update the URL’s `photo` value without piling up an extra history entry for every arrow press (replace the current photo entry), so Back closes the lightbox rather than stepping through every viewed image. This is the recommended history behavior; if an implementation prefers stepping through photos with Back, it must not break the requirement that closing returns focus and that direct links work. **Decision for v1:** replace the photo entry while arrowing; Back closes the lightbox.
4. Closing:
   - remove `photo`; preserve `album`;
   - close the dialog, remove inert state, unlock body scroll, and restore focus to the last viewed photo’s thumbnail (or the album heading/first thumbnail on a direct load);
   - if the open was the result of an in-app forward navigation, use a back-equivalent so the closed lightbox state does not create an extra Forward step that reopens it.
5. Browser Back/Forward:
   - Back while the lightbox is open closes it and restores focus.
   - Back after closing changes the filter or leaves Photos, according to the history entries.
   - Forward restores the previous filter/photo state.
6. Filter bar is not usable while the dialog is open because the background is inert. Closing exposes it again.
7. On page load, the page reads the URL and initializes the matching state. No flash of the wrong album is acceptable; the page may briefly show a neutral gallery background while the enhanced state initializes, but core content must not disappear.

### Focus return details

- Always return focus to a visible element. If the last-viewed photo belongs to an album that is visible (the normal case), focus its thumbnail and scroll it into view if needed. If a direct-link load did not have a thumbnail origin, focus the first visible thumbnail or the album group heading.
- Do not return focus to a thumbnail that is hidden by the active filter.
- Do not reset scroll position unless the closed dialog was opened from a deep link and there is no meaningful prior scroll position; in that case, scroll so the album heading is comfortably below the sticky header.

---

## 15. Calendar embed frame

- Structure: white card, 1 px Sand 200 border, 4 px radius, optional 3 px Gold 500 top accent. Toolbar row (title left, outlined external button right) with 1 px Sand 200 divider. Iframe below. Always-visible helper line below.
- The external button is an outlined light-surface button: Spruce 700 border, Spruce 900 text, external icon; hover Paper 100 fill and Ember 600 border/text.
- Mobile callout is a Paper 100 card with a filled Spruce 800 button; no toolbar duplication is removed from the embed frame.
- The iframe is not wrapped in an anchor and does not receive a custom click overlay. It must be interactable by keyboard and touch.
- Full requirements and states are in [Calendar integration](08-calendar-integration.md).

---

## 16. Steps list

Used on Contact & Join.

- Ordered list semantics (01, 02, 03). The numerals are decorative-style but the order is meaningful, so use a real ordered list for assistive technology; style the numbers as Barlow Condensed 700 40/40 Ember 600 (on Paper).
- Each step: numeral at left or above; compact H3 title in Source Sans 3 Bold 20/26; body 16/25 Stone 700 or Ink. Spacing 24–28 px between steps, optional 1 px Sand rule between.
- On mobile, numeral and title can sit on one line with body underneath; **do not** put the numeral and body in two tiny columns that squeeze text below 30 characters per line.
- No hover state; steps are not links. The contact card immediately before/alongside is the action.

---

## 17. First-visit note cards (conditional)

- Paper 50 or Paper 100 cards with 1 px Sand border, 4 px radius, 24 px padding; three across at large, stacked below 1024 px. Compact H3 title in Source Sans 3 Bold 18/24; body 16/25.
- Publish only after answers are confirmed. If not approved, remove the component and its section entirely.
- If an answer includes accessibility details, keep them in plain text and include where to ask for help; never use an icon alone.
- No placeholder icons implying features that are not confirmed (for example, do not use a wheelchair icon unless an accessible route is actually confirmed).

---

## 18. Empty state

Used on History.

- Centered, max 560 px text block with a small decorative trail-blaze mark above. H2 Barlow Condensed 600 30–36 px; body 18/28 Stone 700; underlined text link to Contact & Join.
- Generous vertical padding; faint topo motif optional.
- No fake cards, disabled buttons, countdown, or “coming soon” badge.
- Accessible heading structure includes the empty-state H2 under the page H1.

---

## 19. Footer

- Structure and copy per global chrome. Group headings are not links. Links are real anchors with underlines on hover; phone/email underlined by default.
- On mobile, the brand group comes first, then Explore, Meet with us, Contact. Each group is separated by 32 px. Do not use an accordion for footer groups.
- The legal year is current/generated, not typed once and forgotten.
- The footer remains on the 404 and empty History pages.

---

## 20. Image and fallback behavior

- Every image in a reserved layout box has explicit dimensions or aspect ratio so a missing/failed image does not collapse the layout.
- If an image fails:
  - Home hero: show the photo alt/fallback text on a Spruce 800 panel of the same dimensions; do not let the hero collapse. The headline and CTAs remain fully usable.
  - Home feature images: show a Paper 100 panel with the alt text in 16/25 Stone 700.
  - Gallery thumbnails: show a Paper 100 tile of the same row dimensions with the alt text or a short “Photo unavailable” message plus alt.
  - Lightbox: show the alt text/fallback centered in the dialog area; controls remain usable.
- Alt text must never be hover-only or truncated with ellipsis in a way that hides its meaning. In small tiles, the full alt text is still conveyed to assistive technology; the visible fallback may wrap or show a short label plus the plain description in a tooltip/details pattern. Keep it simple: display the alt string if it fits; otherwise show “Photo unavailable” visibly and keep the alt as the accessible name.

---

## 21. Motion and animation

| Interaction | Behavior | Duration | Reduced-motion behavior |
|---|---|---|---|
| Button/link hover | Color shift only | 150 ms | Color change may remain (it is not motion) or become instant |
| Photo tile hover | Image scale to 1.03; label arrow shift 2 px | 180–220 ms | No scale; no arrow movement |
| Mobile drawer | Slide from right; backdrop fade | 200 ms | Instant open/close |
| Lightbox | Backdrop and content fade in; no zoom/bounce | 160–180 ms | Instant |
| Header shadow | Fade in once scrolled | 120 ms | Instant |
| Sticky filter bar | None | — | — |
| Filter changes | Immediate content swap; no animated layout | — | — |
| Image loading | Static “Loading…” label; no spinner required | — | — |

- Never use animation that blocks access to content. No auto-playing carousels or tickers.
- Respect `prefers-reduced-motion` for all transitions, smooth scrolling, and hover transforms.
- Do not animate focus movement; focus returns immediately.

---

## 22. Progressive enhancement

Core content and all photos must remain available if JavaScript is unavailable or fails.

| Feature | Enhanced behavior | No-JavaScript fallback |
|---|---|---|
| Primary navigation | Active state and drawer focus management | All nav links are visible/reachable; mobile menu uses a native disclosure that still opens |
| Gallery | Filtering, URL state, lightbox dialog, live count | All photos and album headings render. Filter chips link to album URLs or headings rather than doing nothing. Each thumbnail links directly to its full image (new tab) so photos remain viewable. |
| Photo lightbox | Modal, keyboard/swipe navigation, deep links | Thumbnails open the direct image file at an appropriate size. No dead clicks. |
| Calendar | Embedded sheet, toolbar link | Iframe and all links are plain HTML; embed still loads; direct link still works |
| External links | Icon + accessible new-tab notice | Standard link behavior with visible icon/label |
| Home / other pages | No essential JavaScript | Fully readable and navigable |

The site should not hide content behind an “enable JavaScript” message. If an enhancement fails, the default state (All photos visible) is the fallback.

---

## 23. Interaction QA scenarios

Test each scenario by keyboard and pointer/touch:

1. Header nav reaches every page; active state is clear on all five routes.
2. Mobile menu opens, focus is trapped, Escape closes, focus returns to Menu, background does not scroll.
3. Resize from drawer-open mobile to desktop; drawer closes and background scroll unlocks.
4. All primary/secondary buttons have hover/focus/active states on light and dark surfaces.
5. Header CTA, hero CTA, end-band CTA, contact card, footer links all reach `/join/`.
6. Phone link opens dialer; email link opens mail with subject; directions opens Google Maps in a new tab.
7. Selecting each album filter shows the right group, updates the count and URL, and Back restores the previous filter.
8. Opening a photo from All shows the correct sequence count; opening from a filtered album shows the filtered sequence.
9. Arrow keys stop at the first/last photo; disabled controls are not misleading; no wrap.
10. Escape and Close restore focus to the correct thumbnail, including after arrowing to another photo.
11. Browser Back while lightbox is open closes it; Forward reopens it. Back after closing changes the filter or leaves Photos as expected.
12. Direct link to a photo opens it; closing removes the photo parameter and leaves focus in the gallery.
13. Invalid album/photo parameters fall back gracefully with no error page.
14. Calendar external link is visible and usable with the iframe blocked, slow, or unavailable.
15. Image failure shows a fallback and does not collapse layout.
16. With JavaScript disabled, the gallery still displays all photos and each can be opened/viewed.
17. Reduced-motion mode removes zoom/slide/fade animation.
18. Page zoom at 200% and 400% does not create horizontal page scrolling at 320 px, except inside the third-party calendar iframe and horizontally scrollable filter strip.
