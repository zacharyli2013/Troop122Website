# 03 — Visual Identity

## Concept: “Campfire Field Guide”

Troop 122’s site should feel like a field guide kept by a troop that actually goes outside: warm paper, forest greens, firelight accents, bold hand-lettered-feeling headlines, and photographs with real weather and real people in them.

The identity is **warm, grounded, and ready** — never corporate, never military, never cartoonish. It borrows the useful parts of a field guide (clear labels, numbered sections, maps, observation notes) without turning the site into a scrapbook or a costume.

**Tagline:** *Scouts lead the adventure.*

**Mood words:** campfire, trailhead, field notes, canvas, evergreen, ember, honest, capable, welcoming.

**What to avoid:** generic stock outdoor photography, fake distressed textures, heavy drop shadows, wood-grain backgrounds, camouflage patterns, red-white-and-blue bunting, excessive round pills, illustrated clip-art children, cartoon mascots, faux handwritten body copy, and BSA emblem lookalikes.

---

## Wordmark and short mark

No logo files were supplied. Version 1 uses a text-led identity that can be produced cleanly without borrowing official Scouting marks.

### Primary horizontal lockup

Used in the header and footer at larger sizes.

```
┌────────┐   TROOP
│  122   │   122
└────────┘   SCOUTS BSA · MILL CREEK, WA
             (optional descriptor line; omit in tight spaces)
```

- **Short mark:** a small gold “trail blaze” tile — a 4:5 rounded rectangle with one clipped corner — holding the numerals **122** in Barlow Condensed ExtraBold, Spruce 900. It is an original troop mark, not a BSA emblem.
- **Wordmark:** line one, “TROOP” in Source Sans 3 Bold, uppercase, widely tracked (0.16em), small. Line two, “122” in Barlow Condensed Bold at roughly two and a half times the height of line one. Line three, optional descriptor in Source Sans 3 Semibold, uppercase, tracked 0.10em, at 12 px equivalent.
- **Color on dark:** short mark in Gold 500 with Spruce 900 numerals; “TROOP” in Paper 50; “122” in Paper 50; descriptor in Paper 100 at 80% opacity.
- **Color on light:** short mark in Spruce 800 with Paper 50 numerals; “TROOP” in Spruce 900; “122” in Spruce 900; descriptor in Ember 600.
- **Minimum size:** full lockup no shorter than 32 px total height on screen; short mark alone no smaller than 24 px. Favicon uses the short mark only.
- **Clear space:** at least half the short mark’s height on all sides. Keep text, borders, and other logos out of that zone.

### Footer / stacked lockup

The mark sits above “TROOP 122” and the tagline “Scouts lead the adventure.” This is the only place the tagline is typeset as part of the identity; elsewhere it is body copy or a heading.

### Usage rules

- Do not stretch, rotate, outline, shadow, or add a fleur-de-lis, stars, stripes, or shield to the mark.
- Do not place the lockup directly on a photograph without a solid or sufficiently darkened backing; use the Paper or Spruce version on a solid field.
- Do not merge an official BSA or council logo into this lockup. If official logos are approved later, place them as separate elements with their own clear space.
- Do not use “Scouts BSA” inside the short mark; it is reserved for the wordmark descriptor and body copy.

### Favicon and app icon

- **Favicon:** the gold trail-blaze tile with Spruce 900 “122,” legible at 16 px and 32 px. Test at both sizes; if 16 px is too soft, simplify to a solid gold tile with two thick seeded bars or use a bold “122” without fine detail.
- **Apple touch / app icon:** 180 × 180 px version of the short mark on Spruce 900.
- **Social avatar:** short mark centered on Spruce 900, generous padding.

If the troop later supplies an official logo, the text wordmark can remain for the site header while the official logo is used in a clearly separate, approved position.

---

## Color system

The palette is built from four families: Spruce (structure), Paper (space), Ember (warm accent), and Gold (call-to-action and highlights). Ink and Stone handle text.

### Core palette

