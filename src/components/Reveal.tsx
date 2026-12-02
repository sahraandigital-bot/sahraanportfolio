import { createElement } from 'react';
import type { CSSProperties, JSX, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms applied via CSS custom property. */
  delay?: number;
  /** Reveal style: fade-up (default), fade, scale, slide-left, slide-right. */
  variant?: 'up' | 'fade' | 'scale' | 'left' | 'right';
  style?: CSSProperties;
  /** Element to render. Defaults to `div`. */
  as?: keyof JSX.IntrinsicElements;
}

/** Scroll-triggered reveal wrapper. CSS-only transitions; reduced-motion safe. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  style,
  as = 'div',
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: `reveal reveal--${variant}${isVisible ? ' is-visible' : ''} ${className}`.trim(),
      style: { ...style, '--reveal-delay': `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
