import { Link } from 'react-router-dom';
import { CTA, site } from '../content/site';
import {
  getPublishedPhotos,
  type Photo,
} from '../content/photos';
import {
  ArrowRightIcon,
  ClockIcon,
  CompassIcon,
  FlagIcon,
  MailIcon,
  MapPinIcon,
  MountainIcon,
  PhoneIcon,
  UsersIcon,
} from '../components/Icons';
import { ExternalLink } from '../components/ExternalLink';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { HERO_SIZES } from '../lib/photos';

const published = getPublishedPhotos();
const publishedById = new Map(published.map((photo) => [photo.id, photo]));

function homePhoto(id: string): Photo {
  const photo = publishedById.get(id);
  if (!photo) {
    throw new Error(
      `Home page references photo ${id}, which is not in the published photo set. Update the Home configuration or publish the photo.`,
    );
  }
  return photo;
}

const rhythmCards = [
  {
    label: 'Weekly',
    title: 'Troop meeting',
    body: `${site.meeting.day}, ${site.meeting.time}, at ${site.meeting.church}, ${site.meeting.addressLine1}, ${site.meeting.addressLine2}.`,
    links: true,
  },
  {
    label: 'Monthly',
    title: 'Program + outing',
    body: 'Each month has a program feature and an outing—usually a two-night campout or a one-day hike.',
    links: false,
  },
  {
    label: 'Yearly',
    title: 'Big adventures',
    body: 'A national park trip, winter camp, and week-long summer camp.',
    links: false,
  },
  {
    label: 'Twice a year',
    title: 'Leadership elections',
    body: 'Biannual elections give Scouts the chance to take on a variety of leadership positions.',
    links: false,
  },
];

const values = [
  { label: 'Leadership', Icon: FlagIcon },
  { label: 'Character', Icon: CompassIcon },
  { label: 'Teamwork', Icon: UsersIcon },
  { label: 'Outdoors', Icon: MountainIcon },
];

const previewTiles = [
  '81756502420',
  '82101109073',
  '80853818458',
  '81384829085',
  '81756502421',
];

const nationalParks = [
  'Olympic',
  'Mt. Rainier',
  'Glacier',
  'Crater Lake',
  'North Cascades',
];

const summerCamps = [
  'Fire Mountain Scout Camp',
  'Camp Parsons',
  'Camp Merriwether',
  'Camp Easton',
];

