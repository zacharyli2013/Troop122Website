import { useCallback, useEffect, useRef, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';
import { createPortal } from 'react-dom';
import type { Photo } from '../content/photos';
import {
  photoAsset,
  photoFallbackUrl,
  photoSrcSet,
} from '../lib/photos';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ImageIcon,
} from './Icons';

interface PhotoLightboxProps {
  /** The full ordered photo sequence shown in the gallery. */
  photos: Photo[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_THRESHOLD = 48;

export function PhotoLightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const current = photos[index];
  const isFirst = index <= 0;
  const isLast = index >= photos.length - 1;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const goPrev = useCallback(() => {
    if (index > 0) onNavigate(index - 1);
  }, [index, onNavigate]);

  const goNext = useCallback(() => {
    if (index < photos.length - 1) onNavigate(index + 1);
  }, [index, photos.length, onNavigate]);

  // Lock background scroll / make the site inert while the dialog is open.
  useEffect(() => {
    const site = document.getElementById('site');
    const previousInert = site?.inert ?? false;
    if (site) site.inert = true;

    const body = document.body;
    const html = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusTimer);
      if (site) site.inert = previousInert;
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, []);

  // Keyboard model: Tab trap, Escape, arrows, Home/End.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === 'Home') {
        event.preventDefault();
        onNavigate(0);
        return;
      }
      if (event.key === 'End') {
        event.preventDefault();
        onNavigate(photos.length - 1);
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, onClose, onNavigate, photos.length]);

  // Reset image loading state when the photo changes.
  useEffect(() => {
    setLoaded(false);
    setFailed(false);
    const frame = window.requestAnimationFrame(() => {
      if (imgRef.current?.complete) setLoaded(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [current.id]);

  // Announce the current position and alt text on every navigation. There are
  // no public album names, so the announcement is just position + image.
  useEffect(() => {
    setAnnouncement(
      `Photo ${index + 1} of ${photos.length}: ${current.alt}`,
    );
  }, [current.alt, index, photos.length]);

  // Preload only the immediate previous/next images when the browser allows it.
  useEffect(() => {
    const neighbours = [photos[index - 1], photos[index + 1]].filter(Boolean);
    const images: HTMLImageElement[] = [];
    neighbours.forEach((photo) => {
      const image = new window.Image();
      image.src = photoAsset(photo, Math.min(960, photo.width), 'webp');
      images.push(image);
    });
    return () => {
      images.forEach((image) => {
        image.src = '';
      });
    };
  }, [index, photos]);

  const handleTouchStart = (event: ReactTouchEvent) => {
    const touch = event.changedTouches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: ReactTouchEvent) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const sizes = '(min-width: 1400px) 1280px, 100vw';

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      ref={dialogRef}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__topbar">
        <button
          ref={closeRef}
          type="button"
          className="lightbox__close"
          aria-label="Close photo viewer"
          onClick={onClose}
        >
          <CloseIcon size={26} />
        </button>
      </div>

      <div
        className="lightbox__stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Previous photo"
          disabled={isFirst}
          onClick={goPrev}
        >
          <ChevronLeftIcon size={28} />
        </button>

        <figure className="lightbox__figure">
          <div className="lightbox__image-area">
            {!loaded && !failed && (
              <span className="lightbox__loading" role="status">
                Loading photo…
              </span>
            )}
            {failed ? (
              <div className="lightbox__fallback" role="img" aria-label={current.alt}>
                <ImageIcon size={32} />
                <span className="lightbox__fallback-title">Photo unavailable</span>
                <span>{current.alt}</span>
              </div>
            ) : (
              <picture>
                <source
                  type="image/webp"
                  srcSet={photoSrcSet(current, 'webp')}
                  sizes={sizes}
                />
                <img
                  ref={imgRef}
                  key={current.id}
                  src={photoFallbackUrl(current)}
                  srcSet={photoSrcSet(current, 'jpg')}
                  sizes={sizes}
                  width={current.width}
                  height={current.height}
                  alt={current.alt}
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  onError={() => setFailed(true)}
                />
              </picture>
            )}
          </div>

          <figcaption className="lightbox__caption">
            <p className="lightbox__meta">
              <span className="lightbox__count">
                {index + 1} of {photos.length}
              </span>
            </p>
            {current.caption && (
              <p className="lightbox__photo-caption">{current.caption}</p>
            )}
            {current.credit && (
              <p className="lightbox__credit">Photo: {current.credit}</p>
            )}
            <p className="lightbox__hint">
              Use ← → to browse · Esc to close
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          aria-label="Next photo"
          disabled={isLast}
          onClick={goNext}
        >
          <ChevronRightIcon size={28} />
        </button>
      </div>

      <div className="lightbox__mobile-controls">
        <button
          type="button"
          className="lightbox__nav"
          aria-label="Previous photo"
          disabled={isFirst}
          onClick={goPrev}
        >
          <ChevronLeftIcon size={26} />
        </button>
        <span className="lightbox__mobile-count" aria-hidden="true">
          {index + 1} of {photos.length}
        </span>
        <button
          type="button"
          className="lightbox__nav"
          aria-label="Next photo"
          disabled={isLast}
          onClick={goNext}
        >
          <ChevronRightIcon size={26} />
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>,
    document.body,
  );
}
