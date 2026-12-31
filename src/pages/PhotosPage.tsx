import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { getMixedPhotoSequence } from '../content/photos';
import { CTA } from '../content/site';
import { ArrowRightIcon } from '../components/Icons';
import { JustifiedGallery } from '../components/JustifiedGallery';
import { PageHeader } from '../components/PageHeader';
import { PhotoLightbox } from '../components/PhotoLightbox';

/**
 * Photos is one gallery of every published photo, mixed across the troop's
 * activities. There are no album sections or album filters; the only URL state
 * is ?photo=<numeric-id>, which opens the lightbox at that photo.
 */
export function PhotosPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const allPhotos = useMemo(() => getMixedPhotoSequence(), []);
  const [mounted, setMounted] = useState(false);

  // URL state is applied after hydration. The prerendered Photos HTML is the
  // plain gallery, so reading query params on the very first client render
  // would create a hydration mismatch on shared/deep links.
  const rawPhoto = mounted ? searchParams.get('photo') : null;
  const currentIndex = rawPhoto
    ? allPhotos.findIndex((photo) => photo.id === rawPhoto)
    : -1;
  const openPhoto = currentIndex >= 0 ? allPhotos[currentIndex] : undefined;

  const thumbRefs = useRef(new Map<string, HTMLAnchorElement>());
  const openedInAppRef = useRef(false);
  const lastViewedIdRef = useRef<string | null>(null);
  const originIdRef = useRef<string | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const registerThumb = useCallback(
    (id: string, element: HTMLAnchorElement | null) => {
      if (element) thumbRefs.current.set(id, element);
      else thumbRefs.current.delete(id);
    },
    [],
  );

  // Normalize the URL: retire old ?album= links and drop invalid ?photo= values.
  useEffect(() => {
    if (!mounted) return;
    const params = new URLSearchParams(searchParams);
    let changed = false;

    if (params.has('album')) {
      params.delete('album');
      changed = true;
    }
    if (params.has('photo') && currentIndex < 0) {
      params.delete('photo');
      changed = true;
    }
    if (params.get('photo') === '') {
      params.delete('photo');
      changed = true;
    }

    if (changed) {
      const normalized = new URLSearchParams();
      const photo = params.get('photo');
      if (photo) normalized.set('photo', photo);
      setSearchParams(normalized, { replace: true });
    }
  }, [currentIndex, mounted, searchParams, setSearchParams]);

  // Focus management when the lightbox closes (button, Escape, backdrop, or
  // browser Back). Runs after the dialog has unmounted and inert is removed.
  useEffect(() => {
    const isOpen = Boolean(openPhoto);

    if (isOpen) {
      lastViewedIdRef.current = openPhoto?.id ?? null;
    }

    if (!isOpen && wasOpenRef.current) {
      const hadThumbnailOrigin = originIdRef.current !== null;
      const targetId = lastViewedIdRef.current;
      openedInAppRef.current = false;
      originIdRef.current = null;

      window.requestAnimationFrame(() => {
        let target: HTMLElement | null = null;
        if (hadThumbnailOrigin && targetId) {
          target = thumbRefs.current.get(targetId) ?? null;
        }
        if (!target) {
          const first = allPhotos[0] ? thumbRefs.current.get(allPhotos[0].id) : null;
          target = first ?? document.getElementById('gallery-start');
        }
        if (!target) return;
        target.focus({ preventScroll: hadThumbnailOrigin });
        if (!hadThumbnailOrigin) {
          target.scrollIntoView({ block: 'center' });
        }
      });
    }

    wasOpenRef.current = isOpen;
  }, [allPhotos, openPhoto]);

  const handleOpen = useCallback(
    (id: string) => {
      openedInAppRef.current = true;
      originIdRef.current = id;
      lastViewedIdRef.current = id;
      navigate({
        pathname: location.pathname,
        search: `?photo=${id}`,
      });
    },
    [location.pathname, navigate],
  );

  const handleNavigate = useCallback(
    (index: number) => {
      const photo = allPhotos[index];
      if (!photo) return;
      lastViewedIdRef.current = photo.id;
      // Replace the current photo entry so Back closes the lightbox.
      navigate(
        { pathname: location.pathname, search: `?photo=${photo.id}` },
        { replace: true },
      );
    },
    [allPhotos, location.pathname, navigate],
  );

  const closeLightbox = useCallback(() => {
    if (openedInAppRef.current) {
      // Return to the gallery entry that opened the dialog.
      openedInAppRef.current = false;
      navigate(-1);
      return;
    }
    navigate({ pathname: location.pathname, search: '' }, { replace: true });
  }, [location.pathname, navigate]);

  return (
    <>
      <PageHeader
        eyebrow="From the trail"
        title="Photos"
        titleId="photos-title"
        deck="A look at Troop 122 in action: weekly meetings, campouts, service, and milestones."
        count={`${allPhotos.length} photos`}
        compact
      />

      <div className="photos-gallery section--paper" id="gallery-start">
        <div className="container">
          <JustifiedGallery
            photos={allPhotos}
            galleryLabel="Troop 122"
            eagerFirst
            onOpen={handleOpen}
            registerThumb={registerThumb}
          />
        </div>
      </div>

      <section className="end-band" aria-labelledby="photos-end-title">
        <div className="container end-band__inner">
          <div className="end-band__copy">
            <p className="eyebrow">Join the next adventure</p>
            <h2 id="photos-end-title" className="display-2">
              Want to see it in person?
            </h2>
            <p>Visit a troop meeting and meet the Scouts behind the photos.</p>
          </div>
          <Link to="/join/" className="btn btn--primary-light">
            {CTA.visit}
            <ArrowRightIcon size={18} />
          </Link>
        </div>
      </section>

      {mounted && openPhoto && (
        <PhotoLightbox
          photos={allPhotos}
          index={currentIndex}
          onClose={closeLightbox}
          onNavigate={handleNavigate}
        />
      )}
    </>
  );
}
