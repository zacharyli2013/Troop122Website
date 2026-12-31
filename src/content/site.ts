/**
 * Single source of truth for facts that appear in more than one place.
 * Values come from Info.txt and the design copy deck (05-content-and-copy.md).
 */

/**
 * Canonical site base URL without a trailing slash. Defaults to the intended
 * production domain; the GitHub Pages workflow overrides it with
 * VITE_SITE_URL=https://zacharyli2013.github.io/Troop122Website.
 */
export const SITE_URL =
  typeof __SITE_URL__ !== 'undefined' ? __SITE_URL__.replace(/\/+$/, '') : 'https://troop122.org';

export const site = {
  name: 'Troop 122',
  orgLine: 'Scouts BSA Troop 122 · Mill Creek, Washington',
  affiliation: 'Boy Scouts of America, Mount Baker Council',
  tagline: 'Scouts lead the adventure.',
  founded: 2001,
  city: 'Mill Creek, Washington',
  meeting: {
    day: 'Tuesdays',
    time: '6:45–8:30 PM',
    when: 'Tuesdays · 6:45–8:30 PM',
    church: 'North Creek Presbyterian Church',
    addressLine1: '621 164th Street SE',
    addressLine2: 'Bothell, WA 98012',
    cityShort: 'Bothell, WA',
    full: '621 164th Street SE, Bothell, WA 98012',
  },
  contact: {
    name: 'Seshagiri Duvvuri',
    phoneDisplay: '(541) 760-1347',
    phoneHref: 'tel:+15417601347',
    phoneAria: 'Call Seshagiri Duvvuri at (541) 760-1347',
    email: 'neelima.sesha@gmail.com',
    emailSubject: 'Troop 122 visit inquiry',
    emailHref: 'mailto:neelima.sesha@gmail.com?subject=Troop%20122%20visit%20inquiry',
    emailAria: 'Email Seshagiri Duvvuri at neelima.sesha@gmail.com',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'North Creek Presbyterian Church, 621 164th Street SE, Bothell, WA 98012',
    ),
  calendar: {
    // The supplied sheet stays the source of truth. These three values are the
    // only things to change when the sheet is replaced or renamed.
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp/edit?usp=sharing&ouid=118140848370685013769&rtpof=true&sd=true',
    // This .xlsx opened in Google Sheets still shows the Sheets menu/sign-in
    // chrome when embedded via widget=true. Google Drive's preview URL is the
    // clean, read-only embed for the same file and reflects saved edits.
    embedUrl:
      'https://drive.google.com/file/d/1Holeepuzx5IoRfWOh6M9Nq5U4wsEHWlp/preview',
    title: '2027 Troop 122 Calendar of Events',
    iframeTitle: 'Troop 122 calendar of events (Google Sheets)',
  },
} as const;

export type NavItem = {
  label: string;
  to: string;
  /** Route prefixes that should mark this item as the current page. */
  match: string[];
  cta?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', match: ['/'] },
  { label: 'Photos', to: '/photos/', match: ['/photos'] },
  { label: 'Calendar', to: '/calendar/', match: ['/calendar'] },
  { label: 'History', to: '/history/', match: ['/history'] },
  { label: 'Contact & Join', to: '/join/', match: ['/join'], cta: true },
];

export const CTA = {
  visit: 'Plan a visit',
  photos: 'Explore photos',
  gallery: 'Browse the photo gallery',
  directions: 'Directions',
  directionsLong: 'Get directions',
  calendarOpen: 'Open in Google Sheets',
  calendarOpenFull: 'Open the full calendar',
} as const;