export function HomePage() {
  const heroPhoto = homePhoto('82120707280');
  const aboutPhoto = homePhoto('81756502423');
  const scoutLedPhoto = homePhoto('82457346013');

  return (
    <>
      {/* H1 — Hero */}
      <section className="hero on-dark" aria-labelledby="hero-title">
        <div className="hero__copy">
          <div className="hero__copy-inner">
            <p className="eyebrow eyebrow--on-dark">
              Scouts BSA Troop 122 · Mill Creek, Washington
            </p>
            <h1 id="hero-title" className="display-1 hero__title">
              Scouts lead the adventure.
            </h1>
            <p className="hero__deck">
              Since 2001, Troop 122 has helped young people in Mill Creek build
              leadership, character, teamwork, and a love for the outdoors—one
              meeting, campout, and summit at a time.
            </p>
            <div className="hero__actions">
              <Link to="/join/" className="btn btn--primary-dark">
                {CTA.visit}
                <ArrowRightIcon size={18} />
              </Link>
              <Link to="/photos/" className="btn btn--secondary-dark">
                {CTA.photos}
              </Link>
            </div>
            <ul className="hero__facts">
              <li>
                <ClockIcon size={20} />
                <span>{site.meeting.when}</span>
              </li>
              <li>
                <MapPinIcon size={20} />
                <span>
                  {site.meeting.church}
                  <br />
                  {site.meeting.cityShort}
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="hero__media">
          <ResponsivePhoto
            photo={heroPhoto}
            sizes={HERO_SIZES}
            loading="eager"
            fetchPriority="high"
            imgClassName="hero__img"
          />
        </div>
      </section>

      {/* H2 — Who we are */}
      <section className="section section--paper about" aria-labelledby="about-title">
        <div className="container about__grid">
          <div className="about__copy">
            <p className="eyebrow">Who we are</p>
            <h2 id="about-title" className="display-2">
              Skills for the trail.
              <br />
              Confidence for life.
            </h2>
            <p>
              Founded in 2001, Troop 122 is dedicated to building leadership,
              character, teamwork, and a love for the outdoors. Through monthly
              campouts, hiking trips, community service projects, and exciting
              adventures, Scouts learn valuable skills while making lifelong
              memories.
            </p>
            <p>
              We are a Scouts BSA troop in Mill Creek, Washington, and part of the
              Boy Scouts of America, Mount Baker Council.
            </p>
            <ul className="values" aria-label="What we build">
              {values.map(({ label, Icon }) => (
                <li key={label} className="value">
                  <Icon size={24} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="about__media">
            <ResponsivePhoto
              photo={aboutPhoto}
              sizes="(min-width: 1024px) 48vw, 100vw"
              imgClassName="cover-img"
            />
          </figure>
        </div>
      </section>

      {/* H3 — Weekly rhythm */}
      <section
        className="section section--paper100 rhythm"
        aria-labelledby="rhythm-title"
      >
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">How we meet</p>
            <h2 id="rhythm-title" className="display-2">
              A steady rhythm, all year long.
            </h2>
            <p className="section-heading__deck">
              Weekly meetings anchor the month. Monthly outings and annual
              adventures keep Scouts learning and leading.
            </p>
          </div>

          <ol className="rhythm-grid">
            {rhythmCards.map((card, index) => (
              <li key={card.title} className="rhythm-card">
                <span
                  className="rhythm-card__num"
                  aria-hidden="true"
                  data-num={String(index + 1).padStart(2, '0')}
                />
                <p className="rhythm-card__label">{card.label}</p>
                <h3 className="rhythm-card__title">{card.title}</h3>
                <p className="rhythm-card__body">{card.body}</p>
                {card.links && (
                  <div className="rhythm-card__links">
                    <ExternalLink
                      href={site.mapsUrl}
                      className="card-link"
                      ariaLabel={`Directions to ${site.meeting.church} (opens in a new tab)`}
                    >
                      {CTA.directions}
                    </ExternalLink>
                    <Link to="/calendar/" className="card-link">
                      See calendar
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* H4 — Scout-led */}
      <section
        className="section section--paper scout-led"
        aria-labelledby="led-title"
      >
        <div className="container scout-led__grid">
          <div className="scout-led__copy">
            <p className="eyebrow">Scout-led, by design</p>
            <h2 id="led-title" className="display-2">
              Troop 122 is primarily Scout-led.
            </h2>
            <p>
              The Patrol Leaders’ Council, or PLC,
              directs and leads meetings and outings, while Scouts take on a range
              of leadership roles through biannual elections.
            </p>
            <p>
              Every August, the troop holds its Annual Planning Conference to plan
              everything for the following year.
            </p>
            <div className="callout">
              <p className="callout__label">Advancement</p>
              <h3 className="callout__title">Learning by doing.</h3>
              <p className="callout__body">
                Advancement is a huge part of Scouting and of Troop 122. Scouts
                move up through the ranks and complete merit badges by learning
                outdoor and life skills and finishing requirements.
              </p>
            </div>
          </div>
          <figure className="scout-led__media">
            <ResponsivePhoto
              photo={scoutLedPhoto}
              sizes="(min-width: 1024px) 42vw, 100vw"
              imgClassName="cover-img"
            />
          </figure>
        </div>
      </section>

      {/* H5 — Photo preview */}
      <section
        className="section section--spruce photo-preview on-dark"
        aria-labelledby="preview-title"
      >
        <div className="container">
          <div className="photo-preview__head">
            <div className="photo-preview__intro">
              <p className="eyebrow eyebrow--on-dark">From the trail</p>
              <h2 id="preview-title" className="display-2">
                See Troop 122 in action.
              </h2>
              <p className="photo-preview__deck">
                A snapshot of meetings, campouts, service, and the moments in
                between.
              </p>
            </div>
            <Link to="/photos/" className="arrow-link arrow-link--dark">
              {CTA.gallery}
              <ArrowRightIcon size={18} />
            </Link>
          </div>

          <div className="mosaic">
            {previewTiles.map((photoId, index) => {
              const photo = homePhoto(photoId);
              const large = index < 2;
              const sizes = large
                ? '(min-width: 1024px) 48vw, (min-width: 640px) 50vw, 100vw'
                : '(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw';
              return (
                <Link
                  key={photo.id}
                  to={`/photos/?photo=${photo.id}`}
                  className={`photo-tile ${large ? 'photo-tile--large' : 'photo-tile--small'} photo-tile--${index + 1}`}
                  aria-label={`View photo: ${photo.alt}`}
                >
                  <ResponsivePhoto photo={photo} sizes={sizes} imgClassName="photo-tile__img" />
                  <span className="photo-tile__label">
                    View photo
                    <ArrowRightIcon size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* H6 — Adventure ahead */}
      <section
        className="section section--paper adventure"
        aria-labelledby="adventure-title"
      >
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Adventure ahead</p>
            <h2 id="adventure-title" className="display-2">
              Year-round activities help Scouts grow and explore.
            </h2>
            <p className="section-heading__deck">
              Every year brings a national park trip, winter camp, and week-long
              summer camp. Troop 122 has also taken on bigger expeditions, with the
              next one on the horizon.
            </p>
          </div>

          <div className="adventure__grid">
            <div className="adventure__lists">
              <div className="destination-list">
                <p className="destination-list__label">National park trips</p>
                <ul>
                  {nationalParks.map((park) => (
                    <li key={park}>{park}</li>
                  ))}
                </ul>
              </div>
              <div className="destination-list">
                <p className="destination-list__label">Week-long summer camps</p>
                <ul>
                  {summerCamps.map((camp) => (
                    <li key={camp}>{camp}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="expedition-stack">
              <article className="expedition-card">
                <p className="expedition-card__label">Jamboree · 2026</p>
                <h3 className="expedition-card__title">National Scout Jamboree</h3>
                <p className="expedition-card__location">West Virginia</p>
                <p className="expedition-card__detail">
                  July 22–31, 2026 · Troop 122 participated
                </p>
              </article>
              <article className="expedition-card">
                <p className="expedition-card__label">Up next · Summer 2027</p>
                <h3 className="expedition-card__title">Philmont Scout Ranch</h3>
                <p className="expedition-card__location">New Mexico</p>
                <p className="expedition-card__detail">
                  A 12-day backpacking expedition.
                </p>
              </article>
            </div>
          </div>

          <p className="adventure__more">
            <Link to="/join/" className="arrow-link">
              Curious about what’s next? Get in touch.
              <ArrowRightIcon size={18} />
            </Link>
          </p>
        </div>
      </section>

      {/* H7 — Visit band */}
      <section
        className="section section--paper100 visit-band"
        aria-labelledby="visit-title"
      >
        <div className="container visit-band__grid">
          <div className="visit-band__copy">
            <p className="eyebrow">Visit a meeting</p>
            <h2 id="visit-title" className="display-2">
              The best way to meet Troop 122 is in person.
            </h2>
            <p>
              Trial visits to troop meetings are encouraged. Join us on a Tuesday,
              or reach out first with any questions.
            </p>
            <Link to="/join/" className="btn btn--primary-light">
              {CTA.visit}
              <ArrowRightIcon size={18} />
            </Link>
          </div>

          <div className="contact-card">
            <p className="contact-card__name">{site.contact.name}</p>
            <a
              href={site.contact.phoneHref}
              aria-label={site.contact.phoneAria}
              className="contact-card__link"
            >
              <PhoneIcon size={20} />
              <span>{site.contact.phoneDisplay}</span>
            </a>
            <a
              href={site.contact.emailHref}
              aria-label={site.contact.emailAria}
              className="contact-card__link"
            >
              <MailIcon size={20} />
              <span>{site.contact.email}</span>
            </a>
            <hr className="contact-card__rule" />
            <p className="contact-card__fact">
              <ClockIcon size={20} />
              <span>{site.meeting.when}</span>
            </p>
            <p className="contact-card__fact">
              <MapPinIcon size={20} />
              <span>
                {site.meeting.church} · {site.meeting.cityShort}
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
