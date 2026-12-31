import { SITE_URL, site } from '../content/site';
import { photoSrcSet, HERO_SIZES } from './photos';
import { getPhotoById, getPublishedPhotos } from '../content/photos';

export interface PageMeta {
  key: 'home' | 'photos' | 'calendar' | 'history' | 'join' | 'notFound';
  title: string;
  description: string;
  path: string | null;
  canonical: string | null;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  image: string;
  imageAlt: string;
}

const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;
const OG_IMAGE_ALT = 'Scouts roast marshmallows over a bright campfire at night.';

const META: Record<PageMeta['key'], Omit<PageMeta, 'image' | 'imageAlt'>> = {
  home: {
    key: 'home',
    title: 'Troop 122 | Scouts BSA in Mill Creek, WA',
    description:
      'Scouts BSA Troop 122 in Mill Creek, WA builds leadership, character, and outdoor skills through weekly meetings, monthly outings, and annual adventures.',
    path: '/',
    canonical: `${SITE_URL}/`,
    ogTitle: 'Troop 122 | Scouts lead the adventure.',
    ogDescription:
      'Scouts BSA Troop 122 in Mill Creek, WA. Leadership, character, teamwork, and a love for the outdoors since 2001.',
  },
  photos: {
    key: 'photos',
    title: 'Photos | Troop 122',
    description:
      'See photos of Troop 122 in action: troop meetings, campouts, service, and the moments in between.',
    path: '/photos/',
    canonical: `${SITE_URL}/photos/`,
  },
  calendar: {
    key: 'calendar',
    title: 'Calendar | Troop 122',
    description:
      'Check the Troop 122 calendar of events for meeting and outing details. View the troop’s schedule in its embedded Google Sheet.',
    path: '/calendar/',
    canonical: `${SITE_URL}/calendar/`,
  },
  history: {
    key: 'history',
    title: 'History | Troop 122',
    description:
      'Troop 122’s history page is being prepared. Check back for milestones, memories, and photos from our Scouting story.',
    path: '/history/',
    canonical: `${SITE_URL}/history/`,
    robots: 'noindex, follow',
  },
  join: {
    key: 'join',
    title: 'Visit or Join | Troop 122',
    description:
      `Visit Scouts BSA Troop 122 in Bothell, WA. We meet ${site.meeting.day}, ${site.meeting.time} at ${site.meeting.church}. Trial visits are encouraged.`,
    path: '/join/',
    canonical: `${SITE_URL}/join/`,
  },
  notFound: {
    key: 'notFound',
    title: 'Page not found | Troop 122',
    description:
      'The page you’re looking for isn’t here. Explore the Troop 122 website to find our photos, calendar, or contact information.',
    path: null,
    canonical: null,
    robots: 'noindex',
  },
};

function withImage(base: Omit<PageMeta, 'image' | 'imageAlt'>): PageMeta {
  return { ...base, image: OG_IMAGE, imageAlt: OG_IMAGE_ALT };
}

export function metaForPath(pathname: string): PageMeta {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/':
      return withImage(META.home);
    case '/photos':
      return withImage(META.photos);
    case '/calendar':
      return withImage(META.calendar);
    case '/history':
      return withImage(META.history);
    case '/join':
      return withImage(META.join);
    default:
      return withImage(META.notFound);
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Server-side head markup for a prerendered page. */
export function headHtml(meta: PageMeta): string {
  const tags: string[] = [];
  const title = meta.ogTitle ?? meta.title;
  const description = meta.description;
  tags.push(`<title>${escapeHtml(meta.title)}</title>`);
  tags.push(`<meta name="description" content="${escapeHtml(description)}" />`);
  if (meta.robots) {
    tags.push(`<meta name="robots" content="${escapeHtml(meta.robots)}" />`);
  }
  if (meta.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`);
  }
  tags.push(`<meta property="og:type" content="website" />`);
  tags.push(`<meta property="og:site_name" content="Troop 122" />`);
  tags.push(`<meta property="og:locale" content="en_US" />`);
  tags.push(`<meta property="og:title" content="${escapeHtml(title)}" />`);
  tags.push(
    `<meta property="og:description" content="${escapeHtml(
      meta.ogDescription ?? description,
    )}" />`,
  );
  if (meta.canonical) {
    tags.push(`<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`);
  }
  tags.push(`<meta property="og:image" content="${escapeHtml(meta.image)}" />`);
  tags.push(
    `<meta property="og:image:alt" content="${escapeHtml(meta.imageAlt)}" />`,
  );
  tags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  tags.push(`<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  tags.push(
    `<meta name="twitter:description" content="${escapeHtml(
      meta.ogDescription ?? description,
    )}" />`,
  );
  tags.push(`<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`);
  tags.push(
    `<meta name="twitter:image:alt" content="${escapeHtml(meta.imageAlt)}" />`,
  );

  if (meta.key === 'home') {
    const hero = getPhotoById('82120707280');
    if (hero && getPublishedPhotos().some((photo) => photo.id === hero.id)) {
      tags.push(
        `<link rel="preload" as="image" type="image/webp" imagesrcset="${escapeHtml(
          photoSrcSet(hero, 'webp'),
        )}" imagesizes="${escapeHtml(HERO_SIZES)}" />`,
      );
    }
  }
  return tags.join('\n    ');
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/** Client-side metadata update after in-app navigation. */
export function applyMeta(meta: PageMeta): void {
  document.title = meta.title;

  upsertMeta('name', 'description', meta.description);

  const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (meta.robots) {
    upsertMeta('name', 'robots', meta.robots);
  } else if (robots) {
    robots.remove();
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (meta.canonical) {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', meta.canonical);
  } else if (canonical) {
    canonical.remove();
  }

  const title = meta.ogTitle ?? meta.title;
  const description = meta.ogDescription ?? meta.description;
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', meta.image);
  upsertMeta('property', 'og:image:alt', meta.imageAlt);
  if (meta.canonical) upsertMeta('property', 'og:url', meta.canonical);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', meta.image);
  upsertMeta('name', 'twitter:image:alt', meta.imageAlt);
}

/** Head metadata links used by the sitemap generator. */
export const SITEMAP_ROUTES = ['/', '/photos/', '/calendar/', '/join/'];
