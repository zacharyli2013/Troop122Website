import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CTA, NAV_ITEMS, site } from '../content/site';
import { ExternalLink } from './ExternalLink';
import {
  ArrowRightIcon,
  CloseIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
} from './Icons';
import { BsaLogo } from './BsaLogo';

function isActive(pathname: string, prefixes: string[]): boolean {
  return prefixes.some((prefix) => {
    if (prefix === '/') return pathname === '/';
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
}

function HeaderWordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Troop 122 — home">
      <BsaLogo className="wordmark__logo" />
      <span className="wordmark__text" aria-hidden="true">
        <span className="wordmark__small">Troop</span>
        {' '}
        <span className="wordmark__big">122</span>
      </span>
    </Link>
  );
}

/**
 * Mobile navigation uses a native <details> disclosure so the menu still opens
 * and exposes every link without JavaScript. With JavaScript it is enhanced
 * with a focus-trapped drawer, scroll lock, inert background, Escape/backdrop
 * close, return focus, and close-on-navigation / close-on-resize.
 */
function MobileNav({ pathname }: { pathname: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const shouldRefocus = useRef(true);
  const previousPath = useRef(pathname);
  const scrollStateRef = useRef<{ overflow: string; paddingRight: string } | null>(
    null,
  );

  /**
   * Release the background synchronously. This matters when a drawer link is
   * selected: the route-change focus lands on <main>, which must not still be
   * inert from the open drawer.
   */
  const releaseBackground = () => {
    document
      .querySelectorAll<HTMLElement>('[data-drawer-inert]')
      .forEach((element) => {
        element.inert = false;
      });
    const state = scrollStateRef.current;
    if (state) {
      document.body.style.overflow = state.overflow;
      document.body.style.paddingRight = state.paddingRight;
      scrollStateRef.current = null;
    }
  };

  const closeDrawer = (refocus = true) => {
    shouldRefocus.current = refocus;
    releaseBackground();
    if (detailsRef.current) detailsRef.current.open = false;
  };

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const onToggle = () => setOpen(details.open);
    details.addEventListener('toggle', onToggle);
    return () => details.removeEventListener('toggle', onToggle);
  }, []);

  // Close when the route changes (link selected), without returning focus.
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      if (detailsRef.current?.open) closeDrawer(false);
    }
  }, [pathname]);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details || !open) return;

    const body = document.body;
    scrollStateRef.current = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    document
      .querySelectorAll<HTMLElement>('[data-drawer-inert]')
      .forEach((element) => {
      element.inert = true;
      });

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer(true);
        return;
      }
      if (event.key !== 'Tab') return;
      const drawer = details.querySelector<HTMLElement>('.drawer');
      if (!drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) closeDrawer(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      releaseBackground();
      if (shouldRefocus.current) {
        shouldRefocus.current = true;
        window.requestAnimationFrame(() => {
          details.querySelector<HTMLElement>('summary')?.focus();
        });
      } else {
        shouldRefocus.current = true;
      }
    };
  }, [open]);

  const navItems = NAV_ITEMS;

  return (
    <details className="mobile-nav" ref={detailsRef}>
      <summary
        className="menu-toggle"
        aria-controls="mobile-drawer"
        aria-expanded={open}
        aria-label="Menu"
      >
        <MenuIcon size={22} />
        <span>Menu</span>
      </summary>

      <div className="drawer-shell">
        <div
          className="drawer-backdrop"
          aria-hidden="true"
          onClick={() => closeDrawer(true)}
        />
        <div
          className="drawer"
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="drawer__head">
            <span className="drawer__title" aria-hidden="true">
              <BsaLogo className="drawer__logo" />
              <span>Troop 122</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              className="drawer__close"
              aria-label="Close menu"
              onClick={() => closeDrawer(true)}
            >
              <CloseIcon size={22} />
              <span>Close</span>
            </button>
          </div>

          <nav className="drawer__nav" aria-label="Mobile">
            <ul>
              {navItems.map((item) => {
                const active = isActive(pathname, item.match);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`drawer__link${active ? ' is-active' : ''}${
                        item.cta ? ' drawer__link--cta' : ''
                      }`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => closeDrawer(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="drawer__facts">
            <p className="drawer__fact">
              <ClockIcon size={20} />
              <span>{site.meeting.when}</span>
            </p>
            <p className="drawer__fact">
              <MapPinIcon size={20} />
              <span>
                {site.meeting.church}
                <br />
                {site.meeting.addressLine1}, {site.meeting.addressLine2}
              </span>
            </p>
          </div>

          <Link
            to="/join/"
            className="btn btn--primary-dark drawer__cta"
            onClick={() => closeDrawer(false)}
          >
            {CTA.visit}
            <ArrowRightIcon size={18} />
          </Link>

          <div className="drawer__contact">
            <a
              href={site.contact.phoneHref}
              aria-label={site.contact.phoneAria}
              onClick={() => closeDrawer(false)}
            >
              <PhoneIcon size={18} />
              <span>{site.contact.phoneDisplay}</span>
            </a>
            <a
              href={site.contact.emailHref}
              aria-label={site.contact.emailAria}
              onClick={() => closeDrawer(false)}
            >
              <MailIcon size={18} />
              <span>{site.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </details>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header-wrap${scrolled ? ' is-scrolled' : ''}`}>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p className="utility-bar__facts">
            <span>
              Meets {site.meeting.day}, {site.meeting.time}
            </span>
            <span className="utility-bar__sep" aria-hidden="true">
              ·
            </span>
            <span>
              {site.meeting.church}, {site.meeting.cityShort}
            </span>
          </p>
          <ExternalLink
            href={site.mapsUrl}
            className="utility-bar__link"
            ariaLabel={`Directions to ${site.meeting.church} (opens in a new tab)`}
          >
            Directions
          </ExternalLink>
        </div>
      </div>

      <div className="site-header">
        <div className="container header__inner">
          <div className="header__brand" data-drawer-inert>
            <HeaderWordmark />
          </div>

          <nav className="primary-nav" aria-label="Primary" data-drawer-inert>
            <ul className="primary-nav__list">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.match);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={item.cta ? 'nav-cta' : 'nav-link'}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
