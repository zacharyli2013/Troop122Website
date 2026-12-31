# 12 — Open Questions and Launch Checklist

This is the troop’s decision and sign-off document. Resolve the blocking questions before implementation or publication. The design is complete; these are content, consent, access, and ownership decisions that only the troop can make.

**Legend:** **P0** = must be resolved before launch; **P1** = resolve before launch if possible, otherwise use the stated fallback; **P2** = later enhancement/decision.

---

## P0 — Blocking decisions

| # | Question | Why it matters | What the troop needs to provide | Fallback if unresolved |
|---|---|---|---|---|
| Q1 | **Photo consent:** Are all 38 photos approved for public website use, or only some? Who is the designated reviewer? | The library includes identifiable young people. Supplying files for planning is not the same as consent for public web publication. | Written confirmation for each photo or batch; a named reviewer; resolution of the review-status tracker in [document 07](07-photo-inventory.md#review-status-tracker-to-complete-before-launch). | Publish only photos individually cleared; remove every Pending/Hold photo. Home preview tiles using unapproved photos must be replaced. |
| Q2 | **Flagged images:** What happens to `photo-82116519605` and `photo-82116523210` (“DUVURI” visible), `photo-81756502422` (apparent names on table tent), `photo-81756502426` (spreadsheet screens), and `photo-81756502424` (projected text)? | Visible youth names or roster data could identify minors or expose private information. | Decision for each: exclude, confirm consent for the visible text, or approve a specific crop/retouch and review the edited derivative. | Exclude all five. Do not publish them pending review. |
| Q3 | **Firearm-related photo approval:** Are the firearm-cleaning demonstration photos in Troop Meetings, the range-activity photos in Rifle Campout, and all four Turkey Shoot photos approved for public display? | Firearms with youth are sensitive imagery and require extra context and leadership sign-off. | Adult leadership confirmation that these photos are appropriate for public web use and consistent with current Boy Scouts of America guidance. | Omit the firearm-related photos from the gallery. The remaining camp-life photos keep the album functional. |
| Q4 | **Public contact details:** May the site publish “Seshagiri Duvvuri,” `(541) 760-1347`, and `neelima.sesha@gmail.com`? Does the contact want a role/title displayed? | The details are in Info.txt for Contact Us, but the troop should explicitly confirm public web use and preferred attribution. | Confirmation of name, phone, email, permission, and optional role/title. If a role is given, ensure it is accurate. | Hold launch until confirmed. Do not invent a title or substitute a different contact. |
| Q5 | **Organization naming and marks:** Should the site continue to use “Boy Scouts of America” and “Scouts BSA” exactly as supplied, or does Mount Baker Council require different current naming/trademark notices? May the troop use an official logo? | Scouting organization names and marks have brand-usage rules. The design uses a custom text wordmark as a safe fallback but does not replace official guidance. | Written direction from troop leadership/council; any official logo files and usage rules, if they are to be used. | Launch with the supplied names and the custom text wordmark; no official emblem. Adjust later if council guidance differs. |
| Q6 | **Calendar ownership and embed permissions:** Who owns/edits the Google Sheet? Is link sharing view-only for anyone with the link? Are embedding/publishing permissions enabled? Does the `.xlsx`-in-Google-Sheets format render correctly in an embed? | The supplied link is an edit-style URL; it may not be safe or technically reliable as an embed. The calendar must be public, view-only, and actually load. | Confirm owner + backup; change sharing to “Anyone with link → Viewer”; generate/test an embed-safe URL; confirm the public sheet contains no private data. | Hold the calendar embed until verified. The page can launch with the external link and meeting reminder, but do not claim the embed works until it is tested. If `.xlsx` embedding fails, create a native Google Sheet copy for public view. |
| Q7 | **Canonical domain and hosting:** Is `troop122.org` owned by the troop? Should the canonical site be `https://troop122.org/` or `https://www.troop122.org/`? Who controls DNS, hosting, and TLS? | Needed for canonical tags, sitemap, social previews, email links, security, and future maintenance. | Domain registrar/host access, chosen canonical host, HTTPS setup owner, renewal and billing owner. | Do not launch until the canonical host is confirmed; use the chosen host consistently. |
| Q8 | **Roles and access:** Who will be content owner, contact owner, calendar owner, photo editor/reviewer, and web maintainer? Who has edit access to each service? | Volunteer-run sites fail when one person holds all access or leaves. Privacy/security depends on least-privilege ownership. | Named adults for each role in [document 11](11-seo-privacy-governance.md#roles), with backups; access method; MFA enabled. | Do not launch with a single shared admin account. |
| Q9 | **History launch state:** Should the History page show the proposed empty-state message and contact link, or be literally blank except for its heading? Is it acceptable to keep it in navigation but `noindex` while empty? | The source says “leave blank for now.” The design proposes a respectful empty state but will not invent history. | Approve the empty-state copy, the literal-blank option, or hiding the nav item. Approve/decline noindex. | Use the proposed empty state with `noindex`; if the troop wants literal blank, remove the message body but keep the H1 and noindex. |
| Q10 | **Privacy statement and analytics decision:** Will the troop publish the short privacy/photo-use statement? Will it use privacy-friendly aggregate analytics? | The Calendar page embeds Google Sheets; photos of minors are published; families should understand how data and photos are handled. Analytics must not profile visitors. | Content owner/reviewer approval of the privacy statement draft; explicit yes/no on analytics; if yes, chosen provider and disclosure. | Launch with no analytics and a short privacy/photo-use statement linked in the footer before launch. |

---

## P1 — Strongly recommended before launch

| # | Question / needed input | Design impact | Safe fallback |
|---|---|---|---|
| Q11 | **First-visit details:** Where should visitors enter, which room, where to park, what to wear/bring, whether parents/guardians stay, accessibility features of the building/route. | Enables the optional “Before you come” section on Contact & Join. | Omit the entire section. Do not guess. |
| Q12 | **Meet-every-week wording:** Does the troop meet every Tuesday year-round, including holidays/summer, or are there exceptions? Should the design say “Tuesdays” / “weekly” rather than “every Tuesday”? | Prevents overpromising; the calendar can carry exceptions. | Current design says “Tuesdays” or “weekly,” not “every Tuesday,” so it is safe. Flag exceptions in the calendar. |
| Q13 | **Camp and park name style:** Confirm “Camp Merriwether” spelling (the supplied spelling) versus the official camp name; confirm “Mt. Rainier” versus “Mount Rainier”; confirm how to display “COPE,” “FMSC,” and “OA.” | Affects Home Adventure list, album labels/descriptions, alt text context. | Keep the source spelling exactly as supplied (“Camp Merriwether,” “Mt. Rainier”) until confirmed. Do not expand “FMSC” or “OA” in public copy. Omit optional album descriptions if wording is uncertain. |
| Q14 | **Album dates, locations, and captions:** What are the dates/locations for Troop Meetings, Rifle Campout, Turkey Shoot, and COPE & FMSC? What does “sept 26” mean? Are OA details approved for public display? | Would allow richer album descriptions/captions and optional lightbox captions. | Show album labels and counts only; no date/location claims. Album descriptions can be omitted entirely. |
| Q15 | **Album descriptions:** Approve, edit, or drop the five optional one-line descriptions in [the copy deck](05-content-and-copy.md#optional-album-descriptions). | Adds context under album headings. | Omit descriptions; the gallery still works. |
| Q16 | **Higher-resolution originals:** Are higher-resolution versions of the Home hero, About image, Scout-led image, and social crop available? | The supplied max width is 1280 px. Better originals improve large/high-DPI displays. | Use supplied sources without upscaling; keep the split hero and capped content width. Review sharpness on a high-DPI laptop/phone before launch. |
| Q17 | **Copy deck approval:** Who signs off on all **D** rows? Are the Home H1/tagline and section headlines acceptable? | Final public messaging. | No publish until an owner approves. The design copy is a concrete starting point, not a mandate. |
| Q18 | **Alt text approval:** Review all 38 draft alt-text entries for accuracy and tone. | Accessibility and respectful representation. | Correct or rewrite any alt text before the corresponding photo goes live. Do not publish unapproved alt text. |
| Q19 | **Photo credits:** Are there photographers to credit? What credit format and permissions apply? | If credits are desired, they need a small approved line in the lightbox (and possibly captions). | Omit credits. Do not invent names. Record permission. |
| Q20 | **Adventure card lifecycle:** Should the 2026 Jamboree remain featured after the 2027 Philmont trip? When should the Philmont card change to past tense, and what becomes the next “Up next” feature? | Keeps Home factually current. | Update at/after summer 2027 and at the August Annual Planning Conference. Until then, current labels are accurate. |
| Q21 | **“Every Tuesday” vs. “weekly” and the wording of rhythm card 1:** Approve “Weekly” as the card label with the Tuesday time in the body. | Small copy consistency. | Keep “Weekly” and the explicit Tuesday time. |
| Q22 | **Official council link / logo:** Is there an official Mount Baker Council URL or logo asset the footer/metadata should use? | Possible future trust signal and structured-data parent link. | Do not add an unverified URL or logo. Text affiliation remains. |
| Q23 | **Privacy statement owner and wording reviewer:** Who approves the short privacy/photo-use statement? | Launch governance. | Content owner + troop leadership review; do not add analytics until approved. |
| Q24 | **Contact role/title:** Should Seshagiri Duvvuri be identified as Scoutmaster, Committee Chair, Membership Coordinator, or simply by name? | Contact block trust and clarity. | Display only the name, as designed. |

---

## P2 — Later / optional

| # | Question | Notes |
|---|---|---|
| Q25 | Add real History content | Use the future template in [document 04](04-page-blueprints.md#history-empty-state-and-future-template); requires verified material, permissions, and a History lead. Remove noindex only when substantive. |
| Q26 | Add privacy-friendly analytics or a visitor-feedback mechanism | Only with a privacy review and disclosure. No session recording or ad tracking. |
| Q27 | Expand the gallery or split large albums | One Photos page works for 38 images. Revisit structure if the collection grows beyond roughly 80 images or many albums. |
| Q28 | Photo submission workflow for families | Requires consent, moderation, storage, and an owner. Not part of v1. |
| Q29 | Contact form, newsletter, member area, online registration/payment | Not in v1. Each is a separate feature requiring privacy, security, spam, and ownership decisions. |
| Q30 | More languages | Consider only if the troop has a real audience and a translation/review owner. |
| Q31 | Donation or fundraising links | Not requested; requires financial and compliance review. |
| Q32 | Additional pages (FAQ, Join process detail, adult volunteer page) | Only with approved content and ownership. Do not add empty tabs. |
| Q33 | Event export/calendar subscription | Would require a real calendar platform or feed; not part of the Google Sheets-only design. |
| Q34 | Replace the custom text wordmark with an official brand lockup | Only with council-approved assets and usage rules; keep the custom mark as fallback. |

---

## Decisions already made (for reviewers)

These are settled in the design unless the troop explicitly changes scope:

- Five primary routes: Home, Photos, Calendar, History, Contact & Join.
- “Contact & Join” is the header label for the combined Contact Us / Join Scouting tab; its page H1 is “Come see a meeting.”
- Primary call to action: “Plan a visit.”
- Home concept and copy direction: “Scouts lead the adventure.” Warm “Campfire Field Guide” visual identity.
- 38 supplied photos, grouped by five supplied folders; the gallery uses curated order and every photo has a draft alt text record.
- No firearm imagery on Home/social preview; such photos are confined to albums with review.
- Google Sheet stays the source of truth; no duplicate event list on the website.
- No contact form, search, newsletter, login, payments, or social feed in v1.
- History launch is an empty state; no invented history.
- No analytics by default, no advertising/tracking, self-hosted fonts/icons, limited third-party requests.
- Photo IDs are the numeric suffix; URL photo parameter uses the numeric ID.

---

## Copy approval summary

Use this table alongside [the full copy deck](05-content-and-copy.md) to record approvals. A **D** item is approved only when the approver initials or records a decision in the troop’s working copy.

| Page / area | Draft (D) or confirm (C) items | Approver | Decision / date |
|---|---|---|---|
| Global chrome and footer | Tagline, contact & join label, footer grouping, legal line | Content owner | |
| Home | H1, hero deck, all section headings and drafted body copy, rhythm labels, visit band | Content owner | |
| Home Adventure | Destination list spelling, Jamboree/Pilmont labels and dates, closing link | Content owner + reviewer | |
| Photos | Page deck, optional album descriptions, end-band copy | Content owner | |
| Calendar | Deck, helper copy, source title, mobile callout | Content owner + calendar owner | |
| History | Empty-state copy and contact link | Content owner | |
| Contact & Join | H1, hero deck, contact intro, step copy, optional notes (C) | Content owner + contact owner | |
| 404 | Heading, body, link labels | Content owner | |
| Metadata / social | All titles, descriptions, social copy | Content owner | |
| Alt text | All 38 entries | Photo reviewer | |

---

## Pre-launch checklist

Check off only when verified on the actual staging/production build, not just in design.

### A. Content and facts

- [ ] Every **D** copy row is approved, edited, or removed.
- [ ] Every **C** item is resolved or its section/block omitted; no bracketed placeholders remain.
- [ ] Meeting day/time, full address, phone, email, and contact name match Info.txt and the content owner’s final confirmation.
- [ ] “Mostly Scout-led,” “biannual elections,” “usually,” and “trial visits” wording is accurate.
- [ ] Jamboree 2026 and Philmont 2027 status and labels are current at launch.
- [ ] Contact role/title is either confirmed or intentionally omitted.
- [ ] Historical content (if any was added) is verified; otherwise History contains only the approved empty state and no invented facts.
- [ ] No promises of response time, fees, eligibility, registration, safety guarantees, or outcomes were introduced.
- [ ] Contact & Join first-visit notes are either complete and approved or omitted.
- [ ] Footer copyright year is current/generated.
- [ ] Spelling/grammar review completed, including “Camp Merriwether,” “Mt. Rainier,” “Leaders’ Council,” and “Patrol Leaders’ Council (PLC).”

### B. Information architecture and navigation

- [ ] Home, Photos, Calendar, History, Contact & Join, and 404 are reachable at their canonical routes.
- [ ] Header nav labels, order, active states, and header CTA match the design.
- [ ] Wordmark links to `/`; mobile menu button has visible label and correct expanded state.
- [ ] Utility bar appears at ≥1024 px and scrolls away; header remains sticky.
- [ ] Mobile drawer opens/closes, traps focus, locks scroll, closes on Escape/backdrop/navigation, returns focus; resizing to desktop closes it.
- [ ] Footer has all four groups and consistent facts.
- [ ] Every link’s destination matches the CTA map in [document 02](02-information-architecture.md#cta-map); no dead links or `href="#"`.
- [ ] 404 returns HTTP 404 and links to Home, Photos, Calendar, and Contact & Join.
- [ ] External links open in a new tab with safe handling and accessible notice; phone/email links use correct handlers.
- [ ] Unknown/old URLs redirect sensibly if any existed; no redirect loops.

### C. Photos and privacy

- [ ] Consent/status tracker complete for every published photo; Pending/Hold photos removed or cleared.
- [ ] `photo-82116519605`, `photo-82116523210`, `photo-81756502422`, `photo-81756502426`, and `photo-81756502424` reviewed at native resolution and resolved.
- [ ] All published photos checked at full resolution for names, rosters, screens, telephone numbers, license plates, and private addresses.
- [ ] Firearm-related photos received additional leadership sign-off; none appear on Home, social card, favicon, or headers.
- [ ] Alt text approved for every published image; decorative graphics hidden.
- [ ] No captions, dates, locations, or credits were invented; approved album descriptions only.
- [ ] Responsive derivatives generated; all EXIF/GPS metadata stripped; no original high-res files publicly accessible.
- [ ] Gallery contains only approved photos; counts, filter chips, lightbox counters, and Home tiles reflect the actual published set.
- [ ] `photo-82120707280` social crop is 1200 × 630, optimized, text-free, and approved.
- [ ] Higher-resolution originals requested/used where available; no unintended upscaling.
- [ ] Photo removal process and contact owner are known to the troop.
- [ ] No youth names in captions, alt text, URLs, filenames, metadata, or page source.

### D. Gallery and interactions

- [ ] Default Photos view shows all albums in specified order.
- [ ] Each filter shows the correct album and count; selected state visible; live status announces.
- [ ] URL state works for each album, direct photo, invalid album, invalid photo; Back/Forward behave as specified.
- [ ] Lightbox opens at the correct photo, shows full uncropped image, album label, counter, approved caption only.
- [ ] Keyboard: focus trap, Escape, arrows, disabled ends, no wrap, focus return to last-viewed thumbnail.
- [ ] Touch: swipe works, controls accessible, no accidental dismissal, no page scroll while open.
- [ ] Background is inert and screen-reader hidden while lightbox/menu open.
- [ ] Closing lightbox preserves scroll and removes `photo` param; browser Back closes it instead of leaving the page.
- [ ] Direct photo URL opens correctly and closes to a sensible focus target.
- [ ] JavaScript-disabled fallback shows all photos and lets each be opened/viewed.
- [ ] Image load failures show fallbacks and do not collapse layout.

### E. Calendar

- [ ] Supplied Google Sheet opens in an incognito window; sharing is view-only for anyone with the link.
- [ ] Embed-safe URL is generated and verified; no edit controls, sign-in prompt, or request-access page inside the frame.
- [ ] If `.xlsx` embedding is unreliable, a native Google Sheet or supported publish/embed route is in place.
- [ ] Sheet contains no private family/youth data, private addresses, or sensitive logistics.
- [ ] Sheet title displayed matches current title; content-managed and current at launch.
- [ ] Always-visible direct link appears below the embed; mobile callout/button precedes the embed.
- [ ] Iframe title present; iframe keyboard reachable and escapable.
- [ ] Calendar page does not duplicate event dates outside the sheet.
- [ ] Meeting reminder facts match the rest of the site.
- [ ] Sheet columns/header frozen, no merged data cells, readable font, real text, no color-only meaning.
- [ ] Year-rollover owner and process are documented; calendar owner + backup assigned.
- [ ] Embed tested at 320, 390, 768, 1024, 1440 px and on slow connection.
- [ ] No misleading “updated weekly” or “updated today” claims.

### F. Accessibility

- [ ] WCAG 2.2 AA self-review completed; known third-party iframe limitation documented internally.
- [ ] Heading outline sequential; one H1 per page; all H2/H3 levels correct.
- [ ] Skip link works; landmarks present; navigation labeled.
- [ ] Keyboard-only pass complete for every page and interactive state.
- [ ] Focus indicators visible on all surfaces and states.
- [ ] Color contrast spot-checked for text and UI states.
- [ ] 200% zoom, 400% reflow, and increased text spacing tested without lost content/functionality or horizontal page scroll at 320 CSS px.
- [ ] Screen-reader pass on desktop and mobile.
- [ ] Reduced-motion behavior verified.
- [ ] Windows High Contrast/forced-colors mode usable.
- [ ] Contact links and external links announce clearly.
- [ ] Touch targets ≥44 × 44 px (≥48 px for primary controls).
- [ ] No autoplay, timing traps, flashing, or hover-only functionality.

### G. SEO, metadata, and social

- [ ] Canonical host and trailing-slash policy implemented; HTTP → HTTPS redirects live; `www` vs. apex redirect consistent.
- [ ] Titles, meta descriptions, H1s, and canonical tags match the approved copy.
- [ ] Open Graph/Twitter tags and 1200 × 630 image validated in a preview debugger.
- [ ] Favicon and app icons created/tested at small sizes.
- [ ] Sitemap includes Home, Photos, Calendar, Contact & Join; excludes History while empty and 404.
- [ ] `robots.txt` points to sitemap and does not block required assets.
- [ ] History is `noindex, follow` only while placeholder; plan to remove noindex with real content.
- [ ] 404 returns 404 and is noindex.
- [ ] Query/filter photo URLs canonicalize to `/photos/`.
- [ ] Structured data omitted or validated/approved; no fake events/reviews/sameAs.
- [ ] No accidental noindex on indexable pages.

### H. Performance and technical

- [ ] Images delivered as responsive derivatives with width/height; no upscaling; formats fall back appropriately.
- [ ] Hero prioritized; below-fold images lazy-load; lightbox loads full image on open; no all-38 preload.
- [ ] Fonts self-hosted, limited weights, swap strategy; no render-blocking dependency.
- [ ] No external CDN dependencies for fonts/icons/libraries unless approved; only calendar iframe reaches third party on Calendar.
- [ ] Cumulative Layout Shift, LCP, and interaction targets measured/recorded; calendar frame reserves height.
- [ ] JavaScript error-free on current Chrome, Firefox, Safari, Edge, iOS Safari, Android Chrome.
- [ ] JavaScript-disabled core content verified.
- [ ] Site works on 320 px viewport with no page-level horizontal scroll except contained calendar/filter strip.
- [ ] Source maps/minification/security headers considered at implementation; no secrets in client code.
- [ ] Site loads without mixed-content warnings; HTTPS assets only.

### I. Privacy, security, and governance

- [ ] Privacy/photo-use statement approved and linked in footer; analytics decision recorded.
- [ ] No analytics/tracking pixels/session recorders/ad tags unless explicitly approved and disclosed.
- [ ] No cookies set by the site itself; third-party embed behavior documented.
- [ ] Self-hosted assets verified; only approved external requests occur.
- [ ] Domain, hosting, TLS, backups, and renewals owned by named adults.
- [ ] MFA enabled on domain, hosting, Google/calendar, photo storage, and analytics (if any); least-privilege access set.
- [ ] Roles assigned with backups: content owner, contact owner, calendar owner, photo editor, reviewer, web maintainer.
- [ ] Fact update locations identified (meeting time/address/contact repeated in header, hero, rhythm, Join, footer, metadata).
- [ ] Calendar monthly review, quarterly contact/link checks, annual August content review, and photo consent review are on the troop calendar.
- [ ] Original high-resolution photos and consent records stored privately, not in public web root.

### J. Final QA and sign-off

- [ ] Full click-through on desktop and phone for all pages and states.
- [ ] Real-device checks on iOS and Android.
- [ ] All P0 questions answered; P1 questions answered or documented fallbacks chosen.
- [ ] Copy approval summary signed.
- [ ] Accessibility review signed.
- [ ] Photo/privacy review signed.
- [ ] Calendar review signed.
- [ ] Troop leadership approves launch.

---

## Sign-off

| Area | Reviewer name (troop role) | Approved / changes requested | Date |
|---|---|---|---|
| Overall content and facts | | | |
| Copy deck (all D/C items) | | | |
| Photo consent and privacy | | | |
| Firearm-related photo review | | | |
| Calendar public content and embed | | | |
| Accessibility | | | |
| Brand / organization naming | | | |
| Web maintenance / technical readiness | | | |
| Troop leadership final approval | | | |

---

## Definition of done for v1

Version 1 is ready to launch when:

1. Every P0 question is resolved and every P1 item is either resolved or intentionally using its documented fallback.
2. All published text is approved and free of placeholders; all published photos are consent-cleared, privacy-reviewed, and have approved alt text.
3. The five public routes and the 404 page are built to the approved blueprints and navigation model.
4. The gallery, filters, lightbox deep links, and no-JavaScript fallbacks work as specified.
5. The Calendar embed is publicly viewable, privacy-reviewed, accessible by direct link at every viewport, and owned by a named adult with a backup.
6. Accessibility, responsive, SEO/social, performance, privacy, and security checks above pass or have documented, accepted exceptions.
7. Roles, access, review cadence, and rollover ownership are assigned.
8. Troop leadership has signed off.

Any post-launch addition (new page, form, analytics, social feed, photo submission, online payment) returns to design review before it is added.
