# 11 — SEO, Privacy, and Governance

## Domain and canonical URL

- **Working canonical host:** `https://troop122.org/` — confirm that the troop owns this domain and controls its HTTPS configuration before launch.
- Choose either the apex (`troop122.org`) or `www` (`www.troop122.org`) as canonical; redirect the other consistently. Do not serve the same pages on both without canonicalization.
- Use HTTPS everywhere and redirect HTTP to HTTPS.
- Page URLs are lowercase and use trailing slashes: `/`, `/photos/`, `/calendar/`, `/history/`, `/join/`.
- The origin should be configured so `/photos` resolves to `/photos/` (or redirects there) without duplicate indexable versions.
- Lowercase hyphenated album slugs and photo IDs appear only as query parameters, not as separate indexable pages.

---

## Page metadata

Exact titles and descriptions are in [the copy deck](05-content-and-copy.md#metadata-copy). The implementation must place them in the document head consistently.

| Page | Route | Title tag | Indexing at launch | Notes |
|---|---|---|---|---|
| Home | `/` | Troop 122 \| Scouts BSA in Mill Creek, WA | Index, follow | Primary entry page |
| Photos | `/photos/` | Photos \| Troop 122 | Index, follow | All filter/photo URLs canonicalize to `/photos/` |
| Calendar | `/calendar/` | Calendar \| Troop 122 | Index, follow | No year in title |
| History | `/history/` | History \| Troop 122 | **noindex, follow** while empty | Remove noindex when substantive history is published |
| Contact & Join | `/join/` | Visit or Join \| Troop 122 | Index, follow | Primary conversion page |
| 404 | any unknown path | Page not found \| Troop 122 | noindex | Must return HTTP 404 |

### Metadata rules

- Each page has one unique title and meta description, matching the copy deck. Do not auto-append the year to every title.
- Titles put the page or primary phrase first; the brand follows with a pipe/spacer. Home leads with the brand.
- Descriptions are written as complete, useful sentences, not keyword lists, and stay within roughly 155–160 characters where possible.
- Use a single canonical URL tag per page pointing to the canonical host/path.
- Open Graph and Twitter/X card tags use the same title and a consistent description; Home has a specific social description and image (see below).
- Set `og:locale` to `en_US`.
- Do not add author, publish-date, or modified-date metadata unless the troop is prepared to maintain it truthfully.
- Do not add social profile links or `sameAs` entries that the troop does not own.

### Canonicalization for dynamic photo states

- `/photos/?album=…`, `/photos/?photo=…`, and `/photos/?album=…&photo=…` are interactive states of the same page. Their canonical URL is always `https://troop122.org/photos/`.
- Do not add `noindex` to normal query-state URLs. The canonical tag is sufficient for the filtered states, and noindex on those states could confuse crawlers. Ensure the base Photos page is linked in navigation and sitemap.
- Query parameter ordering should be normalized for shared links (`album` first, then `photo`).
- Unknown album/photo values fall back as described in [Components](09-components-and-interactions.md#14-photo-filter-and-lightbox-state); the page always renders substantive content.

### Sitemap and robots

- XML sitemap includes the Home, Photos, Calendar, and Contact & Join pages. Exclude History while it is a placeholder. Exclude 404. Add History when real content is published.
- `robots.txt` allows crawling of public pages, points to the sitemap, and does not block CSS, fonts, images, or scripts needed to render pages correctly.
- Do not block Google Sheets or Google Maps links in robots; they are external.
- No RSS/Atom feed, hreflang tags, or separate mobile URL. One responsive site.

---

## Open Graph and social preview

| Tag | Value |
|---|---|
| `og:type` | `website` |
| `og:site_name` | `Troop 122` |
| `og:title` (Home) | Troop 122 \| Scouts lead the adventure. |
| `og:description` (Home) | Scouts BSA Troop 122 in Mill Creek, WA. Leadership, character, teamwork, and a love for the outdoors since 2001. |
| `og:image` (Home) | 1200 × 630 JPEG crop of `photo-82120707280` |
| `og:image:alt` | Scouts roast marshmallows over a bright campfire at night. |
| `og:url` (Home) | `https://troop122.org/` |
| Other pages | Use their page title + meta description; photo optional. If no page-specific photo, use the approved home campfire card for consistency. |
| Twitter/X card | `summary_large_image` |
| Twitter/X title/description | Same as Open Graph for that page; no separate handle is invented |

- The social image is a crop of a real troop photo, with no baked-in text, no youth names, and no firearm imagery.
- Do not add an auto-generated title overlay with a font that may not render; keep the photo clean.
- The social image must be under roughly 1 MB and optimized for fast fetching.
- Validate link previews with a debugger after deployment. Social platforms cache previews; if the image is replaced, expect stale previews until re-crawled.

---

## Favicon and app icons

- Gold trail-blaze tile with Spruce 900 “122” as specified in [the visual identity](03-visual-identity.md#favicon-and-app-icon).
- Provide favicon sizes 16 × 16, 32 × 32, 48 × 48 or an SVG that scales; PNG fallback for browsers that do not support SVG favicons.
- Provide a 180 × 180 apple-touch-icon on Spruce 900 and web manifest icons if the future build includes a manifest.
- Test at small sizes against both light and dark browser chrome. If “122” is not legible at 16 px, fall back to a simplified mark with no fine detail.
- Do not use a photo of Scouts as the favicon.

---

## Structured data (optional; approval required)

A minimal Organization/SportsOrganization JSON-LD block may help search engines understand the site, but only if every field is true and approved. The design does not require it for launch.

Potential fields:

- `@type`: `SportsOrganization` or `Organization` (choose one; the troop is a youth-development organization, so `Organization` may be safer unless the troop prefers the sports classification for the Scouting program).
- `name`: `Scouts BSA Troop 122`
- `url`: `https://troop122.org/`
- `foundingDate`: `2001`
- `description`: the approved About description
- `areaServed`: `Mill Creek, Washington`
- `parentOrganization`: Boy Scouts of America, Mount Baker Council — only if an official URL is confirmed; do not invent one.
- `location`: North Creek Presbyterian Church, 621 164th Street SE, Bothell, WA 98012 — model as a meeting/event location, not necessarily the troop’s mailing address.
- `contactPoint`: Seshagiri Duvvuri, phone and email — only with explicit permission to publish these in structured data.

**Do not include:**

- `Event` entries duplicated from the Google Sheet (they would go stale and the site does not own event data).
- `sameAs` links to social profiles the troop does not control.
- Fake reviews, ratings, award claims, price ranges, or opening hours beyond the confirmed Tuesday meeting.
- Council, church, or school affiliations not confirmed by the troop.
- Youth names or roles.

Validate any structured data with a schema validator before launch; remove it if it cannot be kept accurate.

---

## Images and media SEO

- Give future web derivatives descriptive, stable filenames based on album slug, photo ID, and width; do not use youth names. Keep original filenames unchanged in the archive.
- Alt text is written for accessibility, not for keyword stuffing. Good alt descriptions may naturally include “Scout,” “campfire,” “meeting,” or “range,” but never force repeated strings.
- Page headings and surrounding copy carry the search context. Do not duplicate captions and alt text unnecessarily.
- Gallery images are lazy-loaded below the fold; the Home hero is eager and prioritized. Good Core Web Vitals support search visibility more than metadata tricks.
- No stock-photo CDN or remote gallery hosts; all published images are served from the site’s own origin.
- Image sitemaps are optional; if the site grows to many albums, add a sitemap for the Photos page and its primary images. Not required for 38 photos in v1.

---

## Privacy principles

The site serves families and showcases young people. Privacy is a design requirement, not a legal afterthought.

1. **Collect nothing through the website.** There are no forms, accounts, comments, newsletters, payments, or uploads. Visitors contact the troop through their own email or phone apps, outside the site.
2. **No advertising or cross-site tracking.** No ad pixels, social media pixels, remarketing tags, or affiliate scripts.
3. **No session recording, heatmaps, fingerprinting, or behavioral profiles.** These are inappropriate for a site aimed at families and minors.
4. **No third-party embeds on Home or other pages.** The only planned third-party iframe is the Google Sheet on Calendar. The embedded Google Sheet may receive standard request data and may set cookies under Google’s policies; disclose this in a short privacy statement.
5. **Fonts, icons, styles, and scripts are self-hosted** where licensing permits. Do not load Google Fonts, icon CDNs, or jQuery from third parties. This improves performance and avoids unnecessary requests.
6. **Directions open in Google Maps only after a click**, rather than embedding a Google Map on Contact & Join. This limits third-party requests.
7. **No youth data.** No youth names, ages, school, contact details, medical information, ranks tied to identities, or private achievements are published. Photo alt text and captions use generic “Scout(s).”
8. **Photo consent is specific and documented.** See [Photo strategy](06-photo-strategy.md#privacy-consent-and-protection-of-minors).
9. **Metadata stripped.** Web image derivatives remove EXIF/GPS and other embedded metadata.
10. **Data minimization in the calendar sheet.** The public sheet contains only information appropriate for public viewing. Private logistics stay in private communication channels.
11. **No dark patterns.** No prechecked consent, confusing opt-outs, fake urgency, or manipulative prompts.

### Third-party services inventory

| Service | How it is used | Requests happen when | Data considerations | Mitigation |
|---|---|---|---|---|
| Google Sheets | Embedded calendar and external calendar link | Embed loads on `/calendar/` (lazy-load recommended); external link opens on click | Google may receive IP/user-agent and may set cookies; the public sheet content is visible | Iframe title, always-visible direct link, no other Google embeds, short privacy disclosure, sheet contains no private data |
| Google Maps | External directions link only | On click (new tab) | Google Maps receives the request under its own policies | No embedded map; labeled external link |
| Visitor’s email app / phone dialer | `mailto:` and `tel:` links | On click | The visitor’s own app/provider handles the message; the troop receives the email/call directly | Display full contact details; no form or hidden tracking |
| Hosting provider | Serves the static site | Every visit | Standard server logs may include IP and user agent; retention depends on host | Choose a reputable host, retain logs only as needed, restrict access |

### Privacy statement recommendation

Publish a short, plain-language “Privacy and photo use” statement, linked from the footer legal area, before or at launch. It should cover:

- This site does not use forms, accounts, or newsletters and does not directly collect personal information.
- The Calendar page embeds a Google Sheet, and external links to Google Sheets and Google Maps are governed by those services’ policies.
- Photos are published with the troop’s permission process; families may request removal through the contact listed on Contact & Join.
- If privacy-friendly analytics are used, what aggregate data is measured and how; if none are used, say so.
- Who to contact with privacy questions: use the same approved contact (Seshagiri Duvvuri) unless the troop supplies a different privacy contact.

If the troop adds a privacy page, keep it out of the primary navigation and link it in the footer legal line. Do not add a cookie banner unless analytics or embeds actually require consent in the troop’s jurisdiction; a simple disclosure is still recommended. The final wording should be reviewed by troop leadership (and counsel if needed).

### Analytics and measurement

**Default:** no analytics at launch.

If the troop wants to understand basic site use, adopt a privacy-friendly, cookieless analytics option (or server-side aggregate counts) with these constraints:

- No cookies, no persistent identifiers, no cross-site tracking, no advertising features, no user ID, no IP storage beyond what the provider needs transiently.
- Aggregate page views, referrers (if available without profiling), and clicks on approved outbound links: phone, email, directions, Open in Google Sheets, and “Plan a visit.”
- Do not track individual photo views, specific filter choices, or per-visitor journeys in a way that could identify a family.
- Do not record form content (there are no forms), keystrokes, mouse movement, or session replays.
- Add the short privacy disclosure before turning analytics on.
- Ensure the provider’s data location/retention settings are appropriate for a youth-serving organization. Keep the account credentials secure.

Without analytics, the troop can still learn from direct feedback and the contact inquiries it receives.

### Contact details and spam

- The phone number and email are published because the troop supplied them for Contact Us / Join Scouting. Confirm explicit permission to publish before launch.
- Public email addresses attract spam. If that becomes a problem, the troop can adopt a role-based email or form-handling service later; that is a future decision, not part of v1.
- Do not disguise contact links in images or replace the visible address with text the visitor cannot select. Clarity and accessibility take priority.
- Do not add extra personal phone numbers, home addresses, or youth contact details.

### Security and operational privacy

- Use HTTPS, keep the host, dependencies, and any CMS/plugins patched, and enforce strong unique passwords and multi-factor authentication for the domain, hosting, Google account, and any analytics account.
- Use least-privilege access. Editors should be able to edit content/calendar, not server or domain settings. Volunteers should be removed promptly when roles change.
- Keep credentials and service secrets out of the public repository and design docs.
- Back up content and calendar data. Keep a private record of photo approvals and removals.
- Do not expose directory listings, draft pages, admin interfaces, or original high-resolution images with EXIF data.
- External links opening in a new tab should use safe new-tab handling so the destination cannot navigate the original tab.
- If a privacy or safety incident occurs, prioritize removing the content, then review access and process. Do not debate the request with the family on a public channel.

---

## Content governance

### Roles

These are responsibilities, not people, until the troop assigns them.

| Role | Responsibilities | Recommended backup |
|---|---|---|
| Troop content owner | Approves final copy, mission facts, program facts, History content, and public messaging; signs off launch content | Assistant adult leader or committee member |
| Contact / join owner | Confirms public contact details and permission; handles inquiries promptly | Another designated adult |
| Calendar owner | Maintains the Google Sheet and sharing settings; checks upcoming dates; manages year rollover | Second adult with edit access |
| Photo editor | Curates albums, checks native-resolution images, prepares derivatives, maintains consent/status records | Another adult with photo access |
| Reviewer(s) | Reviews copy, photo consent, privacy issues, youth-protection considerations, and accessibility before launch and after major changes | Troop leadership/committee |
| Web maintainer | Updates the site, hosting, domain, metadata, dependencies, redirects, and backups | A second technically able adult |
| History lead (future) | Gathers verified history, permissions, and archival images | Troop historian or alumni volunteer |

No named individual is assigned by this design except Seshagiri Duvvuri as the supplied public contact. The troop must fill these roles before launch.

### Source of truth and repeated facts

Several facts appear in more than one place. To avoid contradictions, define them once in a central site settings/content source (future implementation) and render them consistently:

| Fact | Where it appears |
|---|---|
| Troop name, affiliation, location | Header, footer, metadata, About |
| Meeting day/time | Utility bar, Home hero, rhythm card, Contact & Join, calendar reminder, footer, metadata description for Contact & Join |
| Church name and full address | Utility bar (partial), rhythm card, Contact & Join, directions link, footer, calendar reminder, contact metadata |
| Public contact name/phone/email | Home visit card, Contact & Join, footer, email/phone links, privacy statement (if used) |
| Founded 2001 | Home deck, About, footer, metadata/social description |
| Album names/counts | Photos page and filter bar; Home tile labels |
| Photo alt text, order, status | Photo inventory/content records only |
| Calendar sheet title/URL | Calendar page only (not Home) |
| 2026 Jamboree / 2027 Philmont status | Home Adventure cards and related metadata only if mentioned |

If the troop cannot use a central settings object in the chosen implementation, create a single “facts sheet” owned by the content owner and update all locations in one pass whenever a fact changes.

### Change and approval process

**Routine copy or date correction**
1. Proposer submits the exact old and new text with a source.
2. Content owner approves (or calendar owner for sheet-only edits).
3. Web maintainer publishes.
4. Reviewer spot-checks live desktop and mobile.

**New photo addition**
1. Photo editor selects and checks consent/context at native resolution.
2. Extra review if firearm-related or otherwise sensitive.
3. Approve alt text/caption; generate derivatives.
4. Web maintainer adds it to an album with an ID and order; updates counts.
5. Reviewer confirms no visible names/personal data and that mobile + lightbox work.

**Removing a photo or personal information**
1. Remove/unpublish immediately upon a credible request or identified exposure.
2. Replace any Home tiles/social previews that used it.
3. Update counts, alt text, and content records.
4. Inform troop leadership and the contact owner as appropriate; document internally.
5. Review how it happened and adjust approvals if needed.

**New page or major feature**
- Requires a design-age review against this folder, an owner, content approvals, privacy/accessibility review, and a launch checklist. Do not add a blog, form, or social feed ad hoc.

**Emergency corrections**
- If wrong time/address/contact details threaten a visit, correct immediately after verifying with the content owner; notify the team and update all repeated instances.

### Review cadence

| Item | Frequency | Owner |
|---|---|---|
| Calendar upcoming events and sensitive details | Monthly and before outings | Calendar owner |
| Contact details and phone/email links | Quarterly and on change | Contact owner + web maintainer |
| Broken external links, embed still loading, metadata/browser title | Quarterly | Web maintainer |
| Home Adventure cards (Jamboree/Philmont status) | After each major trip and at Annual Planning Conference | Content owner |
| Photos/new album batch | After each outing, subject to review capacity | Photo editor |
| History content | As verified material becomes available | History lead |
| Full content, typography, accessibility spot-check | At least annually, ideally after the August Annual Planning Conference | Content owner + reviewer |
| Photo consent records/tracker | Ongoing; full review annually | Photo editor/reviewer |
| Domain, hosting, TLS, accounts, backups, dependencies | At least annually and on provider changes | Web maintainer |
| Privacy statement and analytics disclosure | Whenever services/analytics change, at least annually | Content owner + web maintainer |

### Annual Planning Conference alignment

The troop holds its Annual Planning Conference every August to plan the following year. Use that milestone for the website’s annual content review:

- Update Home Adventure features to reflect the coming year’s national park trip, winter camp, summer camp, and any major expedition.
- Confirm the calendar year rollover.
- Refresh photos from the past year.
- Review contact details and volunteer roles.
- Re-check brand and council naming guidance.

---

## Performance budgets and measurement

Targets (not guarantees) for the future implementation:

| Metric | Target | How to verify |
|---|---|---|
| Largest Contentful Paint (mobile) | ≤ 2.5 s at the 75th percentile on a typical connection | Lighthouse / field data if available |
| Cumulative Layout Shift | ≤ 0.1 | Lighthouse/lab and real-device checks |
| Interaction to Next Paint | ≤ 200 ms | Lab profiling of filters/lightbox/menu |
| Home initial image transfer | ≤ ~600 KB including hero, excluding lazy images | Network panel |
| Photos initial image transfer | ≤ ~350 KB before scrolling | Network panel |
| Calendar iframe impact | No layout shift; direct link available immediately | Throttled test |
| Fonts | Max 5 weights across two families, self-hosted, swap | Network panel |
| Gallery thumbnail size | ≤ 100 KB each | Build report / network panel |
| Lightbox image size | ≤ 500 KB each | Build report / network panel |
| Third-party requests outside Calendar | None except user-activated links | Network panel |

- Monitor with Lighthouse/WebPageTest or an approved privacy-friendly field measurement. Do not add a performance tool that violates the privacy principles above.
- Recheck budgets whenever a new photo set, font, script, or embed is added.
- If a target is missed, optimize images/scripts rather than hiding content or reducing accessibility.

---

## Pre-launch governance checklist

- [ ] Domain and canonical host confirmed; HTTPS and redirects working.
- [ ] Titles, descriptions, canonical tags, Open Graph, and social image in place and validated.
- [ ] Favicon/app icons produced and visible at small sizes.
- [ ] Structured data either omitted or validated and approved.
- [ ] Sitemap and robots include the correct pages; History placeholder is noindex and excluded.
- [ ] 404 returns correct HTTP status and is noindex.
- [ ] Photo consent tracker complete for all published photos; flagged photos resolved or removed.
- [ ] No youth names, private calendar data, EXIF/GPS, or original high-res files exposed.
- [ ] Privacy statement drafted, reviewed, and linked in the footer; analytics decision recorded.
- [ ] No tracking pixels, session recorders, ad tags, or unexpected third-party requests.
- [ ] Self-hosted fonts/icons/assets verified; only the calendar embed and user-activated external links reach third parties.
- [ ] Roles assigned: content owner, contact owner, calendar owner, photo editor, reviewer, web maintainer (and backup).
- [ ] Access controls, MFA, backups, and domain/hosting renewal confirmed.
- [ ] Update and review cadence added to the troop’s calendar.
- [ ] Performance budgets measured and recorded.
- [ ] Annual Planning Conference review owner named.
