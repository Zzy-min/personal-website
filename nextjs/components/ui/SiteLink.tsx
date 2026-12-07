'use client';

import type { MouseEvent } from 'react';
import { cn } from '@/lib/utils';

interface SiteLinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  external?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  download?: boolean | string;
  tabIndex?: number;
  'aria-disabled'?: boolean;
}

export function SiteLink({
  children,
  href,
  className,
  external = false,
  onClick,
  download,
  tabIndex,
  'aria-disabled': ariaDisabled,
}: SiteLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    const shouldHardNavigate =
      !event.defaultPrevented &&
      !external &&
      !download &&
      !ariaDisabled &&
      href.startsWith('/') &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;

    if (shouldHardNavigate) {
      event.preventDefault();
      window.location.assign(href);
    }
  };

  // Static export has no RSC server. Force same-tab internal links to perform a
  // document navigation so React cannot leave the URL and UI out of sync.
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(className)}
      onClick={handleClick}
      download={download}
      tabIndex={tabIndex}
      aria-disabled={ariaDisabled}
    >
      {children}
    </a>
  );
}
