import { useEffect, useMemo, useRef, useState } from 'react';
import type { Photo } from '../content/photos';
import { photoDirectUrl } from '../lib/photos';
import { ImageIcon } from './Icons';
import { ResponsivePhoto } from './ResponsivePhoto';

interface JustifiedGalleryProps {
  photos: Photo[];
  /** Accessible label for the photo list, e.g. "All" or "Rifle Campout". */
  galleryLabel: string;
  /** First two photos of the first visible album load eagerly. */
  eagerFirst?: boolean;
  onOpen: (id: string) => void;
  registerThumb: (id: string, element: HTMLAnchorElement | null) => void;
}

interface GalleryRow {
  height: number;
  items: Array<{ photo: Photo; width: number }>;
}

const ROW_TOLERANCE = 1.06;

/**
 * Greedy justified-row layout. Photos keep their source aspect ratio (no
 * cropping): each full row is scaled to the container width, and the final
 * row keeps the target height and sits left-aligned.
 *
 * The server/no-JS view renders a wrapping grid of natural-ratio images;
 * the justified layout is applied after mount and on resize.
 */
function buildRows(
  photos: Photo[],
  containerWidth: number,
  targetHeight: number,
  gap: number,
): GalleryRow[] {
  if (containerWidth <= 0 || photos.length === 0) return [];

  const rows: GalleryRow[] = [];
  let current: Array<{ photo: Photo; ratio: number }> = [];
  let ratioSum = 0;

  const naturalWidth = (sum: number, count: number) =>
    sum * targetHeight + gap * Math.max(0, count - 1);

  const finalize = (items: Array<{ photo: Photo; ratio: number }>, isLast: boolean) => {
    const sum = items.reduce((total, item) => total + item.ratio, 0);
    const fullHeight = (containerWidth - gap * (items.length - 1)) / sum;
    let height: number;
    if (isLast) {
      height = naturalWidth(sum, items.length) > containerWidth ? fullHeight : targetHeight;
    } else {
      height = Math.min(fullHeight, targetHeight * 1.5);
    }
    rows.push({
      height,
      items: items.map((item) => ({
        photo: item.photo,
        width: item.ratio * height,
      })),
    });
  };

  for (const photo of photos) {
    const ratio = photo.width / photo.height;
    const nextCount = current.length + 1;
    if (
      current.length > 0 &&
      naturalWidth(ratioSum + ratio, nextCount) > containerWidth * ROW_TOLERANCE
    ) {
      finalize(current, false);
      current = [];
      ratioSum = 0;
    }
    current.push({ photo, ratio });
    ratioSum += ratio;
  }

  if (current.length > 0) finalize(current, true);

  // Guard against any floating-point rounding that would overflow the frame.
  return rows.map((row) => {
    const totalWidth =
      row.items.reduce((total, item) => total + item.width, 0) +
      gap * Math.max(0, row.items.length - 1);
    if (totalWidth <= containerWidth + 0.5) return row;
    const scale = containerWidth / totalWidth;
    return {
      height: row.height * scale,
      items: row.items.map((item) => ({
        photo: item.photo,
        width: item.width * scale,
      })),
    };
  });
}

export function JustifiedGallery({
  photos,
  galleryLabel,
  eagerFirst = false,
  onOpen,
  registerThumb,
}: JustifiedGalleryProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const element = wrapperRef.current;
    if (!element) return;
    const update = () => setContainerWidth(Math.floor(element.getBoundingClientRect().width));
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { rows, gap, targetHeight } = useMemo(() => {
    const target = containerWidth < 640 ? 160 : containerWidth < 1024 ? 230 : 300;
    const rowGap = containerWidth < 640 ? 6 : 8;
    return {
      rows: buildRows(photos, containerWidth, target, rowGap),
      gap: rowGap,
      targetHeight: target,
    };
  }, [containerWidth, photos]);

  const thumbLink = (photo: Photo, eager: boolean, sizes: string) => (
    <a
      className="gallery-thumb"
      href={photoDirectUrl(photo)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open photo: ${photo.alt}`}
      ref={(element) => {
        registerThumb(photo.id, element);
      }}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onOpen(photo.id);
      }}
    >
      <ResponsivePhoto
        photo={photo}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        imgClassName="gallery-thumb__img"
      />
      <span className="gallery-thumb__overlay" aria-hidden="true">
        <ImageIcon size={24} />
        <span>View photo</span>
      </span>
    </a>
  );

  const useJustified = mounted && containerWidth > 0 && rows.length > 0;

  return (
    <div className="gallery" ref={wrapperRef}>
      {!useJustified ? (
        <ul className="gallery-fallback" aria-label={`${galleryLabel} photos`}>
          {photos.map((photo, index) => (
            <li key={photo.id}>
              {thumbLink(
                photo,
                eagerFirst && index < 2,
                '(min-width: 1024px) 480px, (min-width: 640px) 320px, 45vw',
              )}
            </li>
          ))}
        </ul>
      ) : (
        <ul
          className="gallery-rows"
          aria-label={`${galleryLabel} photos`}
          data-target-height={targetHeight}
        >
          {rows.map((row, rowIndex) => (
            <li
              key={`row-${rowIndex}`}
              className="gallery-row"
              style={{ height: `${row.height}px` }}
            >
              <ul className="gallery-row__list" style={{ gap: `${gap}px` }}>
                {row.items.map((item, itemIndex) => {
                  const eager = eagerFirst && rowIndex === 0 && itemIndex < 2;
                  return (
                    <li
                      key={item.photo.id}
                      style={{
                        width: `${item.width}px`,
                        height: `${row.height}px`,
                      }}
                    >
                      {thumbLink(item.photo, eager, `${Math.ceil(item.width)}px`)}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
