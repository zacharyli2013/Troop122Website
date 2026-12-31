# Troop 122 Website — Design Documentation

**Status:** Design complete; implementation has not started.  
**Prepared:** December 30, 2026  
**Working domain:** `https://troop122.org/` — to be confirmed before launch  
**Source inputs:** [Info.txt](../Info.txt) and the 38 photos in `Troop 122 Photos/`

This folder contains the complete design for a new public website for Scouts BSA Troop 122 of Mill Creek, Washington. It covers strategy, information architecture, visual identity, page blueprints, final-draft copy, photo selection and alt text, the Google Sheets calendar experience, components, accessibility, SEO, privacy, governance, and launch checks.

**Scope note:** This is a design deliverable only. There is no HTML, CSS, JavaScript, CMS configuration, or other site implementation in this folder. ASCII wireframes and design-token tables are included as instructions for a future designer or developer.

---

## The design in one minute

- **Concept — “Campfire Field Guide.”** A warm, grounded, photo-led site that feels like a well-kept trail journal: deep evergreen, firelight amber, parchment, bold condensed headings, and real Troop 122 photographs.
- **Message — “Scouts lead the adventure.”** The site leads with belonging and outdoor adventure, then explains the Scout-led structure that makes Troop 122 distinctive.
- **Five routes.** Home, Photos, Calendar, History, and Contact & Join. The last route is the main conversion point: visit a Tuesday meeting or contact Seshagiri Duvvuri.
- **Hero image.** A campfire moment from the Rifle Campout collection, paired with a solid evergreen copy panel so the headline never fights the photo for contrast.
- **Photos.** All 38 supplied images, arranged in five named albums, with a shareable filter, a keyboard-accessible lightbox, and reviewed alt text for every image.
- **Calendar.** The supplied Google Sheet remains the source of truth. It is embedded on its own page with an always-visible “Open in Google Sheets” alternative, and the page does not duplicate event details.
- **History.** The tab stays in navigation, but the launch page contains only a short empty-state message and a contact link. A future-ready template is documented, not populated with invented history.
- **Contact.** No contact form in version 1. Direct phone, email, and directions links keep the site simple, reduce spam risk, and avoid collecting data from families.
- **Privacy by design.** No names of young people are attached to photos, no contact form collects data, no tracking pixels or session recordings are planned, and specific photos with visible names or projected data are flagged for review before launch.

---

## Document map

Read [01 — Brief and audience](01-brief-and-audience.md) first for the reasoning, then use the other documents as the build and review reference.

| # | Document | What it answers |
|---|---|---|
| 01 | [Brief and audience](01-brief-and-audience.md) | Why the site exists, who it serves, confirmed facts, scope, constraints, and success criteria |
| 02 | [Information architecture](02-information-architecture.md) | Sitemap, navigation, routes, user journeys, CTA hierarchy, and cross-linking rules |
| 03 | [Visual identity](03-visual-identity.md) | Brand concept, wordmark, palette, typography, layout, iconography, imagery, and motion |
| 04 | [Page blueprints](04-page-blueprints.md) | Section-by-section wireframes and responsive behavior for every page, including 404 |
| 05 | [Content and copy](05-content-and-copy.md) | Voice, terminology, approved facts, full draft copy, microcopy, and content status |
| 06 | [Photo strategy](06-photo-strategy.md) | Curation, image use, crops, alt-text rules, privacy, consent, and performance |
| 07 | [Photo inventory](07-photo-inventory.md) | All 38 photos with album, orientation, proposed order, alt text, use, and review notes |
| 08 | [Calendar integration](08-calendar-integration.md) | Google Sheets embed behavior, responsive treatment, fallbacks, sheet hygiene, and maintenance |
| 09 | [Components and interactions](09-components-and-interactions.md) | Every reusable component, its states, interaction rules, and deep-link behavior |
| 10 | [Accessibility and responsive design](10-accessibility-and-responsive-design.md) | WCAG 2.2 AA requirements, keyboard behavior, contrast, screen readers, breakpoints, and test matrix |
| 11 | [SEO, privacy, and governance](11-seo-privacy-governance.md) | Metadata, social previews, photo/privacy rules, analytics, ownership, and review cadence |
| 12 | [Open questions and launch checklist](12-open-questions-and-launch-checklist.md) | Decisions the troop must make and the checks required before publishing |

