# 05 — Content and Copy

This is the full draft copy deck for the Troop 122 website. It is written to be handed directly to a future implementer after troop review. Nothing marked **D** or **C** should be treated as approved merely because it appears here.

## Copy status legend

| Status | Meaning | Publishing rule |
|---|---|---|
| **A** | Approved / supplied in [Info.txt](../Info.txt). Wording may be lightly arranged, but the fact is sourced. | Publish after a final consistency check |
| **D** | Draft copy written for this design, derived from supplied facts, the folder names, or the design concept. | Troop reviewer must approve or revise |
| **C** | Must be confirmed or supplied. Unknown or ambiguous information. | Never publish until confirmed; omit the relevant block if it remains unavailable |
| **—** | Structural label, navigation text, or microcopy with no factual claim | Use as designed; adjust only for consistency |

**Placeholder rule:** Bracketed text such as `[CONFIRM: …]` is an instruction to the troop, not website copy. No bracketed placeholder may appear in a production build.

---

## Voice and tone

### Voice attributes

- **Welcoming.** Speak to a curious family as a guest, not as a recruit. Invite; do not pressure.
- **Plainspoken.** Short sentences, concrete nouns, active verbs. Say “campouts, hikes, and summer camp,” not “transformative experiential programming.”
- **Scout-led.** Emphasize that Scouts help plan and lead. Avoid language that makes the program sound like an adult-run activity service.
- **Grounded.** No hype, no exclamation-mark stacking, no guarantees about character outcomes, no “once-in-a-lifetime” claims.
- **Warm, not cute.** The campfire is in the design and the photographs; the copy does not need s’more puns or woodland mascots.

### Audience address

- Address visitors as **you**. Refer to the organization as **we** or **Troop 122**.
- Call young members **Scouts** (capital S). In general descriptions, use **young people**, **Scouts**, or **families** rather than “boys” unless quoting an official name.
- Refer to adults as **parents and guardians** when the statement applies to both.
- Do not call prospective members “new recruits” or use military metaphors. Scouting’s language is adventure, learning, service, and leadership.

### Mechanics and preferred terms

| Use | Avoid / note |
|---|---|
| Troop 122 | Troop122, Troop #122, the Troop |
| Scouts BSA Troop 122 | BSA Troop 122 in body copy where the longer form is clear |
| Boy Scouts of America, Mount Baker Council | Do not shorten the council to “Mount Baker” on first use |
| North Creek Presbyterian Church | “North Creek Church,” “the church” only after the full name has appeared |
| Mill Creek, Washington | Mill Creek, WA is acceptable in compact metadata and addresses |
| Tuesdays · 6:45–8:30 PM | 6:45-8:30pm, 6:45 to 8:30 p.m. |
| 621 164th Street SE, Bothell, WA 98012 | Do not abbreviate “Street” or omit the ZIP |
| (541) 760-1347 | 541-760-1347, 541.760.1347 |
| neelima.sesha@gmail.com | Do not hyperlink only a name; show the address |
| Patrol Leaders’ Council (PLC) | P.L.C., Patrol Leader’s Council (apostrophe placement matters) |
| Annual Planning Conference | Annual Planing Conference (misspelling), planning meeting |
| biannual elections | annual elections, semiannual if the meaning differs (flag for confirmation) |
| mostly Scout-led | fully Scout-led, entirely Scout-led, completely Scout-run |
| national park trip | National Park Trip (unless part of an official event name) |
| National Scout Jamboree | National Jamboree, Jamboree 2026 as a label only |
| Philmont Scout Ranch | Philmont Ranch, Philmont 2027 as a label only |
| Scouts BSA | Scouts B.S.A., Boy Scouts Troop |
| Google Sheets | Google Sheets embed when referring to the file; “the Google Sheet” in helper copy is acceptable |
| Summer 2027 | summer of ‘27, next summer |
| Contact & Join | Contact Us / Join, Join / Contact, Contact & Join Scouting |
| Trial visit | Prospective visit, shadow day; use “trial visit” as supplied |
| sign up | Do not use for joining the troop; there is no online sign-up |
| Learn more | Use a specific action (“Browse photos,” “See calendar”) |

### Time, date, and punctuation conventions

