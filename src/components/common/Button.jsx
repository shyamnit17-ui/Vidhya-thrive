import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';

const BASE_STYLES =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer select-none whitespace-nowrap';

const VARIANT_STYLES = {
  primary:
    'bg-brand-700 text-white shadow-sm hover:bg-brand-800 active:bg-brand-900',
  accent:
    'bg-accent-500 text-brand-950 shadow-sm hover:bg-accent-400 active:bg-accent-600',
  secondary:
    'bg-surface text-brand-800 border border-line-strong hover:bg-brand-50 hover:border-brand-300 dark:text-ink dark:hover:border-brand-400',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-surface-muted hover:text-brand-800 dark:hover:text-ink',
  outlineLight:
    'bg-white/10 text-white border border-white/25 hover:bg-white/20',
};

const SIZE_STYLES = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
};

/**
 * Reusable Button supporting `<button>`, internal `<Link>` (`to`), or `<a>` (`href`).
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  href,
  type = 'button',
  ...props
}) {
  const classes = cn(
    BASE_STYLES,
    VARIANT_STYLES[variant] || VARIANT_STYLES.primary,
    SIZE_STYLES[size] || SIZE_STYLES.md,
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