| Name | Hex | Role | Contrast notes |
|---|---|---|---|
| Spruce 900 | `#10261F` | Hero copy panel, dark sections, footer, utility bar, lightbox backdrop | Paper 50 text: **14.75:1**; Gold 500 text: **7.55:1** |
| Spruce 800 | `#16382B` | Primary button on light surfaces; deep card surfaces | Paper 50 text: **12.85:1** |
| Spruce 700 | `#24513B` | Hover for Spruce buttons; strong borders on controls; active dark panels | Paper 50 text: **8.40:1** |
| Moss 600 | `#4B6B52` | Decorative rules, small graphic accents, subdued icon fills on dark | Not for small text on light surfaces |
| Ember 600 | `#B94A18` | Eyebrow labels and small accent text on Paper; link color on light | Ink-on-Paper is not its job; Ember 600 on Paper 50: **4.80:1** |
| Ember 500 | `#D86527` | Graphic accent, hover warm-up, decorative marks on dark | On Spruce 900: **4.41:1** — use for large text (24 px+) or graphics only, not body copy |
| Gold 500 | `#E4A83A` | Primary button on dark, small labels on dark, rules, active accents | Ink on Gold 500: **7.84:1**; Spruce 900 on Gold 500: **7.55:1**; never use Gold 500 as small text on Paper |
| Gold 300 | `#F2C879` | Focus ring on dark surfaces; quiet highlights on Spruce | Spruce 900 on Gold 300: **10.48:1** |
| Paper 50 | `#FAF6EC` | Default light page background | Ink text: **15.31:1** |
| Paper 100 | `#F2EBDD` | Alternate section/card background, inset panels | Ink text: **13.42:1** |
| Sand 200 | `#E3D5BC` | Decorative rules, card borders, dividers, subtle image mat | Decorative only; never the only indicator of a control boundary or state |
| White | `#FFFFFF` | Embedded sheet surface, image lightbox content mat if needed | Ink text: **16.6:1** (computed on white) |
| Ink | `#17211C` | Body text, headings on Paper, button text on Gold | On Paper 50: **15.31:1** |
| Stone 700 | `#48544D` | Secondary text, captions, metadata on light | On Paper 50: **7.34:1** |
| Focus Blue | `#0B6E99` | Focus ring on light surfaces and Paper | On Paper 50: **5.25:1** |
| Error | `#A4262C` | Reserved for future error states; no errors in v1 | Not used decoratively |

### Extended neutral

- **Spruce 950 `#0A1A15`** may be used only for the utility bar/footer deepest edge if extra separation is needed. Do not introduce a second dark hue.
- **Paper 25 `#FDFBF6`** is optional for cards on Paper 50; Paper 50 itself is usually sufficient. Keep to one light background per component.

### Color proportions

A typical desktop page should read roughly:

- **55% Paper tones** — open space, cards, text areas.
- **25% Spruce tones** — header, footer, dark bands, hero panel, buttons.
- **12% photography** — the natural greens, browns, and firelight in the images.
- **8% Ember/Gold** — eyebrows, rules, short accent bars, primary buttons, focus and hover states.

Warm colors are accents, not wallpaper. Do not fill entire paragraphs or large cards with Ember. Do not use seasonal color changes (red/green Christmas, orange/black Halloween).

### Color usage rules

