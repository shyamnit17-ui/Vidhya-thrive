import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrolled } from '../../hooks/useScrolled.js';
import { useTheme } from '../../hooks/useTheme.js';
import { APP_CONFIG, NAV_LINKS } from '../../utils/constants.js';
import { cn } from '../../utils/cn.js';
import { Button } from '../common/Button.jsx';
import { Container } from '../common/Container.jsx';
import { BrandLogo, Icon } from '../common/Icons.jsx';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolled = useScrolled(12);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isLinkActive = (to) => {
    if (to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    const [, hash] = to.split('#');
    return location.pathname === '/' && hash && location.hash === `#${hash}`;
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-200',
        isScrolled
          ? 'border-b border-line bg-canvas/90 shadow-soft backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/80 backdrop-blur-sm'
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-18">
          {/* Brand */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            aria-label={`${APP_CONFIG.name} home`}
          >
            <BrandLogo className="h-9 w-9 shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold leading-tight tracking-tight text-brand-900 dark:text-ink">
                {APP_CONFIG.name}
              </span>
              <span className="hidden text-[11px] font-medium leading-none tracking-wide text-ink-muted sm:block">
                JEE &amp; NEET Prep
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.filter((link) => link.to !== '/#get-started').map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  isLinkActive(link.to)
                    ? 'bg-brand-50 text-brand-800 dark:text-brand-200'
                    : 'text-ink-secondary hover:bg-surface-muted hover:text-brand-800 dark:hover:text-ink'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              aria-pressed={isDark}
              title={themeLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors hover:bg-surface-muted hover:text-brand-800 dark:hover:text-ink cursor-pointer"
            >
              <Icon name={isDark ? 'sun' : 'moon'} className="h-4.5 w-4.5" />
            </button>
            <Button to="/subjects" variant="primary" size="sm">
              Start Learning
              <Icon name="arrowRight" className="h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Header Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              aria-pressed={isDark}
              title={themeLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors hover:bg-surface-muted hover:text-brand-800 dark:hover:text-ink cursor-pointer"
            >
              <Icon name={isDark ? 'sun' : 'moon'} className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary transition-colors hover:bg-surface-muted hover:text-brand-800 dark:hover:text-ink cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          'overflow-hidden border-b border-line bg-surface transition-all duration-200 md:hidden',
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 border-b-0 opacity-0'
        )}
      >
        <Container className="py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.filter((link) => link.to !== '/#get-started').map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                  isLinkActive(link.to)
                    ? 'bg-brand-50 text-brand-800 dark:text-brand-200'
                    : 'text-ink-secondary hover:bg-surface-muted hover:text-brand-800 dark:hover:text-ink'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-line pt-3">
              <Button
                to="/subjects"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start Learning
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
