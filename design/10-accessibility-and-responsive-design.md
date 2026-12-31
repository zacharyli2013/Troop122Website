# 10 — Accessibility and Responsive Design

## Commitment and target

Troop 122’s site should be usable by prospective families, current families, and community members regardless of device, input method, language ability, vision, hearing, or motor ability.

**Target:** WCAG 2.2 Level AA for all troop-authored pages and components.

**Scope limitation:** The Calendar page embeds third-party Google Sheets content. Its internal markup, keyboard behavior, zoom behavior, and screen-reader experience are controlled by Google and change without notice. The troop cannot certify the inside of that iframe as WCAG conformant. The design therefore:

- makes the troop-authored page around it accessible,
- gives the iframe a title and a keyboard path in and out,
- keeps the recurring meeting time, contact route, and a direct “Open in Google Sheets” link in accessible HTML outside the iframe,
- does not make the iframe the only way to get the schedule,
- and explicitly records this limitation rather than claiming otherwise.

The Google Maps directions link is also third-party, but it is a normal external link, so no embedded third-party content is needed there.

No audio or video is part of v1. There are no forms, accounts, timed activities, or user-generated content.

---

## Design requirements by WCAG principle

### Perceivable

#### Color and contrast

- All body and interface text uses pairings listed in [the visual identity contrast table](03-visual-identity.md#contrast-reference). Small text meets at least 4.5:1; large text meets at least 3:1. Do not introduce new color pairings without checking them.
- Text is not placed directly over uncontrolled photo areas. Home photo labels sit in solid Paper 50 chips; gallery hover cues sit on a solid dark overlay; the hero uses a separate solid copy panel. If a future design puts text over a photo, it needs a solid backing or a scrim tested at the actual text sizes and positions.
- Color is never the only indicator:
  - current nav item = color + underline/indicator + `aria-current`,
  - selected filter = fill + weight/indicator + pressed state,
  - links in running copy = underline + color,
  - disabled lightbox controls = dimmed + disabled state + sequence position.
- Placeholder or helper text is not made intentionally faint. Helper lines use Stone 700 or Paper 100, not light gray.
- Focus indicators meet contrast against the adjacent surfaces: Focus Blue on Paper/Paper 100, Gold 300 on Spruce 900/800, with a contrasting gap ring. Do not rely on a 1 px outline.

#### Text size, spacing, and reflow

- Body text is 17–18 px on mobile and desktop, never smaller than 16 px for running copy. Captions may be 14 px. Eyebrows are 12–13 px and are short labels, not body copy.
- Text can be resized to 200% without loss of content or functionality. At 400% zoom on a 1280 px viewport (equivalent to 320 CSS px), content reflows into a single column with no horizontal scrolling for troop-authored pages.
- No images of text are used for headings, buttons, labels, or body copy. The logo is a text/vector wordmark with accessible text; favicon is decorative.
- Line height is at least 1.5 for body copy (28 px on 18 px body), 1.4 for headings and UI controls. Text remains readable when users increase line spacing, paragraph spacing, word spacing, or letter spacing; avoid fixed-height text containers.
- Do not truncate meaningful body copy with line-clamp. Long camp names, email addresses, and headings wrap rather than clip/ellipsize.

#### Images and non-text content

- Every meaningful image has approved alt text from the [photo inventory](07-photo-inventory.md). Gallery photos, Home feature images, the contact icons' text labels, and the iframe have text alternatives.
- Decorative graphics (topo pattern, accent rules, decorative numerals, value-label icons accompanying text, small History mark, 404 mark) are hidden from assistive technology.
- Icon-only controls have accessible names. Icons that are part of a labelled control are decorative.
- No CAPTCHA, decorative audio, or flashing content.
- Images that fail to load keep their layout space and display alt text/fallback; see [Components](09-components-and-interactions.md#20-image-and-fallback-behavior).

#### Structure and relationships

- Use real headings, lists, landmarks, and buttons. Do not build headings out of styled paragraphs or links out of clickable divs.
- One H1 per page; heading levels are sequential and do not skip.
- Pages use:
  - a `<header>` banner with logo and nav,
  - a `<nav>` labelled for primary navigation (and footer navigation labelled separately, e.g. “Footer”),
  - a `<main>` target for the skip link,
  - a `<footer>` contentinfo landmark.
- Lists use real list markup: main navigation, footer link groups, destination lists, steps, rhythm cards if presented as a list, and gallery photo sets.
- The filter group is labelled “Filter photos by album”; an album group is labelled by its H2; the lightbox is a labelled modal dialog.
- Table content appears only inside the embedded Google Sheet. The site does not create its own data tables.

### Operable

#### Keyboard

- All functionality is operable with a keyboard: navigation, mobile menu, album filters, thumbnail opening, lightbox navigation/closing, external links, phone/email links, and the iframe entry/exit.
- Skip link is the first focusable element and moves focus to `<main>`; it is visually hidden until focused.
- Logical focus order follows visual reading order on every breakpoint. On stacked mobile layouts, the DOM order matches the visual order (copy, then image, then next section).
- No keyboard traps. Modal components (mobile menu, lightbox) trap focus only while open and release it on close.
- Focus indicators are always visible, high contrast, and not obscured by sticky headers, drawers, or overlays. When focus moves to a target near the top, scroll-padding accounts for the 64/72 px header and, on Photos desktop, the sticky filter bar.
- Keyboard shortcuts exist only inside the lightbox (Left/Right/Escape) and do not override browser or assistive-technology shortcuts. No single-character shortcuts on general pages.

#### Touch and pointer

- All interactive targets are at least 44 × 44 CSS px, and at least 48 × 48 px for primary buttons, mobile nav items, filter chips, lightbox controls, and contact rows. Adjacent targets have at least 8 px separation where practical.
- Hover is never required to discover or use functionality. Home tile labels and gallery album context are visible without hover; lightbox controls stay visible.
- Photo tile hover overlay is a cue only; tapping the tile opens the photo directly.
- No drag-only controls. The lightbox also offers buttons for previous/next, so swipe is an enhancement.
- Sticky header/filter areas do not cover focused content at high zoom.

#### Timing and motion

- No time limits, auto-advance, autoplay, blinking, or moving text.
- All motion is decorative and short (see [visual identity motion](03-visual-identity.md#motion-and-interaction-feel)). In reduced-motion mode, photo zoom, drawer slide, and lightbox fades are removed; state changes still complete.
- No scrolling animation is required to reveal content. All sections are present and visible without scrolling animations.

#### Pointer gestures and dragging

No functionality requires a path-based gesture or dragging. Swipe is optional in the lightbox; buttons provide the same function.

### Understandable

- The site language is set to English (United States).
- Navigation and component placement are consistent across pages.
- Labels are predictable. Buttons and links name their destination: “Plan a visit,” “Open in Google Sheets,” “Get directions,” “See calendar.” No “click here” or bare “read more.”
- External links that open in a new tab are labeled; the new-tab notice is part of the accessible name, not icon-only.
- Phone links expose the number visually and in the accessible name. Email links expose the address.
- No forms, so no validation error handling is needed in v1. If a form is added later, accessible labels, instructions, error identification, and error prevention must be designed before launch.
- Content avoids unexplained jargon and abbreviations on first use:
  - “Patrol Leaders’ Council, or PLC” is spelled out on Home before the abbreviation is used alone.
  - “OA” and “COPE” appear in album labels; if album descriptions are approved, expand them only after confirming preferred wording. Assistive technology users get the same album names as sighted visitors. Do not invent expansions.
- Reading level: aim for plain, direct sentences. Long official park/camp names are acceptable as proper nouns. Provide short context around lists.

### Robust

- Use native semantic elements first. ARIA is added only for states that HTML does not express (for example, `aria-pressed` on filter chips, `aria-current` on nav, dialog semantics on the lightbox, expanded state on the menu button).
- Accessible names and states stay in sync when a component changes (menu expanded, filter pressed, lightbox open, previous/next disabled).
- Content is present in the initial document; it is not injected only after scripts run. Progressive enhancement requirements are in [Components](09-components-and-interactions.md#22-progressive-enhancement).
- Third-party iframe has a title; it does not use an overlay that blocks its content or a scripted replacement of Google’s interface.
- Phone numbers, email, and directions work as standard links with conventional URL schemes.

---

## Heading outline by page

| Page | H1 | H2 / H3 structure |
|---|---|---|
| Home | Scouts lead the adventure. | H2 Who we are → H2 How we meet + H3 for the four rhythm-card titles → H2 Scout-led + H3 “Learning by doing.” → H2 From the trail → H2 Adventure ahead + H3 for the two expedition titles → H2 Visit a meeting (the contact name is strong text, not a heading) |
| Photos | Photos | H2 for each visible album. Lightbox is a dialog, not a page section; no heading order changes behind it. Empty filtered-out albums are not in the accessibility tree. |
| Calendar | Troop calendar | H2 for the meeting reminder band (optional but recommended). The sheet title in the toolbar is a plain strong label in a labelled region, not a page heading; the iframe has its own title. |
| History | History | H2 empty-state message. Future: H2 chapter headings, H3 milestone titles. |
| Contact & Join | Come see a meeting. | H2 When and where we meet (may be visually hidden); H2 Questions before you visit?; H2 From first hello to first campout + H3 for each step title; conditional H2 Before you come + H3 for each note title. |
| 404 | You’ve wandered off the trail. | No additional headings required. |

**Heading levels versus visual styles:** The compact heading style in the typography table is a visual size, not a semantic level. Small titles such as step titles, first-visit note titles, and compact card headings are **H3** elements when they sit directly under an H2, styled at 20/26 Source Sans 3 Bold (18/24 in the optional note cards). Do not skip from H2 to H4. Rhythm and expedition titles are H3. Contact card names are strong text, not headings.

---

## Component-specific accessibility requirements

### Header and mobile menu

- Banner landmark; wordmark link has an accessible name (“Troop 122 — home”).
- Primary nav in a labeled `<nav>`. The menu toggle is a `<button>` with programmatic expanded state and relationship to the drawer.
- Drawer focus trap and return-focus behavior as specified.
- The drawer’s links remain in normal DOM order and are not hidden from assistive technology when the drawer is closed via display only if a keyboard user could reach them; make the closed drawer truly unavailable until opened.
- Body scroll lock does not change zoom or orientation behavior.

### Buttons, links, and filters

- Buttons activate with Enter/Space; links with Enter. Do not mix semantics.
- Icon-only buttons have accessible names (Close, Previous photo, Next photo). The hamburger button has a visible “Menu” label in addition to the icon.
- External-link icon is marked decorative; “opens in a new tab” is included in the accessible name.
- Album filters expose pressed state and counts. Filtering announces a concise status, not a verbose re-read of all photos. Focus stays on the selected filter. Do not move focus unexpectedly to the gallery.

### Photo gallery and lightbox

- Gallery thumbnails are real interactive elements with accessible names built from alt text and action. They do not rely on surrounding visual layout for meaning.
- Thumbnail hover overlay text “View photo” is not the sole name.
- Lightbox:
  - role dialog, modal; labelled “Photo viewer”;
  - focus enters on open and is trapped;
  - Escape closes;
  - Left/Right change photos only within the visible sequence;
  - Previous/Next are disabled at sequence ends;
  - the image has alt text; the caption/counter/album are readable;
  - changes are announced politely (“Photo 4 of 11 in Troop Meetings…”);
  - focus returns to the correct thumbnail;
  - background is inert and not reachable by screen reader while open.
- Do not use a “live region” that announces on initial page load. Announce only after user-initiated filter or photo changes.
- The dialog must remain usable at 200% text zoom and short landscape viewports; caption text can scroll inside the dialog if necessary.

### Calendar embed

- The iframe title is present: “Troop 122 calendar of events (Google Sheets).”
- The iframe is in reading order after the toolbar; no tabindex hacks. It must be possible to Tab into it, interact as Google permits, and Tab out.
- The direct link is outside the iframe and always visible. On mobile, it precedes the iframe.
- The page does not depend on iframe content for the meeting time, address, or contact path.
- Record that the inside of the Google Sheets embed is third-party and may not meet AA. Run manual checks; do not block launch solely because a third-party tool cannot be fully audited, but ensure the alternative is prominent and the limitation is disclosed internally.

### Contact and Join

- Phone link name includes the action and full number; email link includes action and full address. Displayed text matches the accessible name content.
- The address is marked up as an address group (`<address>`) or plain structured text; the directions link names the destination.
- Steps use an ordered list so the sequence (“1 of 3”) is conveyed.
- Contact card stacks on mobile without reducing email size or breaking the address into hard-to-parse fragments. Prevent awkward mid-word wrapping by allowing the email to wrap at a sensible breakpoint only if necessary; the full address remains readable and selectable.
- No contact form and no error states.

### Empty History state

- H2 empty-state text is a real heading.
- Decorative mark and topo motif are hidden from assistive technology.
- Contact link purpose is clear in the link text itself.
- While the page is `noindex`, it remains in the navigation and is announced correctly; `noindex` does not affect accessibility.

### 404

- Clear H1 and recovery links; no reliance on large decorative “404” art alone.
- Correct HTTP status. Focus lands at the top of the page on navigation.

---

## Screen-reader checklist

Test with at least one desktop screen reader (NVDA on Windows or VoiceOver on macOS) and one mobile screen reader (VoiceOver on iOS or TalkBack on Android), using current browser versions.

- [ ] Page title and language are announced correctly.
- [ ] Landmarks: banner, navigation, main, contentinfo; skip link works and moves focus to main.
- [ ] Headings list follows the intended outline; no skipped levels; one H1 per page.
- [ ] Images announce approved alt text; decorative patterns/rules are silent.
- [ ] Icon-only controls have names; external links include the new-tab notice.
- [ ] Menu button announces expanded/collapsed; drawer focus is contained; Escape and close return focus.
- [ ] Filter chips announce their selected state, counts, and grouping label.
- [ ] Filter changes announce the result count; focus stays on the selected chip.
- [ ] Thumbnails announce meaningful names and roles.
- [ ] Lightbox dialog is announced on open; focus is contained; Escape closes; arrows navigate; previous/next disabled states are announced; image/counter/album are announced on change.
- [ ] Closing the lightbox returns focus to the correct thumbnail or album heading.
- [ ] Phone/email links read naturally and display full values.
- [ ] Calendar iframe title and direct link are announced; iframe is reachable and escapable.
- [ ] History empty state and 404 are understandable without sight of decorative graphics.
- [ ] No unlabeled controls, stray focus stops, or hidden interactive elements.

---

## Keyboard test script

Run on each page and at 320 px (or equivalent 400% zoom) and 1440 px widths.

1. Press Tab on page load: skip link appears first; activate it; focus lands in main content.
2. Tab through header: logo → nav links → Contact & Join; active state is visible; focus is never hidden under the sticky header.
3. At narrow width, open the menu with Enter/Space. Tab cycles within the drawer. Press Escape; focus returns to the menu button. Repeat with the Close button and backdrop.
4. On Home, reach hero CTAs and both rhythm-card links. Confirm external directions opens a new tab, calendar link navigates.
5. On Photos, Tab through chips. Activate each with Enter/Space. Confirm pressed state and live result count. Use Shift+Tab to move back; focus remains visible in horizontal scroll.
6. Tab to the first thumbnail, press Enter to open the lightbox. Confirm focus is inside. Tab cycles close/prev/next/caption. Press Right Arrow repeatedly to the end; Next becomes disabled and does not wrap. Press Left Arrow back. Press Escape; focus returns to the last-viewed photo’s thumbnail.
7. Open a photo, then press browser Back. Lightbox closes instead of leaving Photos. Press Forward; it reopens.
8. Open a direct photo URL, close with Escape, confirm focus moves into the gallery and the `photo` parameter is removed.
9. On Calendar, Tab into the toolbar external link and helper link; Tab into the iframe, then Tab out. Confirm focus returns to the page in a predictable place.
10. On Contact & Join, reach phone and email links; confirm they are single tab stops with clear accessible names and that the directions link indicates a new tab.
11. On History, reach the contact link. On 404, reach home and recovery links.
12. Confirm no focus indicator is clipped and no focus goes to hidden/inert background content.

---

## Responsive design specification

### Breakpoints

| Name | Width | Header | Columns | Key layout changes |
|---|---|---|---|---|
| Small | 320–639 px | 64 px sticky header; drawer full-width; utility bar hidden | 4 | Everything stacks. Hero copy then image. Rhythm cards 1-col. Home mosaic 1-col. Gallery rows ~160 px. Calendar direct-open callout first; embed 460 px. Join all blocks stacked. Footer stacked. |
| Medium | 640–1023 px | 64 px header; drawer 360 px; utility bar hidden | 8 | Hero stacked. About/Scout-led copy before image. Rhythm cards 2 × 2. Home mosaic 2-col. Adventure lists then cards. Gallery rows ~230 px; chips can wrap, non-sticky. Calendar embed 640 px. Contact & Join contact and steps stack below 900 px; may use two columns at wider medium only if measure stays readable. Footer brand row then three columns. |
| Large | 1024–1439 px | 72 px header + 36 px utility bar above; full nav | 12 | Split hero. About/Scout-led two-column. Rhythm 2 × 2. Home mosaic 2 large + 3 small. Adventure lists/cards two blocks. Photos sticky filter bar and 300 px rows. Contact & Join hero split and contact/steps split. Footer 4 columns. |
| Wide | 1440 px+ | Same as Large | 12, max content 1200 px | More outer space; Home hero image can extend to right viewport edge; content measures stay capped. Rhythm cards go 4-across at ≥1440 px. |

These breakpoints are deliberate: 1024 px is where the full nav, split hero, and two-column layouts become comfortable; 640 px is where small-screen stacking gains enough room for two-column cards; 1440 px is where four rhythm cards have enough text width within the 1200 px content frame.

### Reflow and overflow rules

- **General:** no horizontal scrolling of the page at 320 CSS px and 400% zoom. Long words, headings, and the email address wrap rather than overflow. Code-like or unbreakable strings in copy should allow wrapping.
- **Images:** all images scale down with width; explicit dimensions/aspect ratios reserve space. Gallery row heights adjust at breakpoints. No full-bleed image forces a page wider than the viewport at 320 px.
- **Header:** nav collapses to drawer below 1024 px. At high zoom on a wide physical screen, the CSS viewport may fall below 1024 px and the drawer must activate normally.
- **Hero:** copy is never overlaid on uncontrolled photo pixels at small widths. The full 4:3 image below the copy scales to the viewport.
- **Rhythm cards:** one/two/four columns as specified. Text never sits in a fixed-height box.
- **Home photo mosaic:** five tiles in one column at small; 2-col at medium; 2 + 3 at large/wide. Labels remain visible and wrap if needed.
- **Destination lists/cards:** stack at small; card labels and titles wrap; no fixed heights.
- **Filter chips:** horizontal scroll/wrap on small/medium. The page itself must not gain horizontal scroll because of the chip strip; contain the strip within a region. Ensure focus indicators on chips are not clipped by the scroll container (use padding/scroll margins).
- **Gallery rows:** justified rows preserve aspect ratios; on 320 px, rows around 160 px high may leave one portrait photo at a natural width, never stretched. At 200% text zoom, captions/album headings wrap and rows still fit.
- **Contact card:** email stays selectable and readable; if it cannot fit on one line, allow a wrap at a sensible point or shrink the card padding, not the font.
- **Calendar:** the embed is contained in its frame. On small screens the 460 px iframe can scroll internally; that is the only intended horizontally scrollable/tiny-text region. The direct link precedes it. The toolbar wraps title and button onto two lines if needed; no clipped labels.
- **Lightbox:** at 320 px wide or short landscape, image fits available height, controls move to a bottom row. Caption text can wrap and scroll. The dialog must not cause horizontally scrolling page content.
- **Footer:** columns stack; email and address wrap; touch targets 44 px minimum.

### Orientation

- Both portrait and landscape are supported. On landscape phones, the hero stacks if the CSS width is below 1024 px and remains usable with reduced height. The lightbox must adapt to a short viewport; controls remain visible and the image isn't forced beneath the fold.
- No orientation lock. Do not display content only in one orientation.

### Zoom and text resizing

- Page must remain functional at 200% browser zoom on desktop and at 400% (1280 px → 320 CSS px).
- Test browser text-only zoom / increased default font size. Fixed-height buttons and chips should grow with text; set minimum heights, not fixed heights that clip. Line-height and wrapping hold.
- Disable sticky behavior or adjust scroll offsets if sticky elements cover too much of the viewport at high zoom (for example, when the header plus sticky filter bar consumes excessive vertical space). Sticky is never allowed to obscure focused controls.

### Fonts and performance across devices

- Self-host the two families; avoid blocking rendering on fonts; use a swap strategy so text is readable immediately. Fallback fonts have similar metrics where practical to limit layout shift.
- Mobile devices should not download unneeded font weights. Gallery images lazy-load. Respect Save-Data where the implementation can use it to choose smaller candidates without removing content.

### Data and tables

- No site-authored data tables in v1. The Google Sheet is third-party; see its constraints in [document 08](08-calendar-integration.md#sheet-presentation-standards).
- If a future event table is added, it must be real table markup with headers, captions, and responsive scrolling within a labelled region.

---

## Testing plan

### Automated checks (support, not proof)

- Run an accessibility scanner (for example, axe-core or WAVE) on every page state: Home, default Photos, each filter, lightbox open, Calendar, History, Contact & Join, 404, and mobile menu open.
- Run Lighthouse accessibility checks; investigate every failure and review warnings manually.
- Run an HTML validator and check heading order/landmarks.
- Do not treat a clean scanner as completion. Automated tools catch only a subset of issues.

### Manual checks

- Keyboard-only pass (script above).
- Screen-reader pass (checklist above) on at least one desktop and one mobile screen reader.
- Contrast checks with a reliable tool, including hover/focus/selected/disabled states and photo label chips.
- 200% zoom, 400% reflow at 1280 px, increased text spacing (line height 1.5×, paragraph 2×, letter spacing 0.12em, word spacing 0.16em).
- Reduced-motion mode.
- Windows High Contrast / forced-colors mode: ensure links, buttons, focus, selected filters, and boundaries remain distinguishable. Do not rely solely on background images for meaning.
- Screen orientation change on a phone.
- Slow network/throttled loading for gallery and calendar; confirm no layout shift and fallbacks remain readable.
- JavaScript disabled for Home, Photos, Calendar, History, Contact & Join.

### Browser and device matrix

Test the current and previous major versions where practical:

- Windows: Chrome, Edge, Firefox.
- macOS/iOS: Safari, Chrome, iOS Safari; VoiceOver on one iOS device.
- Android: Chrome; TalkBack on one device.
- Windows screen reader: NVDA with Firefox or Chrome.
- Resolutions: 320 × 640, 360 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1280 × 800, 1440 × 900, 1920 × 1080.

---

## Known limitations and mitigations

| Limitation | Impact | Mitigation |
|---|---|---|
| Google Sheets embed is third-party and may have accessibility gaps | Screen reader, keyboard, and zoom experience inside the sheet may be inconsistent; Google can change it | Iframe title, direct link always visible, mobile link first, meeting facts outside iframe, sheet authoring standards, manual testing; do not claim AA conformance for the iframe |
| Source photos have limited resolution | Large hero/lightbox on high-DPI screens may look softer; no extra detail with upscaling | Use responsive derivatives without upscaling; use split hero instead of full-width; request higher-resolution originals before launch if available |
| Photo consent not yet confirmed | Some photos may be removed after design handoff | Pre-launch tracker and hold flags; fallback Home tiles can be swapped without redesign |
| History empty state is intentionally thin | Page has little utility until real history is supplied | Keep it out of search indexes while empty; provide contact link; publish future template only with verified content |
| No contact form | Visitors without an email app or phone capability cannot send a website message | Phone and email are shown in text and as links; email address is selectable. A form was intentionally excluded rather than collecting data without an owner/backend |
| External navigation may leave the site | Google Sheets/Google Maps open third-party pages | Clear external-link labels and icons; new-tab notice; directions open in a new tab |
| No audio/video described | Not applicable to v1; if added later, captions/transcripts become mandatory | Add media accessibility requirements before adding media |

---

## Pre-launch accessibility checklist

- [ ] All custom pages target WCAG 2.2 AA and have been manually reviewed.
- [ ] Heading outline is sequential on every page; exactly one H1.
- [ ] Skip link works; landmarks and nav labels are present.
- [ ] Keyboard-only pass completed for all pages and states.
- [ ] Mobile menu focus trap/return and drawer state verified.
- [ ] Focus indicators visible on light, dark, photo, selected, and disabled states.
- [ ] Filter chips expose selected state; live count works; focus stays on chip.
- [ ] Lightbox dialog focus order, Escape, arrow keys, disabled ends, live announcement, background inert, and focus return verified.
- [ ] Alt text approved for all published photos; flagged photos removed or resolved; decorative graphics hidden.
- [ ] Color contrast spot-checked for all text and UI states.
- [ ] Text at 200% and 400% reflow tested; no horizontal page scroll at 320 CSS px.
- [ ] Text spacing overrides do not clip content.
- [ ] Reduced-motion mode removes transforms/animations.
- [ ] Forced-colors mode remains usable.
- [ ] Screen-reader passes completed on desktop and mobile.
- [ ] External links announce new-tab behavior.
- [ ] Phone/email links have clear accessible names and full values.
- [ ] Calendar iframe title present; direct link accessible before/outside the iframe; mobile link precedes embed.
- [ ] History empty state and 404 announced sensibly.
- [ ] JavaScript-disabled fallback for gallery navigation verified.
- [ ] Third-party embed limitations documented internally.
