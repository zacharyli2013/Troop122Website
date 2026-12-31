# 01 — Brief and Audience

## Project at a glance

| Item | Definition |
|---|---|
| Organization | Scouts BSA Troop 122, Mill Creek, Washington |
| Affiliation | Boy Scouts of America, Mount Baker Council |
| Founded | 2001 |
| Meeting place | North Creek Presbyterian Church, 621 164th Street SE, Bothell, WA 98012 |
| Meeting time | Tuesdays, 6:45–8:30 PM |
| Website purpose | Introduce the troop, show its program in action, publish its calendar, and make it easy for a family to visit or get in touch |
| Primary audience | Prospective Scouts and their parents or guardians |
| Secondary audiences | Current families, alumni and community members, and Scouts looking for a troop |
| Site type | Small public information site; no login, payments, or member-only area |
| Design concept | “Campfire Field Guide” — warm, grounded, photo-led, Scout-led |

The one-line promise used to judge every page:

> **A prospective family can understand who Troop 122 is, when and where it meets, and how to visit within half a minute — and a current family can reach photos or the calendar in one tap.**

---

## Confirmed source facts

These facts come from [Info.txt](../Info.txt). They are the factual foundation of the design. Draft copy may rephrase them, but it must not contradict them.

| # | Confirmed fact | How the design uses it |
|---|---|---|
| 1 | Troop 122 is a Scouts BSA troop in Mill Creek, Washington, part of the Boy Scouts of America, Mount Baker Council. | Identity line in the header, About section, metadata, and footer |
| 2 | The troop was founded in 2001. | Hero deck, About section, footer, metadata |
| 3 | Purpose: building leadership, character, teamwork, and a love for the outdoors. | About section and four value labels |
| 4 | Activities include monthly campouts, hiking trips, community service projects, and adventures. | About and monthly-rhythm sections |
| 5 | The troop meets every week on Tuesday from 6:45 to 8:30 PM. | Hero facts, weekly-rhythm card, Contact & Join, footer |
| 6 | Meetings are at North Creek Presbyterian Church, 621 164th Street SE, Bothell, WA 98012. | Header utility bar, rhythm card, Contact & Join, footer |
| 7 | Each month has a program feature and an outing, usually a two-night camping trip or a one-day hike. | Monthly-rhythm card and Home deck |
| 8 | Each year includes a national park trip, winter camp, and summer camp. | Yearly-rhythm card and Adventure section |
| 9 | Previous national park trips: Olympic, Mt. Rainier, Glacier, Crater Lake, and North Cascades. | Adventure section destination list |
| 10 | Week-long summer camps: Fire Mountain Scout Camp, Camp Parsons, Camp Merriwether, and Camp Easton. | Adventure section destination list; spelling flagged for confirmation |
| 11 | Troop 122 participated in the 2026 National Scout Jamboree in West Virginia, July 22–31, 2026. | Adventure feature card |
| 12 | The troop is going to Philmont Scout Ranch in New Mexico in summer 2027 for a 12-day backpacking event. | Upcoming Adventure feature card |
| 13 | Troop 122 is mostly Scout-led, with the Patrol Leaders’ Council (PLC) directing and leading meetings and outings. | Scout-led Home feature |
| 14 | There are biannual elections for a variety of leadership positions. | Weekly-rhythm card and Scout-led feature |
| 15 | The Annual Planning Conference is every August and plans everything for the following year. | Scout-led feature |
| 16 | Advancement includes moving up through the ranks and completing merit badges by learning outdoor and life skills and doing requirements. | Advancement callout |
| 17 | A trial visit to a troop meeting is encouraged. | Primary call to action and Contact & Join page |
| 18 | Contact: Seshagiri Duvvuri, (541) 760-1347, neelima.sesha@gmail.com. | Contact & Join page, footer, and Home visit band |
| 19 | Requested tabs: Home, Photos, Calendar, History (blank for now), and Contact Us / Join Scouting. | Site map, primary navigation, routes |
| 20 | The calendar should embed this Google Sheet: `https://docs.google.com/spreadsheets/d/1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp/edit?usp=sharing&ouid=118140848370685013769&rtpof=true&sd=true`. | Calendar page; see [08 — Calendar integration](08-calendar-integration.md) for the observed title and embed rules |
| 21 | The supplied photo library contains 38 JPEGs in five folders. | Photo gallery and curated Home previews |

