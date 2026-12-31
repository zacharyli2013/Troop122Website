# 08 — Calendar Integration

## Purpose

The Calendar page gives visitors the official Troop 122 schedule. The troop already maintains that schedule in Google Sheets, so the website should present it without creating a second calendar that can drift out of date.

**Design rule:** The Google Sheet is the single source of truth. The website owns the page frame, explanation, fallback links, and responsive behavior. It does not own or reproduce event data.

---

## Source supplied

| Item | Value |
|---|---|
| Supplied link | `https://docs.google.com/spreadsheets/d/1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp/edit?usp=sharing&ouid=118140848370685013769&rtpof=true&sd=true` |
| File ID | `1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp` |
| Observed title on December 30, 2026 | “2027 Troop 122 Calendar of Events.xlsx” as shown by Google Sheets |
| Observed file form | An `.xlsx` file opened/managed in Google Sheets, indicated by the title and `rtpof=true` parameter |
| Sharing preference required for the public site | Anyone with the link can **view**; editing restricted to designated troop adults |
| Public page route | `/calendar/` |

The design does not assume the supplied link is safe to embed unchanged or that its current sharing settings are view-only. Those settings and the embed URL must be verified before launch. See [Pre-launch verification](#pre-launch-verification).

---

## Visitor experience

### What the page says

- H1: “Troop calendar.”
- Deck: the latest schedule lives in a Google Sheet; view it below or open the full calendar in Google Sheets.
- The page does not list events, claim an “updated” cadence, or copy dates outside the sheet.

### Desktop (≥640 px)

1. Compact page header with eyebrow, H1, and one-sentence deck.
2. A white, softly bordered sheet frame with a toolbar:
   - left: the sheet’s current title, content-managed;
   - right: an outlined “Open in Google Sheets” button with external-link icon.
3. Embedded, view-only Google Sheet inside the frame.
4. Directly beneath the frame, a permanently visible helper line: “Calendar not showing? Open it directly in Google Sheets.”
5. A Paper 100 meeting reminder band with the recurring Tuesday time, church, and a link to Contact & Join.
6. Global footer.

### Mobile (<640 px)

Phone users often struggle with dense spreadsheet cells inside an iframe. The design therefore puts the escape hatch **before** the embed rather than after it:

1. Page header.
2. A compact callout: “On a phone, the full sheet is easier to read in Google Sheets.” with a filled “Open the full calendar” button.
3. A helper line: “Or view the embedded calendar below.”
4. The same framed embed, at a shorter height (460 px).
5. The always-visible “Calendar not showing? Open it directly in Google Sheets.” helper.
6. Meeting reminder band and footer.

The embed is still present on mobile, meeting the requirement to embed the sheet, but it is not the only or first route to the schedule.

### Tablet (640–1023 px)

Same order as desktop, with a 640 px embed height. The “Open in Google Sheets” toolbar action remains visible. The mobile callout is not shown.

---

## Embed requirements

These are requirements for the future implementation, not code.

### 1. Embed a view-only presentation, not the edit interface

- Use an embed-safe Google Sheets view URL generated for view-only or published-to-web presentation. Do not simply load the supplied `/edit` URL inside an iframe and expect visitors to see a clean read-only calendar.
- The iframe must not expose editing controls, menus that allow accidental edits, a sign-in prompt, or a request-access screen.
- If the `.xlsx`-in-Google-Sheets format does not render reliably in an embed, the calendar owner should either:
  - make an equivalent native Google Sheet for public viewing, or
  - use Google Sheets’ supported publish-to-web/embed flow,
  - and keep the displayed title and link in sync.
- The embed must update when the calendar owner edits the sheet, without a website deployment.

### 2. Sharing and permissions

- Set link sharing to **Anyone with the link → Viewer**. Never “Anyone with the link → Editor.”
- Editing remains restricted to designated adult troop leaders. Do not grant editing to Scouts or the general public.
- The embedded sheet is public content. Treat every cell as if it could be screenshotted and shared.
- Do not put private family details, youth names, personal phone numbers, home addresses, medical information, payment details, or links to private forms in the public sheet (see [Sheet content rules](#sheet-content-rules)).

### 3. Accessible iframe

- The iframe has a descriptive title: `Troop 122 calendar of events (Google Sheets)`.
- It is keyboard reachable in normal document order. A keyboard user can Tab into the sheet and must not become trapped; they can Tab out, and the direct link is an alternative.
- The frame has a solid background (White) and visible border so its bounds are clear.
- Do not wrap the iframe in a link. It contains its own interactive content.
- Do not rely on the iframe’s contents to provide meeting time or contact information; those remain outside the embed in accessible HTML.

### 4. Size and layout

- Frame width: 100% of the content column, up to 1200 px.
- Iframe height: Small 460 px; Medium 640 px; Large/Wide `clamp(680px, 78vh, 900px)`.
- Reserve the frame height before the iframe loads to prevent layout shift.
- Inside the iframe, the sheet should fit the width without requiring horizontal scrolling for the core date/event columns. This is primarily an authoring responsibility (see [Sheet presentation standards](#sheet-presentation-standards)).
- Do not apply CSS transforms to scale the iframe down; they blur text and break keyboard coordinates. Use the embed view’s native scaling.

### 5. Toolbar and external link

- Toolbar title: current sheet title, content-managed. Observed at design time: “2027 Troop 122 Calendar of Events.”
- Toolbar action: “Open in Google Sheets” with an external-link icon, opens in a new tab, and has the accessible suffix “(opens in a new tab).”
- The external link points to the supplied Google Sheets link. If the sheet is replaced, update this link.
- Use safe new-tab handling so the opened page cannot control the troop site.
- The direct link must also appear in the helper beneath the embed, so it remains visible if the toolbar scrolls off or collapses on mobile.

### 6. Loading and fallback

- Reserve space and use a neutral Paper 50 background with small text “Loading calendar…” inside the frame until the iframe is ready.
- The direct link is present and usable before/while the iframe loads.
- No dynamic “iframe failed” detection is required; the always-visible helper covers slow loads, blocked frames, script failures, and user preference.
- If JavaScript is disabled, the iframe and links must still be present and work as ordinary HTML.
- Do not show a spinner as the only fallback, and do not hide the direct link behind a “troubleshooting” disclosure.

### 7. Privacy and third-party requests

- Loading the iframe makes a request to Google and may set third-party cookies or receive standard request data according to Google’s policies. This is the only planned third-party embed on the site.
- Lazy-load the embed when it approaches the viewport if this can be done without breaking Google Sheets functionality. This avoids a Google request for visitors who never scroll to the calendar.
- Do not add additional Google scripts, maps, fonts, or tracking pixels elsewhere on the page to support the embed.
- Clearly label the external Google Sheets action; visitors should know when they are leaving the troop site.
- If the troop later adopts a privacy notice, disclose the Google Sheets embed and the Google Maps directions links in plain language.

---

## Sheet presentation standards

The quality of the embedded experience depends mostly on the sheet itself. The calendar owner should apply these standards with the website’s layout in mind.

### Structure

- One event per row, with consistent columns. Recommended columns: **Date**, **Day**, **Event / Activity**, **Details / Notes**, **Location** (only if public), and optionally **Departure / Return** if relevant and safe to publish.
- A single header row, clearly labeled and frozen when scrolling.
- Dates are real date values formatted consistently (for example, `Tue, Jan 12, 2027` or `Jan 12, 2027`), not text like “next Tuesday.” If date ranges are used, show a clear start and end.
- No merged cells in the data area; merged cells break screen readers, sorting, and mobile fit.
- No blank columns between data columns; no decorative blank rows between every event.
- Sort chronologically or group by month with consistent month headings. Do not mix monthly notes and individual events in a way that breaks the column model.
- Keep rows concise. Put long trip details in one short cell or link to a separate public document rather than letting a single row become very tall.

### Readability

- Use a clean sans-serif at a readable size (Google Sheets defaults around 10 pt are often too small in an embed; 12–14 pt is better for a public schedule).
- Use dark text on white or near-white cells. Avoid low-contrast pastels, white text on yellow, or color as the only signal.
- Highlighting is optional and should be limited: header row Spruce/paper colors or a light neutral tint; no neon event categories.
- Avoid heavy gridlines or too many fill colors.
- Do not use images of text, screenshots of schedules, or text boxes for dates and events. Use real cells so assistive technology and zoom can handle them.
- Avoid excessive width. If many columns are needed, consider which ones visitors actually need in the public view; move secondary details to a linked document or a shorter notes column.

### Accessibility

- Header row text is real, bold, and frozen.
- No information is conveyed only by color.
- No blinking, scrolling, or changing content inside the sheet.
- Dates are written unambiguously (avoid `1/2` alone without year/format guidance).
- Links have descriptive text (“Packing list”) rather than “click here.”
- Test the sheet with a screen reader and at 200% zoom before launch. If Google Sheets’ embed remains difficult to navigate, the external link is the accessible alternative and the site does not claim full conformance for third-party content.

### Sheet content rules

| Include (if accurate and public) | Do not include |
|---|---|
| Event names and dates already intended for all families | Youth full names, rosters, or contact details |
| Public meeting/church location and public park/camp names approved for release | Private home addresses, gate codes, or detailed camp security information |
| Departure/return times appropriate for all readers | Medical information, dietary details, or individual accommodations |
| Links to public permission forms or packing lists hosted appropriately | Payment confirmations, bank details, or personal account information |
| Short notes such as “Class A uniform” or “Bring water” after approval | Confidential adult contact numbers or family phone trees |
| Public Google Maps links if desired | Edit links, private invite links, or draft rows |

The sheet is a public webpage by extension. If an event detail should not be public, do not put it in this sheet. Use normal troop communication channels for private logistics.

---

## Page copy and labels

The exact copy is in [the copy deck](05-content-and-copy.md#calendar-page-copy). Key labels:

- Eyebrow: “Plan ahead.”
- H1: “Troop calendar.”
- Deck: “The latest Troop 122 schedule lives in a Google Sheet. View it below, or open the full calendar in Google Sheets.”
- Mobile callout: “On a phone, the full sheet is easier to read in Google Sheets.” Button: “Open the full calendar.”
- Embed toolbar link: “Open in Google Sheets.”
- Iframe title: “Troop 122 calendar of events (Google Sheets).”
- Always-visible helper: “Calendar not showing? Open it directly in Google Sheets.”
- Meeting reminder: “Tuesdays · 6:45–8:30 PM” / “North Creek Presbyterian Church, Bothell, WA” / “See Contact & Join.”

### Copy that is deliberately not used

- “Updated weekly” or “last updated today” — no cadence is established.
- “Stay tuned for upcoming events” — the sheet already has the events, if any.
- A duplicated list of outings — would go stale.
- “Click here to view the calendar” — use specific link text.
- “Download the calendar” or “Add to your calendar” — no export feature is designed in v1, and the `.xlsx` file is not a calendar feed.
- “Subscribe for updates” — no subscriptions are offered.

---

## Maintenance and ownership

### Roles

| Role | Responsibility |
|---|---|
| Calendar owner | Troop-designated adult who edits the Google Sheet |
| Web maintainer | Updates the embed source, external link, or displayed title when the sheet file changes |
| Reviewer | Checks public sheet content for privacy and accuracy before major events |

### Access

- At least two responsible adult leaders should have edit access to avoid a single point of failure; all with edit access use strong account security.
- Everyone else with the link is a viewer. No “anyone with link can edit” sharing.
- Do not put shared passwords in the sheet or on the website.
- If a calendar owner leaves the role, transfer ownership and review sharing settings promptly.

### Review cadence

- **Monthly:** calendar owner reviews upcoming events, removes past items if the sheet becomes cluttered, and checks broken links.
- **Before each outing:** confirm public details, meeting times, and whether any location must be withheld.
- **Before each school year / after the Annual Planning Conference:** review the sheet for the next year’s dates and public wording.
- **Annually at year rollover:** update the sheet title and the displayed toolbar title. If a new file is created, update the embed source and external link.
- **At least quarterly:** web maintainer checks that the embed still loads, the direct link still opens, and the displayed title matches the sheet.
- **When the sheet is replaced:** test desktop and mobile; verify the new embed is view-only and does not prompt for access.

### Year rollover

The sheet observed at design time is titled for **2027**. The site should keep working through the transition:

1. The H1, deck, helper copy, metadata, and page title avoid the year, so only the sheet title and destination link need attention.
2. If the same file is updated and renamed, change the toolbar title; the embed and link may stay the same.
3. If a new file is created for the next year, update three things together: the embed URL, the external link, and the toolbar title.
4. The Home page does not reference the sheet year.
5. Add the rollover check to the annual review calendar.

---

## Pre-launch verification

These checks are required before the Calendar page ships.

- [ ] Open the supplied link in a private/incognito browser window with no Google account signed in. It must show the calendar, not request access.
- [ ] Confirm sharing is view-only for anyone with the link.
- [ ] Generate or confirm the embed-safe URL; verify it renders the calendar without edit menus, sign-in prompts, or an error page.
- [ ] Confirm the embed does not show a “request access” screen or publish an editable link.
- [ ] Confirm the iframe title is present and the frame is keyboard reachable.
- [ ] Confirm the toolbar “Open in Google Sheets” link opens the correct sheet in a new tab and has a safe new-tab relationship.
- [ ] Confirm the always-visible helper link and the mobile “Open the full calendar” button point to the same correct destination.
- [ ] Verify the displayed sheet title matches the current sheet title (observed: “2027 Troop 122 Calendar of Events”).
- [ ] Review every visible cell for private or youth-identifying information; remove anything that should not be public.
- [ ] Test at 320 px, 390 px, 768 px, 1024 px, and 1440 px widths.
- [ ] Test with keyboard only: reach the iframe, enter and exit it, and use every external link.
- [ ] Test on a slow connection / throttled network; verify there is no layout jump and the direct link is immediately usable.
- [ ] Test with JavaScript disabled; iframe and links still render.
- [ ] Confirm the sheet is usable at 200% zoom and with a screen reader; record any limitations and rely on the direct link as the accessible alternative.
- [ ] Confirm the page does not require third-party cookies for any function beyond the embed itself.

---

## Failure scenarios and responses

| Scenario | What the visitor sees | What the troop should do |
|---|---|---|
| Sheet temporarily unavailable | Empty/reserved frame or Google error inside frame; direct links still visible | Check Google service status; verify permissions; no website deployment needed unless the link changed |
| Embed URL stops working after a Google change | Same as above | Regenerate the embed URL; update the page; keep the same sheet if possible |
| Sheet set to private by mistake | Access prompt or error inside embed; external link asks for access | Restore “Anyone with link → viewer”; verify in incognito |
| Sheet replaced with a new year | Old data may remain if embed URL/title not updated | Update embed URL, external link, displayed title; verify |
| Sensitive data accidentally added to sheet | Could appear publicly immediately | Remove it immediately; review who has edit access; notify the web maintainer and troop leadership |
| Embed is slow | Page header, direct link, callout, and reminder are still usable | Consider lazy-loading if not already used; sheet owner reduces unnecessary tabs/rows/formatting |
| Mobile sheet is difficult to use | Mobile callout and direct link come first | Keep direct link prominent; simplify sheet columns |

---

## Open questions for the troop

1. Who owns and edits the calendar file after launch, and who is the backup?
2. Is the currently shared file intentionally view-only for the public, and are embedding/publishing permissions enabled?
3. Should the public file be a native Google Sheet instead of an uploaded `.xlsx`, if the latter proves unreliable in an embed?
4. Is the title “2027 Troop 122 Calendar of Events” intended for the 2027 calendar year, a school year, or another period? When will it roll over?
5. Does the sheet currently contain any youth names, family contact details, private locations, or notes that should be removed before public embedding?
6. Are the recommended six columns sufficient, or does the existing sheet use a different structure that should be preserved?
7. Should the external link open the sheet in the same tab or a new tab? The design specifies a new tab with an accessible notice.

These questions also appear in [document 12](12-open-questions-and-launch-checklist.md).
