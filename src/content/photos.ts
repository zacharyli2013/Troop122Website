/**
 * Authoritative photo content for the Troop 122 website.
 *
 * Source: design/07-photo-inventory.md. Stable IDs are the numeric suffixes of
 * the supplied file names. Alt text is the draft text from the inventory.
 *
 * Review status:
 *  - "published": included in the public gallery, Home previews, and counts.
 *  - "hold":      excluded from the public site pending troop review.
 *
 * The five held photos are the design's documented P0 fallback: images with a
 * visible youth name or apparent roster data are NOT published until a
 * designated troop reviewer clears them. Once cleared, change the record's
 * status to "published" and run the build; counts update automatically.
 */

export type AlbumSlug =
  | 'troop-meetings'
  | 'rifle-campout'
  | 'turkey-shoot'
  | 'cope-fmsc'
  | 'oa-2026-fall-induction';

export type PhotoStatus = 'published' | 'hold';

export interface Album {
  slug: AlbumSlug;
  label: string;
  /** Exact supplied folder name, used to locate the source image. */
  folder: string;
  /** Draft one-line description from the copy deck (D status). */
  description: string;
}

export interface Photo {
  /** Numeric suffix of the supplied filename (stable key). */
  id: string;
  album: AlbumSlug;
  /** Curated gallery order within the album (1-based). */
  order: number;
  alt: string;
  /** Source dimensions, used for aspect ratio and layout reservation. */
  width: number;
  height: number;
  status: PhotoStatus;
  /** Internal review flags. Never rendered on the public site. */
  flags: string[];
  /** Optional approved caption. None supplied in v1. */
  caption?: string;
  /** Optional approved credit. None supplied in v1. */
  credit?: string;
}

export const ALBUMS: Album[] = [
  {
    slug: 'troop-meetings',
    label: 'Troop Meetings',
    folder: 'Troop 122-Troop Meetings',
    description: 'Flag ceremonies, hands-on demonstrations, and Scouts learning together.',
  },
  {
    slug: 'rifle-campout',
    label: 'Rifle Campout',
    folder: 'Troop 122-Rifle Campout',
    description: 'Camp cooking, campfire time, and a weekend at the range.',
  },
  {
    slug: 'turkey-shoot',
    label: 'Turkey Shoot',
    folder: 'Troop 122-Turkey Shoot',
    description: 'Troop 122 takes part in an outdoor target-shooting event.',
  },
  {
    slug: 'cope-fmsc',
    label: 'COPE & FMSC',
    folder: 'Troop 122-COPE - FMSC sept 26',
    description: 'Scouts take on the COPE challenge course.',
  },
  {
    slug: 'oa-2026-fall-induction',
    label: 'OA 2026 Fall Induction',
    folder: 'Troop 122-OA 2026 Fall Induction',
    description: 'Moments from the 2026 OA Fall Induction.',
  },
];

const LANDSCAPE = { width: 1280, height: 960 };
const PORTRAIT = { width: 961, height: 1280 };
const PORTRAIT_960 = { width: 960, height: 1280 };
const WIDE = { width: 1279, height: 853 };