- Use an **en dash** for inclusive ranges: 6:45–8:30 PM, July 22–31, 2026. Use a **middle dot** with spaces for compact metadata: `Tuesdays · 6:45–8:30 PM`.
- Use the serial comma consistently in lists: “leadership, character, teamwork, and a love for the outdoors.”
- Use curly apostrophes and quotation marks in final typesetting; straight apostrophes are acceptable in source files.
- Spell out “6:45 PM,” not “6:45 pm.”
- The phone number shown in source is `(541) 760-1347`. Display it that way. The dialing link is `tel:+15417601347`.
- The email subject for the `mailto:` link is `Troop 122 visit inquiry`; do not prefill a body.
- Use “email us” with a space in prose; use “Email” as a button label if needed.
- When heading text includes a question mark, no period follows it. When an eyebrow is followed by a heading, use the punctuation shown in this deck.

### Words that must stay accurate

- **“Mostly”** in “mostly Scout-led” is deliberate.
- **“Variety of leadership positions”** — not “all leadership positions” or a list of offices not supplied.
- **“Usually”** in “usually a two-night campout or a one-day hike.”
- **“Participated”** for the 2026 Jamboree (past); **“going to” / “is headed to”** for Philmont 2027 (future as of this design).
- **“Trial visits are encouraged”** — do not turn into “free trial,” “no commitment,” or “open to everyone” without confirmation.
- Do not add registration, fee, age, or membership-eligibility language. Those details are not in the source.

---

## Global copy

| Key | Placement | Copy | Status | Notes |
|---|---|---|---|---|
| G-site-name | Header / footer | Troop 122 | A | Brand name |
| G-tagline | Footer / brand | Scouts lead the adventure. | D | Design tagline; Home H1 |
| G-org-line | Metadata / footer | Scouts BSA Troop 122 · Mill Creek, Washington | D | Built from supplied facts |
| G-affiliation | Metadata / footer legal | Boy Scouts of America, Mount Baker Council | A | Preserve supplied names |
| G-founded | Footer / About | Founded in 2001. | A | |
| G-skip | First focusable element | Skip to main content | — | Target is `<main>` |
| G-nav-home | Navigation | Home | — | |
| G-nav-photos | Navigation | Photos | — | |
| G-nav-calendar | Navigation | Calendar | — | |
| G-nav-history | Navigation | History | — | |
| G-nav-join | Navigation / header CTA | Contact & Join | D | Label chosen for the combined source tab |
| G-menu | Mobile header | Menu | — | Visible label beside the icon |
| G-close-menu | Mobile drawer | Close menu | — | Accessible name; close icon may be paired with visible “Close” if space allows |
| G-cta-visit | Header, Home, Photos, Join | Plan a visit | D | Primary CTA; same destination as Contact & Join |
| G-cta-photos | Home hero | Explore photos | D | Secondary CTA |
| G-cta-gallery | Home photo preview | Browse the photo gallery | D | Text link or secondary button |
| G-directions | Utility bar, Home, Join, footer | Directions | — | Accessible name adds “to North Creek Presbyterian Church (opens in a new tab)” |
| G-directions-long | Contact card, Join | Get directions | — | Opens Google Maps in a new tab |
| G-new-tab-a11y | Accessible label suffix | opens in a new tab | — | Hidden visually when an external-link icon is present, or visually included where clarity helps |
| G-calendar-open | Calendar toolbar and links | Open in Google Sheets | — | Accessible name adds “(opens in a new tab)” |
| G-calendar-open-full | Mobile calendar callout | Open the full calendar | — | Accessible name adds “in Google Sheets (opens in a new tab)” |
| G-contact-name | Contact cards | Seshagiri Duvvuri | A | No role/title supplied |
| G-phone-display | Contact cards / footer | (541) 760-1347 | A | |
| G-phone-a11y | Phone link accessible name | Call Seshagiri Duvvuri at (541) 760-1347 | — | |
| G-email-display | Contact cards / footer | neelima.sesha@gmail.com | A | |
| G-email-a11y | Email link accessible name | Email Seshagiri Duvvuri at neelima.sesha@gmail.com | — | Subject: Troop 122 visit inquiry |
| G-email-subject | Mailto subject | Troop 122 visit inquiry | — | URL-encode spaces; no body |
| G-meeting-time | Header utility, cards, footer | Tuesdays · 6:45–8:30 PM | A | “Weekly on Tuesdays” is an alternative if preferred |
| G-meeting-place | Header utility, cards, footer | North Creek Presbyterian Church | A | |
| G-address-line1 | Full address | 621 164th Street SE | A | |
| G-address-line2 | Full address | Bothell, WA 98012 | A | |
| G-copyright | Footer legal | © [current year] Troop 122 · Boy Scouts of America, Mount Baker Council | D | Year is generated at display time or updated annually; no hard-coded stale year |
| G-privacy-link | Footer legal (optional) | Privacy & photo use | C | Add only if the troop approves and publishes the privacy/photo-use statement (Q10); otherwise omit |
| G-utility-bar | Desktop utility bar | Meets Tuesdays, 6:45–8:30 PM · North Creek Presbyterian Church, Bothell, WA | D | Facts A; compressed line D |

