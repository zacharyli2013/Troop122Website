import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { BsaLogo } from '../components/BsaLogo';

export function HistoryPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="History" titleId="history-title" tight />

      <section className="history-empty section--paper" aria-labelledby="history-empty-title">
        <div className="container">
          <div className="history-empty__inner">
            <BsaLogo className="history-empty__logo" loading="lazy" />
            <h2 id="history-empty-title" className="display-2">
              Troop 122’s story is being gathered.
            </h2>
            <p className="history-empty__body">
              Check back soon for milestones, memories, and photos from our history.
            </p>
            <p className="history-empty__link">
              <Link to="/join/" className="text-link">
                Have a story or photo to share? Contact us.
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
