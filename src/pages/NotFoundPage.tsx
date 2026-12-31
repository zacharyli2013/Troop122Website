import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import { BsaLogo } from '../components/BsaLogo';

export function NotFoundPage() {
  return (
    <section className="not-found on-dark" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <p className="eyebrow eyebrow--on-dark">404</p>
        <h1 id="not-found-title" className="display-1">
          You’ve wandered off the trail.
        </h1>
        <p className="lead lead--on-dark">
          The page you’re looking for isn’t here. Head back to camp and try one of
          these routes.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary-dark">
            Back to home
            <ArrowRightIcon size={18} />
          </Link>
          <Link to="/photos/" className="not-found__link">
            Browse photos
          </Link>
          <Link to="/calendar/" className="not-found__link">
            View calendar
          </Link>
          <Link to="/join/" className="not-found__link">
            Contact &amp; Join
          </Link>
        </div>
        <BsaLogo className="not-found__mark" loading="lazy" />
      </div>
    </section>
  );
}