---

## Decisions already made in this design

1. **Tone:** welcoming, plainspoken, active, and Scout-led. The site speaks to prospective families without talking down to them or overpromising.
2. **Primary action:** “Plan a visit,” leading to the Contact & Join page. Trial visits are encouraged in the source material and become the main call to action.
3. **Top-level labels:** Home · Photos · Calendar · History · Contact & Join. “Contact & Join” maps to the requested “Contact Us / Join Scouting” tab.
4. **Home is a summary, not a data dump.** The long source paragraph is split into scannable sections: identity, weekly rhythm, Scout-led structure, photo preview, adventures, and a visit invitation.
5. **Calendar embed is supplemented, never replaced.** The official sheet stays in Google Sheets; no handmade calendar duplicates it.
6. **History is not invented.** The launch page is an intentional empty state. While it is empty, it should not be indexed by search engines.
7. **Photos are grouped using the supplied folder names.** No event dates, camp locations, or youth names are added without confirmation.
8. **The 2026 Jamboree and 2027 Philmont trip are presented as distinct features.** The design does not imply that registration or sign-up happens on the website.
9. **No contact form.** Direct contact details are easier for volunteers to maintain and avoid collecting personal information.
10. **No stock imagery or AI-generated Scouts.** The troop’s own photos are the visual identity. Missing assets are called out in the open-questions document rather than filled with generic art.

---

## How to use this folder

- **Troop reviewers:** read the one-minute summary above, answer [the open questions](12-open-questions-and-launch-checklist.md), and approve or revise the draft copy marked **D** in [the copy deck](05-content-and-copy.md).
- **Future designer:** start with [visual identity](03-visual-identity.md), [page blueprints](04-page-blueprints.md), and [components and interactions](09-components-and-interactions.md).
- **Future developer:** use the blueprints and component states together with [calendar integration](08-calendar-integration.md), [accessibility](10-accessibility-and-responsive-design.md), and the [photo inventory](07-photo-inventory.md). The photo IDs are stable keys for captions, alt text, and deep links.
- **Content maintainer:** use [SEO, privacy, and governance](11-seo-privacy-governance.md) and the pre-launch checklist. Never publish a placeholder word such as `[CONFIRM]` in production.

## Conventions used throughout

- **“v1”** means the first public release described here.
- **“Paper”** means the light parchment background; **“Spruce”** means the dark evergreen family; **“Ember”** and **“Gold”** are the warm accents.
- **Photo ID:** the numeric suffix in the original filename, written as `photo-82120707280`. It identifies one source image across every document. In URL query parameters the numeric suffix is used alone (`?photo=82120707280`); see [Components and interactions](09-components-and-interactions.md#14-photo-filter-and-lightbox-state).
- **Copy status:** **A** = approved/supplied in `Info.txt`; **D** = draft derived from the source and awaiting troop approval; **C** = must be confirmed or supplied before that content is published. See [the copy deck](05-content-and-copy.md#copy-status-legend).
- **External links:** “Opens in a new tab” is part of the accessible label and is visually indicated with an external-link icon.
- All times are local Pacific time unless stated otherwise.

## Review snapshot

Before launch, the troop needs to resolve the blocking items in [12 — Open questions and launch checklist](12-open-questions-and-launch-checklist.md). The most important are photo consent and the flagged images, public contact permissions, the calendar sheet’s sharing/embed settings, the canonical domain, and whether the History page shows the proposed empty-state message or only its heading.
