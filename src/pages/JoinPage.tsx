import { CTA, site } from '../content/site';
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../components/Icons';
import { ExternalLink } from '../components/ExternalLink';

const steps = [
  {
    num: '01',
    title: 'Reach out.',
    body: 'Call or email with any questions—or just come see us on a Tuesday.',
  },
  {
    num: '02',
    title: 'Visit a meeting.',
    body: `Join us at ${site.meeting.church}. Trial visits are encouraged.`,
  },
  {
    num: '03',
    title: 'Join the adventure.',
    body: 'Ready to join? Ask us about next steps and we’ll help you get started.',
  },
];

export function JoinPage() {
  return (
    <>
      <section className="join-hero on-dark" aria-labelledby="join-title">
        <div className="container join-hero__grid">
          <div className="join-hero__copy">
            <p className="eyebrow eyebrow--on-dark">Visit or join</p>
            <h1 id="join-title" className="display-1">
              Come see a meeting.
            </h1>
            <p className="lead lead--on-dark">
              The best way to get to know Troop 122 is to visit. Trial visits to
              troop meetings are encouraged. Reach out with questions, or come see
              us on a Tuesday.
            </p>
          </div>

          <aside className="meeting-card" aria-labelledby="when-where-title">
            <h2 id="when-where-title" className="sr-only">
              When and where we meet
            </h2>
            <div className="meeting-card__row">
              <ClockIcon size={24} />
              <div>
                <p className="meeting-card__day">{site.meeting.day}</p>
                <p className="meeting-card__time">{site.meeting.time}</p>
              </div>
            </div>
            <div className="meeting-card__row">
              <MapPinIcon size={24} />
              <address className="meeting-card__address">
                <p className="meeting-card__place">{site.meeting.church}</p>
                <p>{site.meeting.addressLine1}</p>
                <p>{site.meeting.addressLine2}</p>
              </address>
            </div>
            <ExternalLink
              href={site.mapsUrl}
              className="btn btn--primary-light meeting-card__cta"
              ariaLabel={`Get directions to ${site.meeting.church} (opens in a new tab)`}
            >
              {CTA.directionsLong}
            </ExternalLink>
          </aside>
        </div>
      </section>

      <section className="section section--paper join-main" aria-label="Contact and next steps">
        <div className="container join-main__grid">
          <div className="contact-block">
            <p className="eyebrow">Talk with us</p>
            <h2 className="display-2">Questions before you visit?</h2>
            <p className="contact-block__intro">
              Contact {site.contact.name} by phone or email. We’re happy to help
              with your first visit.
            </p>

            <div className="contact-card contact-card--join">
              <p className="contact-card__name">{site.contact.name}</p>
              <a
                href={site.contact.phoneHref}
                className="contact-row"
                aria-label={`Call ${site.contact.phoneDisplay} — ${site.contact.name}`}
              >
                <span className="contact-row__icon">
                  <PhoneIcon size={22} />
                </span>
                <span className="contact-row__body">
                  <span className="contact-row__label">Call</span>
                  {' '}
                  <span className="contact-row__value">{site.contact.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={site.contact.emailHref}
                className="contact-row"
                aria-label={`Email ${site.contact.email} — ${site.contact.name}`}
              >
                <span className="contact-row__icon">
                  <MailIcon size={22} />
                </span>
                <span className="contact-row__body">
                  <span className="contact-row__label">Email</span>
                  {' '}
                  <span className="contact-row__value">{site.contact.email}</span>
                </span>
              </a>
            </div>
          </div>

          <div className="steps-block">
            <p className="eyebrow">A simple start</p>
            <h2 className="display-2">From first hello to first campout.</h2>
            <ol className="steps">
              {steps.map((step) => (
                <li key={step.num} className="step">
                  <span className="step__num" aria-hidden="true">
                    {step.num}
                  </span>
                  <div className="step__content">
                    <h3 className="step__title">{step.title}</h3>
                    <p className="step__body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
