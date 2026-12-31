/**
 * Builds every public image asset from the supplied originals.
 *
 *   - Responsive WebP + JPEG derivatives for published photos (480/960/max).
 *   - EXIF/GPS and all other metadata are stripped (sharp strips by default).
 *   - No upscaling beyond the source width.
 *   - Held photos (privacy review) are never copied into the public folder.
 *   - Social preview (1200 x 630 JPEG) from the approved campfire photo.
 *   - Favicons / app icons built from the supplied BSA emblem.
 *
 * Run with: node scripts/prepare-images.mjs
 * Node 22.6+ (type stripping) is required to import the TypeScript content file.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_PHOTOS, ALBUMS } from '../src/content/photos.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(root, 'Troop 122 Photos');
const outRoot = path.join(root, 'public', 'images');
const photosOut = path.join(outRoot, 'photos');
const bsaLogoSource = path.join(outRoot, 'bsa-logo.png');

const albumBySlug = new Map(ALBUMS.map((album) => [album.slug, album]));

function widthsFor(photo) {
  if (photo.width >= 1280) return [480, 960, 1280];
  // The 961px-wide portraits only need the 960 derivative (no near-duplicate).
  if (photo.width > 1200) return [480, 960, photo.width];
  return [480, 960];
}

function sourcePathFor(photo) {
  const album = albumBySlug.get(photo.album);
  const folder = album.folder;
  return path.join(sourceRoot, folder, folder, `${folder}-${photo.id}.jpg`);
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function buildPhotoDerivatives() {
  // Start clean so a newly-held photo cannot leave derivatives behind.
  fs.rmSync(photosOut, { recursive: true, force: true });
  ensureDir(photosOut);

  const published = ALL_PHOTOS.filter((photo) => photo.status === 'published');
  const held = ALL_PHOTOS.length - published.length;
  let files = 0;
  let bytes = 0;
  const overBudget = [];

  for (const photo of published) {
    const source = sourcePathFor(photo);
    if (!fs.existsSync(source)) {
      throw new Error(`Missing source photo: ${source}`);
    }
    const meta = await sharp(source).metadata();
    // Orientation-corrected dimensions should match the content record.
    const oriented = await sharp(source).rotate().metadata();
    if (oriented.width !== photo.width || oriented.height !== photo.height) {
      console.warn(
        `[images] Dimension mismatch for ${photo.id}: record ${photo.width}x${photo.height}, file ${oriented.width}x${oriented.height}`,
      );
    }
    if (photo.status !== 'published') continue;

    for (const width of widthsFor(photo)) {
      const targetWidth = Math.min(width, meta.width ?? width);
      const base = sharp(source).rotate().resize({ width: targetWidth, withoutEnlargement: true });

      const webpPath = path.join(
        photosOut,
        `troop122-${photo.album}-${photo.id}-${width}.webp`,
      );
      await base.clone().webp({ quality: 80, effort: 4 }).toFile(webpPath);

      const jpgPath = path.join(
        photosOut,
        `troop122-${photo.album}-${photo.id}-${width}.jpg`,
      );
      await base.clone().jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(jpgPath);

      for (const file of [webpPath, jpgPath]) {
        const size = fs.statSync(file).size;
        files += 1;
        bytes += size;
        if (size > 500 * 1024) {
          overBudget.push(`${path.basename(file)} (${Math.round(size / 1024)} KB)`);
        }
      }
    }
  }

  console.log(
    `[images] ${published.length} published photos (${held} held, not published), ${files} files, ${(bytes / 1024 / 1024).toFixed(2)} MB`,
  );
  if (overBudget.length) {
    console.warn('[images] Files over 500 KB target:', overBudget.join(', '));
  }
  return { published: published.length, held };
}

async function buildSocialImage() {
  ensureDir(outRoot);
  const hero = ALL_PHOTOS.find((photo) => photo.id === '82120707280');
  const source = sourcePathFor(hero);
  const out = path.join(outRoot, 'og-image.jpg');
  await sharp(source)
    .rotate()
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(out);
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(`[images] og-image.jpg ${kb} KB`);
}

async function squareLogoIcon(size) {
  const padding = Math.max(1, Math.round(size * 0.08));
  const inner = size - padding * 2;
  const logo = await sharp(bsaLogoSource)
    .resize({ width: inner, height: inner, fit: 'inside' })
    .png()
    .toBuffer();
  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([{ input: logo, gravity: 'centre' }])
    .png()
    .toBuffer();
}

async function buildIcons() {
  ensureDir(outRoot);
  if (!fs.existsSync(bsaLogoSource)) {
    throw new Error(`Missing logo source: ${bsaLogoSource}`);
  }
  // The old custom-mark SVG favicon is retired; remove any stale copy.
  fs.rmSync(path.join(root, 'public', 'favicon.svg'), { force: true });

  const faviconDefs = [
    { name: 'favicon-16.png', size: 16 },
    { name: 'favicon-32.png', size: 32 },
    { name: 'favicon-48.png', size: 48 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'icon-192.png', size: 192 },
    { name: 'icon-512.png', size: 512 },
  ];

  const pngBuffers = {};
  for (const def of faviconDefs) {
    const buffer = await squareLogoIcon(def.size);
    pngBuffers[def.name] = buffer;
    fs.writeFileSync(path.join(outRoot, def.name), buffer);
  }

  // favicon.ico with PNG-embedded 32px image (widely supported).
  const ico32 = pngBuffers['favicon-32.png'];
  const ico = Buffer.alloc(6 + 16 + ico32.length);
  ico.writeUInt16LE(0, 0);
  ico.writeUInt16LE(1, 2); // type: icon
  ico.writeUInt16LE(1, 4); // image count
  ico.writeUInt8(32, 6);
  ico.writeUInt8(32, 7);
  ico.writeUInt8(0, 8);
  ico.writeUInt8(0, 9);
  ico.writeUInt16LE(1, 10);
  ico.writeUInt16LE(32, 12);
  ico.writeUInt32LE(ico32.length, 14);
  ico.writeUInt32LE(22, 18);
  ico32.copy(ico, 22);
  fs.writeFileSync(path.join(root, 'public', 'favicon.ico'), ico);

  console.log('[images] favicons and app icons written from the BSA logo');
}

const started = Date.now();
await buildPhotoDerivatives();
await buildSocialImage();
await buildIcons();
console.log(`[images] done in ${((Date.now() - started) / 1000).toFixed(1)}s`);