### Footer copy

| Group | Copy | Status |
|---|---|---|
| Brand | [short mark] Troop 122 / Scouts lead the adventure. / Scouts BSA Troop 122 / Mill Creek, Washington / Founded in 2001 | D/A mix |
| Explore heading | Explore | — |
| Explore links | Home · Photos · Calendar · History · Contact & Join | — |
| Meet with us heading | Meet with us | — |
| Meet line 1 | Tuesdays · 6:45–8:30 PM | A |
| Meet line 2 | North Creek Presbyterian Church | A |
| Meet line 3 | 621 164th Street SE | A |
| Meet line 4 | Bothell, WA 98012 | A |
| Meet link | Directions (opens Google Maps in a new tab) | — |
| Contact heading | Contact | — |
| Contact name | Seshagiri Duvvuri | A |
| Contact phone | (541) 760-1347 | A |
| Contact email | neelima.sesha@gmail.com | A |
| Legal | © [current year] Troop 122 · Boy Scouts of America, Mount Baker Council | D |
| Legal link (optional) | Privacy & photo use | C — only if the statement is approved and published |

---

## Home page copy — `/`

### H1 — Hero

| Key | Copy | Status |
|---|---|---|
| H-hero-eyebrow | Scouts BSA Troop 122 · Mill Creek, Washington | D |
| H-hero-h1 | Scouts lead the adventure. | D |
| H-hero-deck | Since 2001, Troop 122 has helped young people in Mill Creek build leadership, character, teamwork, and a love for the outdoors—one meeting, campout, and summit at a time. | D |
| H-hero-cta-primary | Plan a visit | D |
| H-hero-cta-secondary | Explore photos | D |
| H-hero-fact-time | Tuesdays · 6:45–8:30 PM | A |
| H-hero-fact-place | North Creek Presbyterian Church | A |
| H-hero-fact-city | Bothell, WA | A |
| H-hero-image-alt | Scouts roast marshmallows over a bright campfire at night. | D — photo-82120707280; see inventory |

### H2 — Who we are

| Key | Copy | Status |
|---|---|---|
| H-about-eyebrow | Who we are | — |
| H-about-h2 | Skills for the trail. Confidence for life. | D |
| H-about-p1 | Founded in 2001, Troop 122 is dedicated to building leadership, character, teamwork, and a love for the outdoors. Through monthly campouts, hiking trips, community service projects, and exciting adventures, Scouts learn valuable skills while making lifelong memories. | D (facts A) |
| H-about-p2 | We are a Scouts BSA troop in Mill Creek, Washington, and part of the Boy Scouts of America, Mount Baker Council. | D (facts A) |
| H-about-value-1 | Leadership | A |
| H-about-value-2 | Character | A |
| H-about-value-3 | Teamwork | A |
| H-about-value-4 | Outdoors | A |
| H-about-image-alt | Scouts in uniform gather in a circle around the American and troop flags at a troop meeting. | D — photo-81756502423 |

### H3 — Weekly rhythm