- Body text is Ink on Paper or Paper 50 on Spruce. Never body text in Ember 500, Gold 500, or Moss 600 on light.
- Eyebrow text on Paper uses Ember 600, Source Sans 3 Bold, 13/18, tracked 0.12em, uppercase.
- Eyebrow text on Spruce uses Gold 500.
- Buttons use the pairings specified in [Components and interactions](09-components-and-interactions.md#2-buttons), not arbitrary color combinations.
- Never use color alone to show the active filter, current nav item, required field, or state. Pair it with an underline, checkmark, weight change, or text.
- Photographs are not duotone or heavily filtered. Color grading should be light and natural.

### Contrast reference

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| Ink `#17211C` | Paper 50 `#FAF6EC` | 15.31:1 | Body copy |
| Stone 700 `#48544D` | Paper 50 `#FAF6EC` | 7.34:1 | Secondary copy and captions |
| Ember 600 `#B94A18` | Paper 50 `#FAF6EC` | 4.80:1 | Small accent text and links on light |
| Paper 50 `#FAF6EC` | Spruce 900 `#10261F` | 14.75:1 | Dark section text |
| Gold 500 `#E4A83A` | Spruce 900 `#10261F` | 7.55:1 | Eyebrows and icons on dark |
| Spruce 900 `#10261F` | Gold 500 `#E4A83A` | 7.55:1 | Primary button on dark |
| Ink `#17211C` | Gold 500 `#E4A83A` | 7.84:1 | Alternative dark button text |
| Paper 50 `#FAF6EC` | Spruce 800 `#16382B` | 12.85:1 | Primary button on light |
| Paper 50 `#FAF6EC` | Ember 600 `#B94A18` | 5.18:1 | Reserved warm button/badge if needed |
| Focus Blue `#0B6E99` | Paper 50 `#FAF6EC` | 5.25:1 | Focus ring on light surfaces |
| Gold 300 `#F2C879` | Spruce 900 `#10261F` | 10.09:1 | Focus ring on dark surfaces |

Ratios were calculated with the WCAG relative-luminance formula. Actual font weight and size must still meet the intended use; body text always uses the high-contrast pairings. Text placed over photographs must be tested separately or placed on a solid label, never assumed to be legible.

---

## Typography

Two open-licensed families, self-hosted in the future build. Both are available under the SIL Open Font License and may be used commercially.

| Role | Family | Weights | Why |
|---|---|---|---|
| Display and headings | **Barlow Condensed** | 600 SemiBold, 700 Bold | Compact, confident, field-guide/patch energy; reads as outdoors without being a western cliché |
| Body, UI, labels | **Source Sans 3** | 400 Regular, 600 SemiBold, 700 Bold | Clear at small sizes, friendly humanist forms, excellent screen legibility, strong tabular figures |

**Fallback stacks:** display — `"Barlow Condensed", "Arial Narrow", Arial, sans-serif`; body — `"Source Sans 3", "Segoe UI", system-ui, sans-serif`. Fallbacks should not cause layout shifts; use size-adjust or equivalent metrics in the future build.

**Weights to load:** Barlow Condensed 600 and 700; Source Sans 3 400, 600, and 700. Do not load a third display family or a script/handwriting face. No italics are required in v1; use color, weight, or an accent rule for emphasis.

### Type scale

| Style | Desktop (≥1024 px) | Tablet (640–1023 px) | Mobile (≤639 px) | Family / weight | Notes |
|---|---|---|---|---|---|
| Display / H1 | 64 / 64 px | 52 / 54 px | 40 / 44 px | Barlow Condensed 600 | Sentence case; max 2–3 lines on desktop, 3–4 on mobile; tracking −0.01em |
| Display / H2 | 44 / 48 px | 36 / 40 px | 30 / 34 px | Barlow Condensed 600 | Sentence case; one idea per heading |
| H3 / card title | 26 / 32 px | 24 / 30 px | 22 / 28 px | Barlow Condensed 600 | Sentence case |
| Compact heading / step and note title | 20 / 26 px | 19 / 25 px | 18 / 24 px | Source Sans 3 700 | Visual style for compact lists, step titles, and note-card titles; use H3 when directly under an H2, or H4 only under an H3 parent |
| Eyebrow | 13 / 18 px | 13 / 18 px | 12 / 16 px | Source Sans 3 700, uppercase, +0.12em | Short labels only: 1–4 words |
| Lead deck | 20 / 30 px | 19 / 29 px | 18 / 28 px | Source Sans 3 400 | Intro paragraph under the H1; max 68 characters per line |
| Body | 18 / 28 px | 18 / 28 px | 17 / 27 px | Source Sans 3 400 | Line length 60–72 characters |
| Body small | 16 / 25 px | 16 / 25 px | 16 / 25 px | Source Sans 3 400 | Dense card copy and helper text |
| Caption / meta | 14 / 20 px | 14 / 20 px | 14 / 20 px | Source Sans 3 400 or 600 | Photo captions, counts, legal, metadata |
| Stat numeral | 48 / 44 px | 42 / 40 px | 36 / 36 px | Barlow Condensed 700 | Use tabular figures; labels in Source Sans 3 600 |
| Button / link UI | 16 / 20 px | 16 / 20 px | 16 / 20 px | Source Sans 3 600 | No uppercase buttons except short eyebrow-style chips |
| Navigation | 15 / 20 px | — | 18 / 24 px (drawer) | Source Sans 3 600 | 15 px desktop, 18 px drawer |

### Typographic rules

- **Sentence case for headings.** Use uppercase only for eyebrows, the “TROOP” line of the wordmark, and short labels. Long all-caps headings reduce readability and feel shouted.
- **Numbers in Barlow Condensed.** Use for counts, years, and feature numerals (“122,” “38,” “2027”). Use tabular Source Sans figures inside running text and tables.
- Use a true en dash for time ranges (`6:45–8:30 PM`) and date ranges (`July 22–31, 2026`), and a middle dot with spaces for metadata (`Tuesdays · 6:45–8:30 PM`).
- Do not use condensed type for paragraphs or buttons.
- Do not center long paragraphs. Center only short empty-state or CTA copy, up to two lines.
- Maximum three type sizes within a single component. Hierarchy comes from scale and weight, not from many colors.
- Link text is underlined in running copy. Navigation and button links are exceptions because their container communicates interactivity.

---

## Layout and spacing

### Page frame

- **Max content width:** 1200 px for text and card grids.
- **Wide feature sections** (hero photography, dark bands, footer) may bleed to the viewport edge, but their content aligns to the same 1200 px frame.
- **Text-only measure:** 62–68 characters; the main reading column should not exceed about 720 px even when the grid is wider.
- **Hero split:** the dark copy panel occupies roughly 5 of 12 columns; the campfire image occupies the remaining 7 and runs to the right viewport edge on large screens.

### Grid

| Breakpoint | Columns | Page margin | Gutter | Typical layout |
|---|---|---|---|---|
| Small 320–639 px | 4 | 20 px | 16 px | Single column; 2-up photo rows; stacked buttons where space is tight |
| Medium 640–1023 px | 8 | 32 px | 20 px | 2-column cards; image/copy splits only for larger features; hero remains stacked |
| Large 1024–1439 px | 12 | 32 px | 24 px | Full split hero; 2 × 2 rhythm cards; 3- or 4-column content grids |
| Wide 1440 px+ | 12 | centered, max 1200 | 24 px | Same structure as Large with more breathing room; hero image can bleed to the edge; rhythm cards go 4-across |

- Use a 12-column grid for placement, not to force every block into equal-width cards.
- Avoid a card for every sentence. Use open layout with rules, labels, and images for narrative sections; reserve cards for repeated items.
- The 1024 px breakpoint comes from the header/nav dimensions, photo-row density, and the 5/7 hero fit. Do not add extra arbitrary breakpoints beyond the four in this table unless a real asset requires it.

### Spacing scale

Use an 8 px base with a 4 px half-step: **4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128**.

| Relationship | Spacing |
|---|---|
| Icon to label | 8 px |
| Button internal horizontal padding | 20–24 px |
| Inline controls gap | 12 px |
| Paragraph spacing | 16 px (or 1em rhythm) |
| Heading to supporting copy | 16 px |
| Eyebrow to headline | 12 px |
| Card internal padding | 24 px desktop / 20 px mobile |
| Grid gutter | 16 / 20 / 24 px by breakpoint |
| Between cards | 16–24 px |
| Between major content blocks within a section | 32–48 px |
| Between sections, mobile | 64–72 px |
| Between sections, tablet | 80 px |
| Between sections, desktop | 96–112 px |
| Hero vertical padding | 64–88 px desktop; 40–56 px mobile |

Consistent section spacing is more important than exact pixel matching. Do not compress spacing to squeeze more content above the fold.

### Shape, border, and elevation

- **Corner radius:** 4 px for images, cards, inputs, and the calendar frame; 2 px for small accents; fully rounded pills (999 px) only for filter chips and photo labels.
- **Borders:** 1 px Sand 200 for decorative card edges; 2 px Spruce 700 for outlined controls; no thick decorative borders on every section.
- **Elevation:** almost none. Cards are flat on Paper with a thin border or background shift. Shadows appear only on:
  - the sticky header when content scrolls beneath it (very soft, low opacity),
  - the mobile drawer overlay,
  - the lightbox controls/backdrop for legibility.
- **Overlap:** avoid overlapping cards on photos or angled section dividers. The design should feel steady and grounded, not like a stack of floating panels.

### Background texture

A subtle topographic-contour line pattern is the one recurring motif. It is a custom vector asset created for the site; no stock map texture.

- **Where:** inside the hero Spruce panel (lower-left, 8–10% Paper opacity), the dark Adventure band (upper-right, 6–8% Paper opacity), the History empty state, and the 404 page. Optional small use in the footer.
- **How:** thin 1 px organic contour lines, spaced widely, never behind body copy at contrast levels that interfere with reading. Fade or mask the pattern before it reaches text.
- **Not:** on white cards, over photographs, in the gallery, inside buttons, or as a full-page wallpaper.
- **Implementation note for the future build:** supply the pattern as a decorative vector/background with no text embedded; mark it decorative to assistive technology.

---

## Iconography

- **Style:** simple 2 px line icons with rounded caps and joins, drawn on a 24 × 24 px grid. Slightly warm and hand-kept, but not sketched or wobbly.
- **Sources:** a consistent open-licensed icon set may be used if its license permits commercial use and the icons match the style. Custom icons needed: trail-blaze mark, campfire, tent, mountain, compass, flag, calendar, clock, map pin, users/patrol, mail, phone, arrow, external link, chevron, close, image, filter. Confirm and record the license in the build repository.
- **Sizes:** 20 px inline with 15–16 px text; 24 px in cards and buttons; 32 px only for decorative value labels. Keep optical size consistent.
- **Color:** Spruce 700 on Paper; Gold 500 on Spruce; Paper 50 inside filled buttons. Never multicolor icons.
- **Text pairing:** icons do not replace labels except for universally understood controls with an accessible name: close (X), previous/next chevrons, menu (hamburger), external-link indicator, and image-view icon. Icon-only buttons always have a 44 × 44 px target and an accessible name.
- **No emoji** as icons or decorative accents.
- **No BSA emblems** drawn as generic icons. Official marks are handled separately.

---

## Photography art direction

### Look

- Candid, active, unposed or lightly posed moments: Scouts working together, presentations, ceremonies, campfires, meals, the trail, camp structures.
- Natural color with warm firelight and forest greens. A very light global grade may lift shadows and warm highlights, but do not crush blacks, increase saturation heavily, or apply cinematic/teal-orange filters.
- Keep faces natural. No glamour retouching. No skin smoothing. No generative expansion, object removal, or invented people. Retouching is limited to privacy needs (for example, removing a visible name) with troop approval and a clean replacement record.
- Prefer images where activity and context are legible. A dim campfire image works when the fire and the people read as the subject.

### Cropping

- Gallery images keep their source aspect ratio in the thumbnail rows and open uncropped in the lightbox.
- Feature images use crops specified in [Photo strategy](06-photo-strategy.md#featured-image-crop-plan). Never crop through faces. If a crop removes the activity that makes the photo meaningful, choose another image.
- Do not use portrait source images as wide hero banners. The selected hero source (`photo-82120707280`) is a landscape 4:3 image.
- No frames, white Polaroid borders, tape graphics, tilted photo stacks, or stock-photo overlays.

### Photo treatments and labels

- Photos have a 4 px radius and no thick mat. Gallery tiles sit directly on Paper with an 8 px gap.
- When a label must sit on a photo, place it in a **solid Spruce 900 label** with Paper 50 text, not directly over an uncontrolled area. This guarantees contrast and keeps text crisp.
- The Home hero uses a solid Spruce copy panel and an adjacent photo, not text over the image. The image is never darkened so much that it loses its firelight warmth.
- Images can have a subtle zoom on hover (scale 1.03, 180–220 ms). The lightbox has no parallax or Ken Burns effect.

### Firearm-related imagery

Several albums document supervised shooting activities. These photos are part of Troop 122’s real record and may appear in the gallery, but they are treated with extra care:

- Never use them in the Home hero, Home mosaic, social preview, favicon, or decorative backgrounds.
- In the gallery, keep them within their named albums. Do not reorder them ahead of non-firearm camp life as the first impression of an album.
- Do not crop so that a firearm becomes the dominant subject detached from its supervised, instructional context.
- Alt text names the visible activity neutrally and accurately (for example, “A Scout aims a rifle from a covered outdoor shooting bench”).
- Apply the extra approval step described in [Photo strategy](06-photo-strategy.md#firearm-and-sensitive-activity-imagery) and [photo review flags](06-photo-strategy.md#privacy-and-review-flags).

---

## Graphic elements

### Section eyebrows and rules

Each major section begins with a short eyebrow in Ember 600 or Gold 500, followed by a 24 px horizontal accent rule (3 px tall, Ember 500 on light, Gold 500 on dark). The rule can sit to the left of the eyebrow or directly above it. Use it consistently; do not invent a different decorative flourish for each section.

### Numbered “field notes”

For the four rhythm cards, a small, light Barlow Condensed numeral (01–04) may sit in the top-right corner at 20–30% opacity. It is decorative and hidden from assistive technology. It gives the layout a field-guide rhythm without adding visual clutter.

### Trail-blaze accents

The short mark’s clipped-corner shape can be echoed very sparingly: in the History empty-state icon, the 404 illustration, and the favicon. Do not scatter little blazes across every section.

### No other ornament

No gears, paw prints, rope knots, compass roses behind every heading, wood planks, burlap, camo, diamond plate, flags as decoration, or star fields. One topo motif and one blaze shape are enough.

---

## Motion and interaction feel

| Interaction | Behavior | Duration |
|---|---|---|
| Link/button hover | Color shift; no bounce or scaling of buttons | 150 ms |
| Card/photo hover | Photo scales to 1.03; caption/label stays still | 180–220 ms |
| Mobile drawer | Slides in from the right; backdrop fades | 200 ms |
| Lightbox open/close | Backdrop fades; image and controls fade in | 160–180 ms |
| Filter change | Content swaps immediately; no animated reflow of photo rows | Immediate |
| Sticky header state | Solid header remains; optional soft shadow appears after scroll | 120 ms |
| Sticky filter bar (desktop) | No animation; stays fixed below the header | — |

**No:** auto-playing carousels, auto-scrolling tickers, marquee text, bouncing arrows, parallax, scroll-triggered reveals that hide content until scrolling, page-transition wipes, confetti, sound, or cursor effects.

**Reduced motion:** when the visitor prefers reduced motion, remove photo zoom, drawer slide, lightbox fade, and smooth scrolling. State changes remain complete and immediate. Focus movement is never animated.

---

## Accessibility principles built into the look

- Text is never placed directly over uncontrolled photo areas. Use adjacent panels or solid labels.
- Color contrast is verified for every text/background pairing; warm accents are restricted to sizes and backgrounds where they pass.
- Focus indicators use a high-contrast two-tone treatment appropriate to the surface; they are never removed.
- Headings, labels, and buttons use Source Sans 3 rather than condensed display type.
- Icons are never the sole carrier of meaning without an accessible label.
- The topography pattern and decorative numerals are hidden from assistive technology.
- State changes use shape/weight/text as well as color.
- The design uses no flashing content and no motion that starts automatically.

See [Accessibility and responsive design](10-accessibility-and-responsive-design.md) for the complete requirements.

---

## Do and don’t

| Do | Don’t |
|---|---|
| Let candid troop photos carry the emotion | Use stock Scouts, stock campfires, or AI-generated children |
| Use Spruce panels for most structural elements | Paint every section green or make the whole site dark |
| Use one warm accent rule and one eyebrow per section | Decorate with multiple badges, ribbons, and patterns |
| Keep headings short and in sentence case | Set long paragraphs in uppercase Barlow Condensed |
| Keep cards flat with thin borders | Add heavy shadows, glassmorphism, or floating tilted cards |
| Use solid labels on photos | Place small white text directly over busy image detail |
| Use the trail-blaze mark as a small signature | Imitate or modify the BSA fleur-de-lis |
| Leave generous space between sections | Compress everything above the fold |
| Use icon + text for facts | Use icon-only rows with no labels |
| Keep motion subtle and optional | Add parallax, autoplay, bouncing, or flashing elements |
| Keep the 2027 trip in one focused feature card | Fill the page with countdown timers or urgency banners |

---

## Asset production notes for the future build

- Produce the short mark and lockup as clean vector assets (SVG) plus PNG fallbacks for favicons/app icons.
- Use the actual Barlow Condensed and Source Sans 3 font files; do not fake condensed text with transforms.
- Prepare the topo pattern as a separate decorative SVG/background asset.
- Confirm the icon library license and include it in the project credits.
- Do not bake text into images (including the social preview), except for the short mark/favicon which are identity assets.
- Store design tokens (color, type, spacing) centrally when implementation begins; this document is the source for values.
