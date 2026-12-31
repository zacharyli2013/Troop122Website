import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CTA, site } from '../content/site';
import { ArrowRightIcon, CalendarIcon } from '../components/Icons';
import { ExternalLink } from '../components/ExternalLink';
import { PageHeader } from '../components/PageHeader';

export function CalendarPage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Plan ahead"
        title="Troop calendar"
        titleId="calendar-title"
        deck="The latest Troop 122 schedule lives in a Google Sheet. View it below, or open the full calendar in Google Sheets."
        compact
      />

      <section className="calendar-page section--paper" aria-label="Troop calendar">
        <div className="container">
          <div className="calendar-callout">
            <p>On a phone, the full sheet is easier to read in Google Sheets.</p>
            <ExternalLink
              href={site.calendar.sheetUrl}
              className="btn btn--primary-light"
              ariaLabel="Open the full calendar in Google Sheets (opens in a new tab)"
            >
              {CTA.calendarOpenFull}
            </ExternalLink>
          </div>
          <p className="calendar-mobile-helper">Or view the embedded calendar below.</p>

          <div
            className="calendar-frame"
            role="region"
            aria-label="Troop calendar embed"
          >
            <div className="calendar-frame__toolbar">
              <p className="calendar-frame__title">
                <strong>{site.calendar.title}</strong>
              </p>
              <ExternalLink
                href={site.calendar.sheetUrl}
                className="btn btn--outline-light btn--compact"
                ariaLabel="Open in Google Sheets (opens in a new tab)"
              >
                {CTA.calendarOpen}
              </ExternalLink>
            </div>
            <div className="calendar-frame__embed">
              {!loaded && (
                <p className="calendar-frame__loading">Loading calendar…</p>
              )}
              <iframe
                className="calendar-frame__iframe"
                src={site.calendar.embedUrl}
                title={site.calendar.iframeTitle}
                loading="lazy"
                onLoad={() => setLoaded(true)}
              />
            </div>
          </div>

          <p className="calendar-helper">
            Calendar not showing?{' '}
            <ExternalLink
              href={site.calendar.sheetUrl}
              className="inline-link"
              ariaLabel="Open it directly in Google Sheets (opens in a new tab)"
            >
              Open it directly in Google Sheets
            </ExternalLink>
            .
          </p>
        </div>
      </section>

      <section
        className="meeting-band section--paper100"
        aria-labelledby="meeting-reminder-title"
      >
        <div className="container meeting-band__inner">
          <h2 id="meeting-reminder-title" className="sr-only">
            Meeting reminder
          </h2>
          <div className="meeting-band__facts">
            <CalendarIcon size={24} />
            <p>
              <span>{site.meeting.when}</span>
              <span className="meeting-band__place">
                {site.meeting.church}, {site.meeting.cityShort}
              </span>
            </p>
          </div>
          <Link to="/join/" className="arrow-link">
            See Contact &amp; Join
            <ArrowRightIcon size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