| Key | Copy | Status |
|---|---|---|
| H-rhythm-eyebrow | How we meet | — |
| H-rhythm-h2 | A steady rhythm, all year long. | D |
| H-rhythm-deck | Weekly meetings anchor the month. Monthly outings and annual adventures keep Scouts learning and leading. | D |
| H-rhythm-1-label | Weekly | D |
| H-rhythm-1-title | Troop meeting | A |
| H-rhythm-1-body | Tuesdays, 6:45–8:30 PM, at North Creek Presbyterian Church, 621 164th Street SE, Bothell, WA 98012. | A |
| H-rhythm-1-link-1 | Directions | — |
| H-rhythm-1-link-2 | See calendar | — |
| H-rhythm-2-label | Monthly | D |
| H-rhythm-2-title | Program + outing | D |
| H-rhythm-2-body | Each month has a program feature and an outing—usually a two-night campout or a one-day hike. | D (facts A) |
| H-rhythm-3-label | Yearly | D |
| H-rhythm-3-title | Big adventures | D |
| H-rhythm-3-body | A national park trip, winter camp, and week-long summer camp. | A |
| H-rhythm-4-label | Twice a year | D |
| H-rhythm-4-title | Leadership elections | D |
| H-rhythm-4-body | Biannual elections give Scouts the chance to take on a variety of leadership positions. | D (facts A) |

### H4 — Scout-led

| Key | Copy | Status |
|---|---|---|
| H-led-eyebrow | Scout-led, by design | D |
| H-led-h2 | The Patrol Leaders’ Council leads the way. | D |
| H-led-p1 | Troop 122 is mostly Scout-led. The Patrol Leaders’ Council, or PLC, directs and leads meetings and outings, while Scouts take on a range of leadership roles through biannual elections. | D (facts A) |
| H-led-p2 | Every August, the troop holds its Annual Planning Conference to plan everything for the following year. | D (facts A) |
| H-led-callout-eyebrow | Advancement | A |
| H-led-callout-h3 | Learning by doing. | D |
| H-led-callout-body | Advancement is a huge part of Scouting and of Troop 122. Scouts move up through the ranks and complete merit badges by learning outdoor and life skills and finishing requirements. | D (facts A) |
| H-led-image-alt | A Scout addresses the troop from the front of a meeting room while the others stand in a line. | D — photo-82457346013 |

### H5 — Photo preview

| Key | Copy | Status |
|---|---|---|
| H-photos-eyebrow | From the trail | — |
| H-photos-h2 | See Troop 122 in action. | D |
| H-photos-deck | A snapshot of meetings, campouts, service, and the moments in between. | D |
| H-photos-link | Browse the photo gallery | — |
| H-photos-tile-labels | Troop Meetings · Rifle Campout · COPE & FMSC · OA 2026 Fall Induction · Troop Meetings | A (album names) |
| H-photos-tile-1 | photo-81756502420 → `/photos/?album=troop-meetings` | — |
| H-photos-tile-2 | photo-82101109073 → `/photos/?album=rifle-campout` | — |
| H-photos-tile-3 | photo-80853818458 → `/photos/?album=cope-fmsc` | — |
| H-photos-tile-4 | photo-81384829085 → `/photos/?album=oa-2026-fall-induction` | — |
| H-photos-tile-5 | photo-81756502421 → `/photos/?album=troop-meetings` | — |

No captions or youth names are added to the Home tiles. Tile labels are the album names; accessible names say “View Troop Meetings photos” or equivalent.

### H6 — Adventure ahead

| Key | Copy | Status |
|---|---|---|
| H-adv-eyebrow | Adventure ahead | — |
| H-adv-h2 | National parks. Summer camp. Philmont. | D |
| H-adv-deck | Every year brings a national park trip, winter camp, and week-long summer camp. Troop 122 has also taken on bigger expeditions, with the next one on the horizon. | D (facts A) |
| H-adv-parks-label | National park trips | D |
| H-adv-parks-items | Olympic · Mt. Rainier · Glacier · Crater Lake · North Cascades | A |
| H-adv-camps-label | Week-long summer camps | D |
| H-adv-camps-items | Fire Mountain Scout Camp · Camp Parsons · Camp Merriwether · Camp Easton | A; **C** verify “Merriwether” spelling with the troop/official camp name |
| H-adv-card-1-label | Jamboree · 2026 | D |
| H-adv-card-1-title | National Scout Jamboree | A |
| H-adv-card-1-location | West Virginia | A |
| H-adv-card-1-detail | July 22–31, 2026 · Troop 122 participated | A |
| H-adv-card-2-label | Up next · Summer 2027 | D |
| H-adv-card-2-title | Philmont Scout Ranch | A |
| H-adv-card-2-location | New Mexico | A |
| H-adv-card-2-detail | A 12-day backpacking expedition. | A |
| H-adv-link | Curious about what’s next? Get in touch. | D; links to `/join/` |