export const ALL_PHOTOS: Photo[] = [
  // ---------------------------------------------------------------------------
  // Troop Meetings — 11 supplied photos, 8 published
  // ---------------------------------------------------------------------------
  {
    id: '81756502423',
    album: 'troop-meetings',
    order: 1,
    alt: 'Scouts in uniform gather in a circle around the American and troop flags at a troop meeting.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-about', 'native-resolution-check'],
  },
  {
    id: '81756502417',
    album: 'troop-meetings',
    order: 2,
    alt: 'An adult in uniform demonstrates rifle-cleaning materials to a circle of Scouts gathered around a table.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['firearm-cleaning-review'],
  },
  {
    id: '81756502418',
    album: 'troop-meetings',
    order: 3,
    alt: 'An adult in uniform holds up a cleaning rod while Scouts gathered in a circle watch during a meeting.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['firearm-cleaning-review'],
  },
  {
    id: '82457346013',
    album: 'troop-meetings',
    order: 4,
    alt: 'A Scout addresses the troop from the front of a meeting room while the others stand in a line.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-scout-led'],
  },
  {
    id: '82457346015',
    album: 'troop-meetings',
    order: 5,
    alt: 'A group of Scouts gathers at the front of the meeting room during an activity.',
    ...LANDSCAPE,
    status: 'published',
    flags: [],
  },
  {
    id: '81756502424',
    album: 'troop-meetings',
    order: 6,
    alt: 'Scouts stand in a wide circle facing the front of the meeting room, where flags and a projection screen are visible.',
    ...LANDSCAPE,
    status: 'hold',
    flags: ['review-hold', 'projected-adult-name'],
  },
  {
    id: '81756502422',
    album: 'troop-meetings',
    order: 7,
    alt: 'Scouts and adults sit around tables during a troop meeting while an adult speaks at the front.',
    ...LANDSCAPE,
    status: 'hold',
    flags: ['privacy-hold', 'table-tent-names'],
  },
  {
    id: '81756502421',
    album: 'troop-meetings',
    order: 8,
    alt: 'An adult bends forward to check a Scout’s climbing harness while other Scouts watch.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-tile-5'],
  },
  {
    id: '81756502420',
    album: 'troop-meetings',
    order: 9,
    alt: 'Two Scouts in uniform wear blue climbing helmets and harnesses and pose together during a troop meeting.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-tile-1', 'background-detail-check'],
  },
  {
    id: '81756502419',
    album: 'troop-meetings',
    order: 10,
    alt: 'Two Scouts face each other with hands raised in front of a projected Troop 122 graphic during a meeting.',
    ...PORTRAIT_960,
    status: 'published',
    flags: [],
  },
  {
    id: '81756502426',
    album: 'troop-meetings',
    order: 11,
    alt: 'Scouts and adults work with laptops, papers, and a projected spreadsheet around a dining-room table.',
    ...PORTRAIT_960,
    status: 'hold',
    flags: ['privacy-hold', 'projected-spreadsheet-data'],
  },

  // ---------------------------------------------------------------------------
  // Rifle Campout — 20 supplied photos, 18 published
  // ---------------------------------------------------------------------------
  {
    id: '82101109073',
    album: 'rifle-campout',
    order: 1,
    alt: 'A group gathers around a campfire at night, with a lit tent behind them.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-tile-2'],
  },
  {
    id: '82120707280',
    album: 'rifle-campout',
    order: 2,
    alt: 'Scouts roast marshmallows over a bright campfire at night.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-hero', 'social-preview'],
  },
  {
    id: '82112599691',
    album: 'rifle-campout',
    order: 3,
    alt: 'Scouts and adults walk along a gravel lane past a red troop flag at a wooded camp.',
    ...PORTRAIT,
    status: 'published',
    flags: [],
  },
  {
    id: '82120541153',
    album: 'rifle-campout',
    order: 4,
    alt: 'A small pizza topped with pepperoni and cheese sits on parchment in a camp Dutch oven.',
    ...LANDSCAPE,
    status: 'published',
    flags: [],
  },
  {
    id: '82120541154',
    album: 'rifle-campout',
    order: 5,
    alt: 'Scouts stand in silhouette facing three lit flagpoles at night.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['background-detail-check'],
  },
  {
    id: '82101107057',
    album: 'rifle-campout',
    order: 6,
    alt: 'Scouts and adults stand around a campfire at a dark campsite.',
    ...LANDSCAPE,
    status: 'published',
    flags: [],
  },
  {
    id: '82101107058',
    album: 'rifle-campout',
    order: 7,
    alt: 'Scouts sit beside a fire ring at night, one holding a mug.',
    ...LANDSCAPE,
    status: 'published',
    flags: [],
  },
  {
    id: '82112880360',
    album: 'rifle-campout',
    order: 8,
    alt: 'A group of Scouts sits beneath a wooden trail shelter while an adult in an orange vest stands nearby.',
    ...PORTRAIT,
    status: 'published',
    flags: ['range-context-review', 'background-detail-check'],
  },
  {
    id: '82112880345',
    album: 'rifle-campout',
    order: 9,
    alt: 'A Scout aims a rifle from a covered outdoor shooting bench.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82112880356',
    album: 'rifle-campout',
    order: 10,
    alt: 'Scouts aim rifles from adjacent benches at a covered outdoor range.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82112880351',
    album: 'rifle-campout',
    order: 11,
    alt: 'A Scout in uniform takes aim with a rifle at an outdoor shooting range.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82112880354',
    album: 'rifle-campout',
    order: 12,
    alt: 'A Scout wearing ear protection aims a scoped rifle from a covered shooting bench.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82112880359',
    album: 'rifle-campout',
    order: 13,
    alt: 'A Scout in a dark hoodie aims a scoped rifle while other Scouts shoot from nearby benches at a covered range.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82116519598',
    album: 'rifle-campout',
    order: 14,
    alt: 'Two Scouts stand on opposite sides of a shooting bench with a scoped rifle between them.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review', 'label-check'],
  },
  {
    id: '82116519600',
    album: 'rifle-campout',
    order: 15,
    alt: 'Two Scouts stand at a shooting bench with a scoped rifle resting on the table between them.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review', 'vehicle-plate-check'],
  },
  {
    id: '82116519602',
    album: 'rifle-campout',
    order: 16,
    alt: 'A Scout holds a cleaning rod beside a scoped rifle on a shooting bench while another Scout watches.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review', 'label-check'],
  },
  {
    id: '82116519603',
    album: 'rifle-campout',
    order: 17,
    alt: 'Two Scouts clean a scoped rifle at a shooting bench.',
    ...PORTRAIT,
    status: 'published',
    flags: ['firearm-review', 'label-check'],
  },
  {
    id: '82116519605',
    album: 'rifle-campout',
    order: 18,
    alt: 'A group of Scouts talks beside a pile of split firewood near a wooden shelter.',
    ...PORTRAIT,
    status: 'hold',
    flags: ['privacy-hold', 'visible-name-on-hoodie'],
  },
  {
    id: '82116523164',
    album: 'rifle-campout',
    order: 19,
    alt: 'Scouts and adults gather around shooting benches beneath a covered range pavilion.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['range-context-review', 'background-detail-check'],
  },
  {
    id: '82116523210',
    album: 'rifle-campout',
    order: 20,
    alt: 'Two Scouts sit at separate shooting benches beneath a covered pavilion, one aiming a rifle toward targets.',
    ...LANDSCAPE,
    status: 'hold',
    flags: ['privacy-hold', 'visible-name-on-hoodie', 'firearm-review'],
  },

  // ---------------------------------------------------------------------------
  // Turkey Shoot — 4 supplied photos, all published under firearm review
  // ---------------------------------------------------------------------------
  {
    id: '82379016922',
    album: 'turkey-shoot',
    order: 1,
    alt: 'A group poses with shotguns at an outdoor shooting event.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['firearm-review', 'background-participants-check'],
  },
  {
    id: '82499530925',
    album: 'turkey-shoot',
    order: 2,
    alt: 'Two Scouts wearing hearing protection aim shotguns from a shooting station as an adult watches from the left.',
    ...WIDE,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82499530932',
    album: 'turkey-shoot',
    order: 3,
    alt: 'A Scout wearing ear protection aims a shotgun at an outdoor shooting station.',
    ...WIDE,
    status: 'published',
    flags: ['firearm-review'],
  },
  {
    id: '82499530934',
    album: 'turkey-shoot',
    order: 4,
    alt: 'A Scout aims a shotgun at an outdoor shooting station while an adult instructor stands behind and another Scout waits at left.',
    ...WIDE,
    status: 'published',
    flags: ['firearm-review'],
  },

  // ---------------------------------------------------------------------------
  // COPE & FMSC — 1 supplied photo
  // ---------------------------------------------------------------------------
  {
    id: '80853818458',
    album: 'cope-fmsc',
    order: 1,
    alt: 'Scouts and adults stand on a grassy field facing tall wooden COPE challenge structures.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-tile-3'],
  },

  // ---------------------------------------------------------------------------
  // OA 2026 Fall Induction — 2 supplied photos
  // ---------------------------------------------------------------------------
  {
    id: '81384829084',
    album: 'oa-2026-fall-induction',
    order: 1,
    alt: 'Three Scouts in uniform make playful faces while riding in a car.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['native-resolution-check'],
  },
  {
    id: '81384829085',
    album: 'oa-2026-fall-induction',
    order: 2,
    alt: 'Three Scouts pose at night in front of a large wooden backdrop painted with a sun design.',
    ...LANDSCAPE,
    status: 'published',
    flags: ['home-tile-4'],
  },
];

