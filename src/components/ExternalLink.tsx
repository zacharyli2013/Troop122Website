import type { ReactNode } from 'react';
import { ExternalLinkIcon } from './Icons';

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /**
   * Full accessible name. When omitted, the visible text is followed by a
   * visually hidden "(opens in a new tab)" notice.
   */
  ariaLabel?: string;
  showIcon?: boolean;
}

/**
 * External link that always opens in a new tab with safe rel attributes and
 * announces the new-tab behavior to assistive technology.
 */
export function ExternalLink({
  href,
  children,
  className,
  ariaLabel,
  showIcon = true,
}: ExternalLinkProps) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {children}
      {!ariaLabel && <span className="sr-only"> (opens in a new tab)</span>}
      {showIcon && <ExternalLinkIcon className="icon-external" size={18} />}
    </a>
  );
}