**Editorial note:** The cards are presented as one past expedition and one upcoming expedition as of this design. Update their labels once the 2027 trip has happened, and do not imply that sign-up or payment occurs on the website.

### H7 — Visit band

| Key | Copy | Status |
|---|---|---|
| H-visit-eyebrow | Visit a meeting | — |
| H-visit-h2 | The best way to meet Troop 122 is in person. | D |
| H-visit-body | Trial visits to troop meetings are encouraged. Join us on a Tuesday, or reach out first with any questions. | D (facts A) |
| H-visit-cta | Plan a visit | D |
| H-visit-card-name | Seshagiri Duvvuri | A |
| H-visit-card-phone | (541) 760-1347 | A |
| H-visit-card-email | neelima.sesha@gmail.com | A |
| H-visit-card-time | Tuesdays · 6:45–8:30 PM | A |
| H-visit-card-place | North Creek Presbyterian Church · Bothell, WA | A |

---

## Photos page copy — `/photos/`

| Key | Placement | Copy | Status |
|---|---|---|---|
| P-eyebrow | Page header | From the trail | — |
| P-h1 | Page header | Photos | — |
| P-deck | Page header | A look at Troop 122 in action: weekly meetings, campouts, service, and milestones. | D |
| P-count | Page header | 38 photos · 5 albums | — |
| P-filter-label | Filter group | Filter by album | — |
| P-filter-all | Filter chip | All | — |
| P-filter-meetings | Filter chip | Troop Meetings | A (folder name) |
| P-filter-rifle | Filter chip | Rifle Campout | A (folder name) |
| P-filter-turkey | Filter chip | Turkey Shoot | A (folder name) |
| P-filter-cope | Filter chip | COPE & FMSC | A (folder name) |
| P-filter-oa | Filter chip | OA 2026 Fall Induction | A (folder name) |
| P-status-all | Screen-reader live status | Showing all 38 photos. | — |
| P-status-filtered | Screen-reader live status | Showing 20 photos in Rifle Campout. | — (example; generate the true count and album name) |
| P-hover-open | Thumbnail hover/focus cue | View photo | — |
| P-lightbox-dialog-label | Modal label | Photo viewer | — |
| P-lightbox-close | Control | Close photo viewer | — |
| P-lightbox-prev | Control | Previous photo | — |
| P-lightbox-next | Control | Next photo | — |
| P-lightbox-counter | Caption | 3 of 11 | — (generated) |
| P-lightbox-hint | Keyboard hint | Use ← → to browse · Esc to close | — (hidden on touch-first small screens) |
| P-lightbox-announce | Live region after navigation | Photo 4 of 11 in Troop Meetings: [alt text] | — (generated) |
| P-caption-rule | If an approved caption is supplied | [approved caption] | C (no captions exist in the source; do not invent them) |
| P-end-eyebrow | End band | Join the next adventure | — |
| P-end-h2 | End band | Want to see it in person? | D |
| P-end-body | End band | Visit a troop meeting and meet the Scouts behind the photos. | D |
| P-end-cta | End band | Plan a visit | D |

### Optional album descriptions

**Status: D, pending approval; omit if not approved.**

| Album | Proposed description | Status |
|---|---|---|
| Troop Meetings | Flag ceremonies, hands-on demonstrations, and Scouts learning together. | D |
| Rifle Campout | Camp cooking, campfire time, and a weekend at the range. | D |
| Turkey Shoot | Troop 122 takes part in an outdoor target-shooting event. | D |
| COPE & FMSC | Scouts take on the COPE challenge course. | D; confirm whether “FMSC” should be named in the description; only a COPE photo is supplied, so none of the one-line descriptions claims an FMSC activity is pictured |
| OA 2026 Fall Induction | Moments from the 2026 OA Fall Induction. | D; expanding “OA” to “Order of the Arrow” requires confirmation of preferred usage |

