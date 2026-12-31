import { useState } from 'react';
import type { Photo } from '../content/photos';
import {
  photoAsset,
  photoSrcSet,
  widthsFor,
} from '../lib/photos';

interface ResponsivePhotoProps {
  photo: Photo;
  sizes: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  /** Overrides the default 960-wide JPEG fallback src. */
  jpegWidth?: number;
}

/**
 * <picture> with WebP first choice and JPEG fallback, explicit dimensions, and
 * a layout-preserving failure state that keeps the alt text available.
 */
export function ResponsivePhoto({
  photo,
  sizes,
  className,
  imgClassName,
  loading = 'lazy',
  fetchPriority,
  jpegWidth,
}: ResponsivePhotoProps) {
  const [failed, setFailed] = useState(false);
  const widths = widthsFor(photo);
  const fallbackWidth =
    jpegWidth ??
    (widths.includes(960) ? 960 : widths[widths.length - 1]);

  if (failed) {
    return (
      <span
        className={`photo-fallback ${className ?? ''}`}
        role="img"
        aria-label={photo.alt}
      >
        <span className="photo-fallback__label">Photo unavailable</span>
        <span className="photo-fallback__alt">{photo.alt}</span>
      </span>
    );
  }

  return (
    <picture className={className}>
      <source
        type="image/webp"
        srcSet={photoSrcSet(photo, 'webp')}
        sizes={sizes}
      />
      <img
        className={imgClassName}
        src={photoAsset(photo, fallbackWidth, 'jpg')}
        srcSet={photoSrcSet(photo, 'jpg')}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={loading}
        decoding="async"
        {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
        onError={() => setFailed(true)}
      />
    </picture>
  );
}
