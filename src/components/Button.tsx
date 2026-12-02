import type { CSSProperties, MouseEventHandler, ReactNode, Ref } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: 'button' | 'submit';
  className?: string;
  magnetic?: boolean;
  /** Open in new tab (external links). */
  external?: boolean;
  ariaLabel?: string;
  style?: CSSProperties;
  download?: boolean;
  title?: string;
}

/** Premium button. Renders `<a>` when `href` is set, otherwise `<button>`. */
export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  magnetic = true,
  external = false,
  ariaLabel,
  style,
  download,
  title,
}: ButtonProps) {
  const ref = useMagnetic<HTMLElement>(0.28);
  const cls = `btn btn--${variant} ${className}`.trim();

  const shared = {
    className: cls,
    onClick,
    'aria-label': ariaLabel,
    style,
    title,
  };

  if (href) {
    return (
      <a
        {...shared}
        ref={magnetic ? (ref as Ref<HTMLAnchorElement>) : undefined}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: true } : {})}
      >
        <span className="btn__inner">{children}</span>
      </a>
    );
  }

  return (
    <button {...shared} ref={magnetic ? (ref as Ref<HTMLButtonElement>) : undefined} type={type}>
      <span className="btn__inner">{children}</span>
    </button>
  );
}