Album names come from the folder names exactly, apart from replacing the hyphen in “COPE - FMSC” with an ampersand for display. The folder name “COPE - FMSC sept 26” is ambiguous about what “sept 26” means (a date or September 2026); no date is shown in the album title until confirmed. See [document 06](06-photo-strategy.md#album-metadata).

---

## Calendar page copy

| Key | Placement | Copy | Status |
|---|---|---|---|
| C-eyebrow | Page header | Plan ahead | — |
| C-h1 | Page header | Troop calendar | — |
| C-deck | Page header | The latest Troop 122 schedule lives in a Google Sheet. View it below, or open the full calendar in Google Sheets. | D |
| C-mobile-callout | Mobile before embed (<640 px) | On a phone, the full sheet is easier to read in Google Sheets. | D |
| C-mobile-open | Mobile before embed | Open the full calendar | — (accessible name: “Open the full calendar in Google Sheets (opens in a new tab)”) |
| C-mobile-helper | Mobile before embed | Or view the embedded calendar below. | D |
| C-sheet-title | Embed toolbar | 2027 Troop 122 Calendar of Events | A; derived from the Google Sheet title observed on December 30, 2026; content-managed |
| C-open | Embed toolbar / helper link | Open in Google Sheets | — |
| C-open-help | Always-visible beneath embed | Calendar not showing? Open it directly in Google Sheets. | D |
| C-iframe-title | Assistive technology | Troop 122 calendar of events (Google Sheets) | — |
| C-loading | Loading state | Loading calendar… | D |
| C-meeting-time | Reminder band | Tuesdays · 6:45–8:30 PM | A |
| C-meeting-place | Reminder band | North Creek Presbyterian Church, Bothell, WA | A |
| C-meeting-link | Reminder band | See Contact & Join | — |
| C-no-events | Not used in v1 | — | — (the site does not claim an event count or show event details outside the sheet) |

**Copy guardrails for the calendar page:**

- Do not hard-code “2027” into headlines, the page title, or metadata. Only the content-managed source title may contain the current sheet year.
- Do not describe the sheet as “updated weekly” or give an “updated today” claim unless the troop establishes that maintenance cadence.
- Do not claim the sheet is accessible or mobile-optimized; helper copy simply recommends opening it directly on smaller screens.

---

## History page copy — `/history/`

Launch state. Status is **D** pending approval of the empty-state approach.

| Key | Placement | Copy | Status |
|---|---|---|---|
| HI-eyebrow | Page header | Our story | — |
| HI-h1 | Page header | History | — |
| HI-empty-h2 | Empty state | Troop 122’s story is being gathered. | D |
| HI-empty-body | Empty state | Check back soon for milestones, memories, and photos from our history. | D |
| HI-empty-link | Empty state | Have a story or photo to share? Contact us. | D |
| HI-empty-image | Decorative mark | [short trail-blaze mark] | — (hidden from assistive technology; no alt text needed) |

**No deck is shown** in the launch header. There is no invented timeline, no placeholder year, no “coming soon” badge, and no countdown. If the troop prefers a truly blank page, the heading remains and the empty-state copy/link may be removed. See [document 04](04-page-blueprints.md#history-empty-state-and-future-template) for the future template and the recommendation to keep the page `noindex` until it has real content.

---

## Contact & Join page copy — `/join/`

### Join hero

| Key | Placement | Copy | Status |
|---|---|---|---|
| J-eyebrow | Join hero | Visit or join | — |
| J-h1 | Join hero | Come see a meeting. | D |
| J-deck | Join hero | The best way to get to know Troop 122 is to visit. Trial visits to troop meetings are encouraged. Reach out with questions, or come see us on a Tuesday. | D (facts A) |
| J-card-h2 | When & where card (may be visually hidden if icons/labels are self-explanatory) | When and where we meet | — |
| J-card-time-label | Card row | Tuesdays | A |
| J-card-time | Card row | 6:45–8:30 PM | A |
| J-card-place-label | Card row | North Creek Presbyterian Church | A |
| J-card-address-1 | Card row | 621 164th Street SE | A |
| J-card-address-2 | Card row | Bothell, WA 98012 | A |
| J-card-cta | Card button | Get directions | — (opens Google Maps in a new tab; accessible label adds destination and new-tab notice) |

### Contact block

| Key | Copy | Status |
|---|---|---|
| J-contact-eyebrow | Talk with us | — |
| J-contact-h2 | Questions before you visit? | D |
| J-contact-intro | Contact Seshagiri Duvvuri by phone or email. We’re happy to help with your first visit. | D |
| J-contact-name | Seshagiri Duvvuri | A |
| J-contact-phone | (541) 760-1347 | A |
| J-contact-phone-label | Call | — |
| J-contact-email | neelima.sesha@gmail.com | A |
| J-contact-email-label | Email | — |

No contact form, no “we’ll respond within 24 hours” promise, no role title.

### Steps block

| Key | Copy | Status |
|---|---|---|
| J-steps-eyebrow | A simple start | — |
| J-steps-h2 | From first hello to first campout. | D |
| J-step-1-num | 01 | — |
| J-step-1-title | Reach out. | D |
| J-step-1-body | Call or email with any questions—or just come see us on a Tuesday. | D |
| J-step-2-num | 02 | — |
| J-step-2-title | Visit a meeting. | D |
| J-step-2-body | Join us at North Creek Presbyterian Church. Trial visits are encouraged. | D (facts A) |
| J-step-3-num | 03 | — |
| J-step-3-title | Join the adventure. | D |
| J-step-3-body | Ready to join? Ask us about next steps and we’ll help you get started. | D |

These steps are an invitation, not a complete registration process. They intentionally omit forms, fees, age requirements, and medical information.

### Optional “Before you come” notes — **C; publish only after answers are supplied**

| Key | Copy | Status |
|---|---|---|
| J-notes-eyebrow | Before you come | — |
| J-notes-h2 | A few first-visit details. | D — heading only if section is published |
| J-notes-1-title | Finding the meeting room | — |
| J-notes-1-body | [CONFIRM: entrance/door to use, room name, check-in expectations, parking, step-free/accessible route, and any accessibility features] | C |
| J-notes-2-title | What to wear | — |
| J-notes-2-body | [CONFIRM: what a visiting Scout should wear, whether a uniform is expected, and what to bring] | C |
| J-notes-3-title | Parents and guardians | — |
| J-notes-3-body | [CONFIRM: whether parents/guardians should stay, where they can observe, and pick-up/end-of-meeting expectations] | C |

If the troop cannot supply approved answers, omit the whole section. Do not publish a card with bracketed text or vague guesses such as “just wear whatever!”

---

## 404 page copy

| Key | Copy | Status |
|---|---|---|
| E-eyebrow | 404 | — |
| E-h1 | You’ve wandered off the trail. | D |
| E-body | The page you’re looking for isn’t here. Head back to camp and try one of these routes. | D |
| E-cta-1 | Back to home | — |
| E-link-2 | Browse photos | — |
| E-link-3 | View calendar | — |
| E-link-4 | Contact & Join | — |

Browser title: `Page not found | Troop 122`. The 404 page must return the correct HTTP status and `noindex`.

---

## Global microcopy and accessible names

| Context | Visible copy | Accessible name / note |
|---|---|---|
| Skip link | Skip to main content | First tab stop; visible on focus |
| Mobile menu button | Menu | Name includes state (“Menu, collapsed/expanded” as implemented); 48 px target |
| Drawer close | Close | Name “Close menu”; returns focus to opener |
| Logo link | [mark] Troop 122 | Accessible name “Troop 122 — home” |
| External links | Directions / Get directions / Open in Google Sheets | Accessible name ends with “(opens in a new tab)”; do not announce raw icons |
| Phone link | (541) 760-1347 | “Call Seshagiri Duvvuri at (541) 760-1347” |
| Email link | neelima.sesha@gmail.com | “Email Seshagiri Duvvuri at neelima.sesha@gmail.com” |
| Album tiles on Home | [Album label] | “View [album] photos” or “Open [album] album” |
| Filter chip | Troop Meetings 11 | Accessible name “Troop Meetings, 11 photos”; pressed state exposed |
| Filter group | Filter by album | Group is labelled by this visible text |
| Gallery count | 38 photos · 5 albums | Decorative separators do not interfere with speech |
| Gallery live status | Showing all 38 photos. / Showing 20 photos in Rifle Campout. | Polite live region updated after filtering; do not interrupt on initial load |
| Thumbnail | [image] | Name includes the photo’s alt text and the action “Open photo in viewer”; if alt is long, use “Open photo: [short description]” |
| Lightbox close | [x] | “Close photo viewer” |
| Lightbox previous / next | [‹] [›] | “Previous photo” / “Next photo”; disabled at the first/last visible photo (no wrap) |
| Lightbox counter | 3 of 11 | Visual; announcement includes album and alt text |
| Calendar iframe | Embedded Google Sheet | `title="Troop 122 calendar of events (Google Sheets)"` |
| Loading label | Loading calendar… | Non-blocking; removed when loaded |
| Form errors | None | No forms |
| Image failure | [alt text] / Photo unavailable | Alt text remains available if the image fails |
| Tooltip | None | No hover-only critical instructions |
| Back to top | Not used | Footer and header handle orientation |

**Lightbox ends:** The previous/next controls do **not** wrap. At the first photo, Previous is disabled; at the last photo, Next is disabled. This gives a clear beginning and end and avoids disorienting screen-reader users. Keyboard Left/Right stop at the ends.

**“Click” language:** In visible interface copy, prefer action labels (“Open,” “View,” “Browse”) rather than “click here.” In screen-reader instructions, “select” or “activate” is acceptable.

---

## Metadata copy

| Page | Title tag (≤ about 60 characters) | Meta description (≤ about 160 characters) |
|---|---|---|
| Home | Troop 122 \| Scouts BSA in Mill Creek, WA | Scouts BSA Troop 122 in Mill Creek, WA builds leadership, character, and outdoor skills through weekly meetings, monthly outings, and annual adventures. |
| Photos | Photos \| Troop 122 | See Troop 122 in action: troop meetings, a rifle campout, the Turkey Shoot, COPE & FMSC, and the 2026 OA Fall Induction. |
| Calendar | Calendar \| Troop 122 | Check the Troop 122 calendar of events for meeting and outing details. View the troop’s schedule in its embedded Google Sheet. |
| History | History \| Troop 122 | Troop 122’s history page is being prepared. Check back for milestones, memories, and photos from our Scouting story. |
| Contact & Join | Visit or Join \| Troop 122 | Visit Scouts BSA Troop 122 in Bothell, WA. We meet Tuesdays, 6:45–8:30 PM at North Creek Presbyterian Church. Trial visits are encouraged. |
| 404 | Page not found \| Troop 122 | The page you’re looking for isn’t here. Explore the Troop 122 website to find our photos, calendar, or contact information. |

**Social preview copy (Home):**

- Title: `Troop 122 | Scouts lead the adventure.`
- Description: `Scouts BSA Troop 122 in Mill Creek, WA. Leadership, character, teamwork, and a love for the outdoors since 2001.`
- Image: 1200 × 630 crop of `photo-82120707280` (campfire), no baked-in text. See [photo strategy](06-photo-strategy.md#featured-image-crop-plan).

---

## Content that must not be invented

The following are unknown or unapproved and may not be filled with plausible-sounding copy:

- Seshagiri Duvvuri’s troop role or title.
- Any youth or adult volunteer names beyond the supplied contact.
- Photo dates, locations, camp names, event names, awards, or captions not present in the source.
- History milestones, charter details, chartering organization, or anniversary claims.
- Fees, dues, fundraisers, scholarship availability, or payment links.
- Age or eligibility requirements, registration steps, or medical form requirements.
- Uniform rules, gear lists, parking instructions, building entrances, or accessibility features.
- A response-time promise for email or phone.
- Claims that the troop is “the oldest,” “the largest,” “the best,” “award-winning,” or “fully youth-led.”
- Any relationship with the church beyond meeting there.
- Social media accounts, newsletters, donation channels, or e-commerce.
- Quotes or testimonials.
- Safety guarantees or outcome statistics.
- Firearm policy details, training provider names, or hunting language.

---

## Review checklist for the copy deck

- [ ] Every **D** row is approved, edited, or removed.
- [ ] Every **C** row is resolved or its block is omitted.
- [ ] “Camp Merriwether” spelling is confirmed; “Mt. Rainier” style is confirmed.
- [ ] Contact name, phone, and email are confirmed for public display; any role/title is supplied if desired.
- [ ] “Mostly Scout-led,” “biannual elections,” “usually,” and “trial visits” retain their qualifiers.
- [ ] No placeholder brackets appear in production copy.
- [ ] Metadata titles and descriptions fit length limits and avoid duplicate wording across pages.
- [ ] The wording in [02 — Information architecture](02-information-architecture.md) and [04 — Page blueprints](04-page-blueprints.md) matches the final approved copy.
- [ ] The 2026 Jamboree card is still accurate at launch; the 2027 Philmont card is updated once the trip is past.
- [ ] Calendar source title is current.
- [ ] Album labels match the supplied folder names and approved display spelling.