### Source-fact guardrails

- North Creek Presbyterian Church is identified as the **meeting location**, not as the chartering organization. Do not call the church “our charter partner” or “sponsor” without separate confirmation.
- The source does not give Seshagiri Duvvuri’s role. Do not label the contact “Scoutmaster,” “Committee Chair,” or any other title until the troop supplies one.
- The source says “mostly Scout-led,” not “entirely Scout-led” and not “run without adults.” Keep the qualifier.
- The source says “biannual elections”; use that wording rather than “annual elections.”
- Do not invent fees, age requirements, meeting-room entrances, uniform expectations, advancement statistics, safety claims, or registration steps.
- The source uses both “Boy Scouts of America” and “Scouts BSA.” Use the names as supplied; branding terminology is a confirmation item in [document 12](12-open-questions-and-launch-checklist.md).

---

## Audiences and what each needs

### 1. Prospective Scout and parent or guardian — primary

**Situation:** They have heard about Troop 122 or are comparing local troops. They may be on a phone, possibly at night, and want a quick answer to “Is this a good fit, and how do we try it?”

**Jobs to do:**

1. Confirm the troop is active, local, and welcoming.
2. See what Scouts actually do — campouts, hikes, parks, service, summer camp, leadership.
3. Find the meeting day, time, and location without hunting.
4. Understand how a first visit works and contact a real person.
5. Feel confident that photos and information are handled thoughtfully.

**Design response:** Clear hero facts; prominent “Plan a visit”; photo preview above the fold on scroll; dedicated Contact & Join page with direct phone/email; no form friction; visible external directions link.

### 2. Current Scout family — secondary

**Situation:** They need the calendar or photos, often while on the go.

**Jobs to do:**

1. Open the calendar quickly.
2. Browse recent photos.
3. Check the meeting time or address when needed.

**Design response:** Calendar and Photos are adjacent top-level tabs. The calendar page uses an embed plus a direct “Open in Google Sheets” action. The photo gallery is filterable and works one-handed. Utility information stays consistent across the site.

### 3. Alumni, prospective adult volunteers, and community members

**Situation:** They want to know what the troop is about, where it goes, and how to make contact.

**Jobs to do:**

1. Understand the troop’s mission and history.
2. See the breadth of the program.
3. Find a way to reach the troop.

**Design response:** The About and Adventure sections provide a complete program picture. History has a respectful empty state and a future archive structure. The contact details are easy to find.

### 4. Scouts and youth considering leadership or outings

**Situation:** They may scan the site for “what’s next” or a glimpse of friends and activities.

**Jobs to do:**

1. Find the next adventure or calendar.
2. See photos from recent activities.
3. Recognize that Scouts help lead the program.

**Design response:** Photo-first moments, peer-focused language, a dedicated Scout-led section, and prominence for the 2027 Philmont trip.

---

## Goals

### Visitor goals

- Answer “Who is Troop 122?” in the first screen.
- Answer “When and where do they meet?” without opening another page.
- Make the invitation to visit feel low-pressure and easy to act on.
- Let the photography carry the emotional story rather than stock imagery.
- Make the calendar and photos genuinely usable on a phone.
- Avoid dead ends, fake content, and maintenance-heavy features.

### Troop goals

- Turn interest into a first visit or inquiry.
- Communicate the troop’s Scout-led identity and active annual program.
- Give the troop a credible, modern public face that matches its real activities.
- Keep volunteer maintenance simple: one copy deck, one calendar sheet, and clearly owned photo approvals.
- Build a foundation that can later hold history content without a redesign.

### Design goals

