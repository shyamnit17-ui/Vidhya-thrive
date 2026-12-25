import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext.jsx';
import { APP_CONFIG, FOOTER_COLUMNS } from '../../utils/constants.js';
import { Container } from '../common/Container.jsx';
import { BrandLogo, Icon } from '../common/Icons.jsx';

export function Footer() {
  const { setSelectedTrack } = useAppContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandLogo className="h-9 w-9 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight text-brand-900 dark:text-ink">
                {APP_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              {APP_CONFIG.description}
            </p>
          </div>

          {/* Navigation Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="font-display text-sm font-semibold text-ink">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={() => {
                        if (link.track) setSelectedTrack(link.track);
                      }}
                      className="text-sm text-ink-muted transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-ink">Contact</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Have questions about our upcoming JEE &amp; NEET cohorts or platform
              roadmap?
            </p>
            <a
              href={`mailto:${APP_CONFIG.contactEmail}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-900 dark:text-brand-300 dark:hover:text-ink"
            >
              <Icon name="mail" className="h-4 w-4" />
              {APP_CONFIG.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {APP_CONFIG.name}. All rights reserved.
          </p>
          <p>Built for focused JEE &amp; NEET preparation.</p>
        </div>
      </Container>
    </footer>
  );
}