export function getAlbum(slug: string | null | undefined): Album | undefined {
  return ALBUMS.find((album) => album.slug === slug);
}

/** Photos that are allowed to appear on the public site, in site order. */
export function getPublishedPhotos(): Photo[] {
  return ALBUMS.flatMap((album) =>
    ALL_PHOTOS.filter(
      (photo) => photo.album === album.slug && photo.status === 'published',
    ).sort((a, b) => a.order - b.order),
  );
}

/** Published photos for one album, in curated order. */
export function getPublishedPhotosForAlbum(slug: AlbumSlug): Photo[] {
  return getPublishedPhotos().filter((photo) => photo.album === slug);
}

/**
 * The default "All photos" gallery is one mixed sequence: it takes the first
 * published photo from each album, then the second from each, and so on.
 * Keeping the interleave deterministic means the gallery order, lightbox
 * "x of y" counters, and shared ?photo= links always refer to the same image.
 */
export function getMixedPhotoSequence(): Photo[] {
  const queues = ALBUMS.map((album) => getPublishedPhotosForAlbum(album.slug));
  const mixed: Photo[] = [];
  let round = 0;
  let added = true;
  while (added) {
    added = false;
    for (const queue of queues) {
      if (round < queue.length) {
        mixed.push(queue[round]);
        added = true;
      }
    }
    round += 1;
  }
  return mixed;
}

/** Album records annotated with the count of published photos. */
export function getAlbumsWithCounts(): Array<Album & { count: number }> {
  return ALBUMS.map((album) => ({
    ...album,
    count: getPublishedPhotosForAlbum(album.slug).length,
  }));
}

export function getPhotoById(id: string): Photo | undefined {
  return ALL_PHOTOS.find((photo) => photo.id === id);
}
