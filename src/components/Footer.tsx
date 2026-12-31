import { Link } from 'react-router-dom';
import { CTA, NAV_ITEMS, site } from '../content/site';
import { ExternalLink } from './ExternalLink';
import { MailIcon, PhoneIcon } from './Icons';
import { BsaLogo } from './BsaLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" data-drawer-inert>
      <div className="container footer__grid">
        <div className="footer__brand">
          <BsaLogo className="footer__logo" loading="lazy" />
          <p className="footer-brand__name">{site.name}</p>
          <p className="footer-brand__tagline">{site.tagline}</p>
          <p className="footer-brand__meta">
            Scouts BSA Troop 122
            <br />
            Mill Creek, Washington
            <br />
            Founded in 2001
          </p>
        </div>

        <nav className="footer__group" aria-labelledby="footer-explore">
          <p className="footer__heading" id="footer-explore">
            Explore
          </p>
          <ul className="footer__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__group">
          <p className="footer__heading" id="footer-meet">
            Meet with us
          </p>
          <address className="footer__address" aria-labelledby="footer-meet">
            <p>{site.meeting.when}</p>
            <p>{site.meeting.church}</p>
            <p>{site.meeting.addressLine1}</p>
            <p>{site.meeting.addressLine2}</p>
          </address>
          <ExternalLink
            href={site.mapsUrl}
            className="footer__external"
            ariaLabel={`Directions to ${site.meeting.church} (opens in a new tab)`}
          >
            {CTA.directions}
          </ExternalLink>
        </div>

        <div className="footer__group">
          <p className="footer__heading">Contact</p>
          <p className="footer-brand__contact-name">{site.contact.name}</p>
          <ul className="footer__contact-links">
            <li>
              <a
                href={site.contact.phoneHref}
                aria-label={site.contact.phoneAria}
                className="footer__contact-link"
              >
                <PhoneIcon size={18} />
                <span>{site.contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={site.contact.emailHref}
                aria-label={site.contact.emailAria}
                className="footer__contact-link"
              >
                <MailIcon size={18} />
                <span>{site.contact.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        <div className="footer__legal">
          <p>
            © <span suppressHydrationWarning>{year}</span> Troop 122 · Boy Scouts
            of America, Mount Baker Council
          </p>
        </div>
      </div>
    </footer>
  );
}