- A distinctive identity that does not rely on an official logo the troop may not have.
- Clear type hierarchy, restrained palette, and generous spacing.
- One primary action per screenful.
- A calm, static experience: no autoplay carousels, pop-ups, parallax, or scroll-jacking.
- Accessible interactions that still feel polished and outdoorsy.
- Content that degrades gracefully when JavaScript or an embed is unavailable.

---

## Success criteria

The design is successful when all of the following are true. These are qualitative review criteria, not invented performance statistics.

1. **Five-second test.** After seeing the top of the Home page for five seconds, a new visitor can say what the site is, where the troop meets, and at least two things the troop does.
2. **One-tap contact.** Phone and email are reachable with one tap from the Contact & Join page and the footer. No contact form or account is required.
3. **No orphan information.** Meeting time, address, contact details, and social/calendar links are consistent everywhere they appear.
4. **Photo completeness.** All 38 approved-in-review photos have a stable ID, a proposed gallery order, alt text, and a usage note. No photo is published with a visible unapproved name.
5. **Calendar resilience.** If the embed is slow, blocked, or hard to use on a phone, the direct Google Sheets link is still obvious and not hidden inside the embed.
6. **Honest History.** The History page publishes no invented facts or filler history. Its future structure is documented for when real material arrives.
7. **Accessibility.** All custom pages are designed to meet WCAG 2.2 AA; every interaction has a keyboard path; the Google Sheets embed is disclosed as third-party content with an accessible alternative.
8. **Performance budget.** On a typical mobile connection, the initial Home view should load quickly, with gallery images deferred. See [photo strategy](06-photo-strategy.md#performance-and-delivery) and [SEO, privacy, and governance](11-seo-privacy-governance.md#performance-budgets-and-measurement).
9. **Maintainability.** A volunteer can update a date on the Google Sheet, swap a photo, or correct a contact detail without editing layouts.

**Lightweight signals to review after launch (only if privacy-friendly analytics are approved):**

- Share of visits to the Contact & Join page.
- Clicks on phone, email, and directions links.
- Clicks on “Open in Google Sheets.”
- Bounce from the Home hero to another page.
- Photo gallery filter and lightbox use.
- Referrals from the council or local community pages.

No individual visitor should be identified, profiled, or tracked across other websites.

---

## Scope

### In scope for v1

- Public Home, Photos, Calendar, History, and Contact & Join pages, plus a 404 page.
- Global header, utility bar, mobile menu, footer, and skip link.
- 38-photo gallery grouped by five albums, with filter, lightbox, and deep links.
- Contact details and directions links.
- Embedded Google Sheet plus direct link.
- SEO metadata and social card for each page.
- Accessibility annotations and responsive rules.
- Photo privacy, alt-text, and governance requirements.

### Explicitly out of scope for v1

| Not included | Reason |
|---|---|
| Online registration, payment, or fees | Not supplied; registration happens through the proper Scouting process and troop |
| Member login or private parent area | Not requested; adds privacy and maintenance burden |
| Contact form or newsletter signup | No backend or inbox owner supplied; direct contact is simpler and safer |
| Blog, news feed, or announcements | Calendar and photos cover the need; avoids stale posts |
| E-commerce or fundraising store | Not requested |
| Social media feed embed | Adds third-party tracking, privacy risk, and unpredictable content |
| Search | Only five main pages; navigation is enough |
| Multi-language support | Not requested; can be considered later |
| Donation processing | Not requested; requires financial and compliance decisions |
| Public display of youth names or profiles | Not needed and not appropriate without explicit consent |
| Fictional testimonials, statistics, history, or event captions | Would undermine trust |

### Possible later phases (not designed in detail)

- Real History timeline and archive once verified material is supplied.
- A photo submission workflow for families, governed by consent and review.
- Member-only resources if the troop adopts a separate authenticated system.
- News updates after a content owner and editorial calendar exist.
- A short “What to expect on your first visit” FAQ once answers are confirmed.

---

## Constraints and realities

### Content constraints

- History is intentionally blank for now.
- There are no captions, dates, locations, or credits for the photos beyond folder names and embedded EXIF/filenames where present. The design does not guess.
- The contact name has no supplied role.
- The site has no first-person story from Scouts, no testimonials, and no quotes. Copy stays factual and warm without inventing voices.
- The source says the troop meets every week; it does not list holiday exceptions. Use “Tuesdays” / “weekly” and let the calendar carry exceptions.

### Asset constraints

- The 38 original photos total 16.3 MB. They are 24 landscape and 14 portrait images, with maximum dimensions of 1280 × 960 or 961 × 1280 (plus three 1279 × 853 images and a few near-identical 960 × 1280 images). See [photo inventory](07-photo-inventory.md#library-summary).
- No logo, favicon, or brand-guide files are supplied. The design therefore uses a text-led custom wordmark and marks any official BSA emblem use as an approval item.
- No web-resolution derivatives or social image are supplied yet; these are future build tasks, not part of this design.

### Technical constraints

- The calendar is an externally maintained Google Sheet, not a native event system on the site.
- Google Sheets embeds are third-party content. Their internal accessibility, mobile fit, and styling are limited by Google. The design must provide a direct-link alternative.
- The calendar file observed on December 30, 2026 is titled “2027 Troop 122 Calendar of Events.xlsx.” The design avoids hard-coding the year in decorative copy so the page remains useful through rollover.
- The exact canonical domain (`troop122.org` with or without `www`) is not confirmed.
- The site should be usable without JavaScript for core content and photos; the filter and lightbox can be enhancements.

### Brand and policy constraints

- Boy Scouts of America / Scouts BSA marks, names, and uniforms are subject to organization brand rules. Do not draw or modify the fleur-de-lis or other official marks.
- Photos show identifiable young people, and several show firearms or shooting sports in a supervised Scouting setting. Consent, context, and youth-protection review are required before publication.
- The site is a public, volunteer-run communication channel. It must never become a place to publish rosters, medical information, private addresses, or youth contact details.

---

## Design principles

1. **Answer first, then inspire.** The hero answers who, when, and where before asking for a click.
2. **Real people, real places.** The troop’s photos do the emotional work. No stock children, no artificial smiles, no generic campfires.
3. **One clear next step.** Each screenful has one primary action. Everything else is secondary.
4. **Show the Scout-led difference.** Leadership, elections, and the Annual Planning Conference are not fine print; they are a defining feature.
5. **Invite, don’t pressure.** The tone is “come see a meeting,” never “sign up now” or “limited spots.”
6. **Be honest about what is known.** Unknown details become questions for the troop, not assumptions on the page.
7. **Calm technology.** Static layout, fast images, no pop-ups, no dancing carousels, no tracking.
8. **Accessible by default.** High contrast, keyboard paths, descriptive headings, real alt text, and focus that is always visible.
9. **Easy to maintain.** Fewer pages, reused patterns, one calendar, and a short list of facts with clear owners.
10. **Leave room for the future.** The History page and photo collections can grow without changing the site’s structure.

---

## Non-negotiable design requirements

- Mobile-first layout from 320 px upward; no horizontal page scrolling at 320 px.
- Meeting time and location appear in the hero, on Contact & Join, and in the footer.
- “Plan a visit” is the primary call to action on Home and appears again at the end of the photo gallery.
- The header CTA and the Contact & Join nav item lead to the same route.
- The Google Sheets calendar is embedded on the Calendar page, with a visible direct link in every viewport.
- All 38 photos are accounted for; the Home preview shows a curated subset, not all images.
- Firearm-related images do not appear in the Home hero or Home mosaic; they remain in the gallery for transparency and are governed by the photo review rules.
- Photo consent flags in [Photo strategy](06-photo-strategy.md#privacy-and-review-flags) and the [photo review tracker](07-photo-inventory.md#review-status-tracker-to-complete-before-launch) must be resolved or the images removed before launch.
- Draft copy marked **D** and unknown facts marked **C** cannot go live unapproved.
- The History page is never populated with placeholder events, invented dates, or generic “founded in 2001” filler repeated as history.
- No cookies or analytics are required for the site to function.
